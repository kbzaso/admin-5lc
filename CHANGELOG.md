# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.0.61] - 2026-12-12

### Fix
- Keep today's event visible to validators after it starts

## [0.0.60] - 2026-12-11

### Add

- Add net ticket total to the sales summary card

## [0.0.59] - 2026-10-27

### Fix

- Speed up events pages with parallel queries and caching
- Convert paired elements to self-closing tags in Svelte components

## [0.0.58] - 2026-10-27

### Chore

- Update node version
- Patch @sveltejs/adapter-vercel to keep nft tracing inside project

## [0.0.57] - 2026-10-25

### Chore

- Redesign mobile payment rows and add badge variants
- Smooth sheet animations and fix event table sheet opening

## [0.0.56] - 2026-10-23

### Add

- Add QR scanner to open and validate tickets from event table

## [0.0.55] - 2026-09-04

### Add

Add PDF export for pending merch deliveries

    - New "Merch por entregar" button on the orders page generates a
      printable landscape PDF sheet with buyer contact/shipping details,
      per-product totals, and a per-order line item table for pickup
      tracking.
    - Add a filter toggle to show only orders with undelivered merch.
    - Update the PDF header brand text from "5 LUCHA CLUB" to
      "5 LUCHAS CLANDESTINO" in the feedback report.

## [0.0.54] - 2026-09-04

### Add

Add PDF export for attendee and staff feedback surveys

    - Introduces a single "Descargar feedback (PDF)" button that generates an
      anonymized PDF report covering both surveys, since admins previously had
      no way to share feedback results outside the dashboard.
    - Extracts shared response-aggregation logic (averages, counts, response
      rate, email status) into feedbackStats.ts so FeedbackPanel,
      StaffFeedbackPanel, and the new PDF export all compute identical numbers
      instead of duplicating the math.
    - Adds jspdf/jspdf-autotable as dependencies, loaded dynamically so they
      stay out of the initial bundle.

## [0.0.53] - 2026-08-06

### Add

- Add post-send recipient additions to staff feedback campaigns
  - Replace textarea with chip-based email input that color-codes recipients by their send/response state
  - Allow admins to append new recipients after a campaign is sent without re-notifying existing ones
  - Add `addStaffFeedbackRecipients` server action that appends emails, creates response rows in a transaction, and sends only to newcomers
  - Guard supabase client construction to browser-only to avoid SSR eager-fetch warnings
  - Update UI copy to reflect that questions freeze on send but recipients remain open

## [0.0.52] - 2026-08-04

### Fix

- Remove Umami web analytics integration from scheduled reports
  - Reports now only cover sales data; Umami stats, referrers, and
    pages have been dropped from data.ts and notify.ts
  - Cleans up the now-unused UMAMI\_\* env vars and period.ts comment
    referencing Umami bucketing

## [0.0.51] - 2026-08-04

### Add

- Add staff post-event feedback survey campaigns
  - Adds StaffFeedbackCampaign/StaffFeedbackResponse models, admin UI panel,
    and server actions to save recipients/questions, send survey links, and
    remind non-responders, mirroring the existing buyer feedback flow but
    targeting staff who worked the event instead of attendees.

## [0.0.50] - 2026-07-31

### Add

- feat: enhance feedback email handling with recipient validation and error logging

## [0.0.49] - 2026-07-31

### Add

- feat: add feedback campaign functionality with survey questions and email notifications
  - Introduced FeedbackCampaign and FeedbackResponse models in Prisma schema.
  - Implemented FeedbackPanel component for managing feedback questions and sending surveys.
  - Created FeedbackRatingsChart component for visualizing feedback results.
  - Updated mailApi to handle feedback request batches.
  - Enhanced event page to include feedback management for admins.
  - Added logic to save feedback questions and send feedback emails after events.
  - Implemented reminder functionality for non-responders to encourage survey completion.

## [0.0.48] - 2026-07-27

### Add

- feat: add customer phone field and reminder functionality for non-responders in cancellation process

## [0.0.47] - 2026-07-27

### Add

- feat: add customer phone field and reminder functionality for non-responders in cancellation process

## [0.0.46] - 2026-07-24

### Add

feat: add event cancellation handling and refund management

    - Introduced new interfaces for event cancellation batch processing in mailApi.ts.
    - Implemented functions to send cancellation emails and manage cancellation campaigns in +page.server.ts.
    - Created CancellationPanel component for managing eligible events and sending emails to buyers.
    - Added new routes for handling refunds, including marking refunds as transferred and sending notification emails.
    - Updated UI to display refund requests and allow marking them as transferred.

## [0.0.45] - 2026-07-21

### Add

- feat: add PaymentChangeLog model and DataTablePaymentChangeLog component for tracking payment changes

## [0.0.44] - 2026-07-17

### Add

- Connect to mail API

## [0.0.43] - 2026-07-08

### Add

- Discount option for stock management and enhance payment update functionality

## [0.0.42] - 2026-07-03

### Add

- Release script with documantation
- Show declined payments

## [0.0.41] - 2026-06-25

### Add

- Filter chips
- Order columns

## [0.0.40] - 2026-05-27

### Fix

- Cronjob from vercel

## [0.0.39] - 2026-05-26

### Fix

- fix cron job

## [0.0.38] - 2026-05-26

- run env runtime

## [0.0.37] - 2026-05-26

### add

- scheduled-reports

## [0.0.36] - 2026-05-26

### Fix

- Delete user own messages only
- change checkbox to radios on refund and change event's payments

## [0.0.35] - 2026-05-19

### ADD

- Sortale on table list events

### Fix

- remove menu for validators
- Real income on list event

## [0.0.34] - 2026-05-16

### Add

- Chart on event page, day comparative

## [0.0.33] - 2026-05-16

### Add

- chart on events list page

## [0.0.32] - 2026-05-15

### Add

- loading feedback

### Fix

- Remove merch route, only Ordenes
- migration to shadcn components

## [0.0.31] - 2026-05-14

### Add

- Orders page

## [0.0.30] - 2026-05-12

### fix

- remove ISR cache on /events

## [0.0.29] - 2026-05-12

### fix

- Fix accesibility on event page

### add

- add discount code badge
- add IVA and payku discount per event

## [0.0.28] - 2026-05-02

### Fix

- Seperate refund and changeEvent badge from success(web)/admin
- No system payment change after update
- Stat of ubication sell_type
- TS and HTML warnings

## [0.0.27] - 2026-05-01

### Chore

- update to sveltekit 2 and svelte 5

## [0.0.26] - 2025-04-25

### FIX

- Navbar btns not show when is a validator user

## [0.0.25] - 2025-04-22

### Fix

- Colors in light theme selection

## [0.0.24] - 2025-04-17

### Add

- Merch

### Fix

- CopyForm fn

## [0.0.23] - 2025-03-21

### Add

- User table, save the userId of Clerk for each user

### Fix

- display name in comments
- adding new payments
- delete all comments associated to payment when this is deleted
- Leave not required some inputs to add new payments

## [0.0.22] - 2025-01-13

### Fix

- Preserve comments when update payments
- Fixes ts errors
- UI Fixes on mobile

## [0.0.21] - 2025-01-13

### Add

- Add icons to payment to identify wich one have comments in it
- Delete comments

### Fix

- Now comments appear with the correct payment

## [0.0.20] - 2025-01-11

### Fix

- Fix the focus of text area when adding comment to payments

### Add

- Realtime update througth stores
- Comments to each payment

### Fix

- Admin user can validate payments

## [0.0.19] - 2024-12-29

### Add

- Error page when no active event (validator view)

## [0.0.18] - 2024-12-10

### Add

- Summary of the type tickets that had been sold

## [0.0.17] - 2024-11-30

### Add

- Validators jumps direct to the next active event

## [0.0.16] - 2024-11-27

### Add

- Copy paste payment info

## [0.0.15] - 2024-11-26

### Add

- Change status of payment; add refund and changeEvent status

### Fix

- Border color of search input
- Only show rejected payment Switch

## [0.0.14] - 2024-11-13

### Add

- Stat box of validated tickets

## [0.0.13] - 2024-11-07

### Add

- Conditional view of sensitive data

## [0.0.12] - 2024-11-05

### Add

- Confirmation modal when delete a payment

## [0.0.11] - 2024-10-30

### Fix

- No edit payment when is register o rejected.

### Add

- Validate tickets

## [0.0.10] - 2024-10-28

### Add

- Filter success payments

### Fix

- Format money raised on stat component

## [0.0.9] - 2024-10-28

### Add

- update studio tickets when add payment for both ubication and batch
- Toast notification when add payment
- Search input throught payments

## [0.0.8] - 2024-10-18

### Fix

- remove info that is not neccesary in slug event

### Add

- Conditional logic for validator user that not show $$$
- Percentage component on slug event

## [0.0.7] - 2024-06-19

- Add badge to discount_code

## [0.0.6] - 2024-06-28

### Add

- Add discount code column on event data table

## [0.0.5] - 2024-06-13

### Fix

- Add data table to event's list

## [0.0.4] - 2024-06-11

### Add

- Add shadcn

## [0.0.3] - 2024-06-03

### Add

- Add Clerk Auth

## [0.0.2] - 2024-05-26

### Added

- Info about events
- Countdown for active events

### Fixed

- % of sold tickets

## [0.0.1] - 2024-05-22

### Added

- ticketType to the list

[unreleased]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/0.0.61...HEAD
[0.0.61]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.60...v0.0.61
[0.0.60]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.59...v0.0.60
[0.0.59]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.58...v0.0.59
[0.0.58]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.57...v0.0.58
[0.0.57]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.56...v0.0.57
[0.0.56]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.55...v0.0.56
[0.0.55]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.54...v0.0.55
[0.0.54]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.53...v0.0.54
[0.0.53]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.52...v0.0.53
[0.0.52]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.51...v0.0.52
[0.0.51]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.50...v0.0.51
[0.0.50]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.49...v0.0.50
[0.0.49]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.48...v0.0.49
[0.0.48]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.47...v0.0.48
[0.0.47]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.46...v0.0.47
[0.0.46]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.45...v0.0.46
[0.0.45]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.44...v0.0.45
[0.0.44]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.43...v0.0.44
[0.0.43]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.42...v0.0.43
[0.0.42]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.41...v0.0.42
[0.0.41]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.40...v0.0.41
[0.0.40]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.39...v0.0.40
[0.0.39]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.38...v0.0.39
[0.0.38]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.37...v0.0.38
[0.0.37]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.36...v0.0.37
[0.0.36]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.35...v0.0.36
[0.0.35]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.34...v0.0.35
[0.0.34]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.33...v0.0.34
[0.0.33]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.32...v0.0.33
[0.0.32]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.31...v0.0.32
[0.0.31]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.30...v0.0.31
[0.0.30]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.29...v0.0.30
[0.0.29]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.28...v0.0.29
[0.0.28]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.27...v0.0.28
[0.0.27]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.26...v0.0.27
[0.0.26]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.25...v0.0.26
[0.0.25]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.24...v0.0.25
[0.0.24]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.23...v0.0.24
[0.0.23]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.22...v0.0.23
[0.0.22]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.21...v0.0.22
[0.0.21]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.20...v0.0.21
[0.0.20]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.19...v0.0.20
[0.0.19]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.18...v0.0.19
[0.0.18]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.17...v0.0.18
[0.0.17]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.16...v0.0.17
[0.0.16]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.15...v0.0.16
[0.0.15]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.14...v0.0.15
[0.0.14]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.13...v0.0.14
[0.0.13]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.12...v0.0.13
[0.0.12]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.11...v0.0.12
[0.0.11]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.10...v0.0.11
[0.0.10]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.9...v0.0.10
[0.0.9]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.8...v0.0.9
[0.0.8]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.7...v0.0.8
[0.0.7]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.6...v0.0.7
[0.0.6]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.5...v0.0.6
[0.0.5]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.4...v0.0.5
[0.0.4]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.3...v0.0.4
[0.0.3]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.2...v0.0.3
[0.0.2]: https://github.com/kbzaso/5lc-sveltkit-sanity/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/kbzaso/5lc-sveltkit-sanity/releases/tag/0.0.1
