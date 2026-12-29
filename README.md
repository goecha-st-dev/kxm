# kxm

Mobile-first salon management application. This branch is the first client-facing MVP foundation, using fictional sample data only.

## Local development
Node 24; run `npm ci`, `npm run dev`, `npm test`, `npm run typecheck`, `npm run build`.

## Scope
Service discovery, simulated available slots, guest/account path choice, deposit review and sample visit management (change/cancel), with session-only data. Client navigation uses hash routes; no sensitive data is retained. No actual booking, authentication, payments, SMS, upload, PWA installation or client data. No final brand assets. The server-side application and provider configuration are not yet implemented.

See [MVP plan](docs/mvp-plan.md) and GitHub issue #1. Never use real client data in this preview. Production release is not authorized.

## Settings preview
Open Settings preview from the header to configure a fictional establishment name, address, business phone/email, website and arrival instructions. Saved values update studio, booking review and visit screens in memory. They reset on reload. This is not an authenticated administration interface. Do not enter real contact details. Production requires server authorization, persistence and public read projection.
