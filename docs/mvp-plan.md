# kxm MVP delivery plan v0.1

## Confirmed scope
One independent stylist, one client per full appointment block including processing, configurable approval per service, deposit at booking, guest/account options, built-in calendar, migration from Sable, PDF and multi-format client documents, private color formulas and inventory, two-way SMS and PWA push. Client experience first except emergencies. Final logo deferred; temporary lowercase wordmark. Minimum sustainable recurring cost. No GPG requirement yet.

## Delivery slices
1. Secure foundation: provider ADR, data model and authorization, branch protections, CI, independent dev/staging/prod origins and credentials.
2. Client UX: portfolio, menu, availability, guest/account paths, booking review and management. First branch implements only a fictional-data front-end slice. No real contact fields or payment.
3. Client migration: secure directory, source mapping, preview, deduplication, provenance, file scanning, consent, reversible changes. Verify Sable export before actual migration.
4. Scheduling and checkout: server-side atomic full-block reservation, expiring holds, verified payment events, refunds and approval policy. No simultaneous bookings.
5. Communications: approved SMS sender, consent, opt-out, durable reminders, PWA push; quiet in-service notifications with defined urgent exceptions.
6. Salon operations: visit records, formulas, stock ledger, checkout, focused workspace.
7. Release: security and device QA, migration rehearsal, explicit staging/prod approval and rollback.
AI assistant and advanced reporting optional after core MVP; architecture only initially.

## Decisions outstanding
Service menu/prices/durations; deposits and cancellation rules; approval/deposit sequence; opening hours and timezone; Sable export formats; auth/backend/hosting and cost approval; notification escalation. Sample data is fictional, not business policy.

## Architecture and safety
Use Tea Tipout's React, TypeScript, Vite, Tailwind, shadcn/Base UI and Node 24 baseline, with one canonical domain implementation and shared semantic tokens. Backend is required before real bookings, authentication, payments, SMS, documents or personal data. Static demo never claims a real reservation. Production must enforce server-side permissions, transactional reservation, verified webhooks, idempotency, private storage, no cached private responses, isolated environments and tested backup/restore.
 
## Release
feature → develop → staging → main. No direct push to release branches. Required check contexts and protections must be independently verified; no merge on missing or pending checks. No production deployment without explicit approval. No real PII, credentials, or card data in GitHub or nonproduction. Branches exist, environment provisioning is separate.

## Traceability
Parent #1; foundation #6 #7 #8 #47; public experience #13 #18; scheduling #16 #17; migration #20 #44 #45; payments #21 #22; communication #23–#27; inventory #38 #39; QA #30–#33. Existing tickets stay open until full acceptance.

## Development increment 2
Sample visit review, change and cancel flow. One simulated visit per preview session; no real reservation or payment, no refund handling, no client identifiers, no persistence. Actual client appointment management requires authorized server routes and atomic rescheduling. Device QA remains required.

## Business profile — #49
One canonical establishment profile separate from kxm branding. Name, structured address, phone, email, website and arrival instructions. Sample settings are accessible via a labeled preview entry only, not the client dock; memory-only edits and explicit save/discard. Production Settings requires stylist authorization and server persistence, audit and safe public projection. No real contact details entered or transmitted; no contact links activated. Future settings groups reuse existing service/hours/payment/notification/appearance tickets.

## Salon workspace and calendar choice
Separate client and stylist preview navigation; Today, Calendar, Clients, Inbox, More; business settings under More. The preview reflects the same sample-day busy blocks and session booking state rather than creating a separate calendar. No authentication, real clients, live SMS, or payments. Calendar preference offers Google, Apple, Outlook or another calendar; .ics export of explicitly dated fictional appointments uses local floating times and contains no private data. Live integration is a separate provider-neutral backend feature: OAuth/token security, calendar choice, revocation, mapping and deduplication, timezone/DST, external conflict policy, updates/cancellations and verified sync. kxm remains authoritative; no live account connection or automatic synchronization yet.
