import type { PageServerLoad } from './$types';
import { client } from '$lib/server/prisma';
import { redirect } from '@sveltejs/kit';
import { buildPeriod } from '$lib/server/reports/period';

// export const config = {
// 	isr: {
// 	  expiration: 10,
// 	},
//   };

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.session?.userId) throw redirect(302, '/login');

	if (locals.session.user?.publicMetadata?.validator) {
		// Validators scan tickets while the event is running, i.e. after its
		// start time. Keep an event eligible for the whole local (Chile) day, and
		// for at least 12h after it starts so late shows that run past midnight
		// don't disappear mid-door.
		const now = new Date();
		const startOfToday = buildPeriod('daily', now).start;
		const twelveHoursAgo = new Date(now.getTime() - 12 * 60 * 60 * 1000);
		const cutoff = startOfToday < twelveHoursAgo ? startOfToday : twelveHoursAgo;

		const nextEvent = await client.product.findFirst({
			where: {
				date: {
					gte: cutoff
				}
			},
			orderBy: {
				date: 'asc'
			}
		});

		if (nextEvent) {
			throw redirect(302, `/eventos/${nextEvent.id}`);
		} else {
			throw redirect(302, '/no-event');
		}
	} else {
		// Sum revenue and tickets per event in the database instead of loading
		// every payment row just to add them up here.
		const [events, totals] = await Promise.all([
			client.product.findMany({
				orderBy: {
					date: 'desc'
				}
			}),
			client.payment.groupBy({
				by: ['productId'],
				where: {
					payment_status: 'success',
					refund: false,
					changeEvent: false
				},
				_sum: {
					price: true,
					ticketAmount: true
				}
			})
		]);

		const totalsByProduct = new Map(totals.map((t) => [t.productId, t._sum]));
		const productsWithTotal = events.map((product) => {
			const sum = totalsByProduct.get(product.id);
			return {
				...product,
				totalPayment: sum?.price ?? 0,
				totalTicketsSold: sum?.ticketAmount ?? 0
			};
		});

		return {
			events: productsWithTotal
		};
	}
};
