# kxm

Mobile-first salon management application. This branch is the first client-facing MVP foundation, using fictional sample data only.

## Local development
Node 24; run `npm ci`, `npm run dev`, `npm test`, `npm run typecheck`, `npm run build`.

## Scope
Service discovery, simulated available slots, guest/account path choice, deposit review and sample visit management (change/cancel), with session-only data. Client navigation uses hash routes; no sensitive data is retained. No actual booking, authentication, payments, SMS, upload, PWA installation or client data. No final brand assets. The server-side application and provider configuration are not yet implemented.

See [MVP plan](docs/mvp-plan.md) and GitHub issue #1. Never use real client data in this preview. Production release is not authorized.

## Settings preview
Open Settings preview from the header to configure a fictional establishment name, address, business phone/email, website and arrival instructions. Saved values update studio, booking review and visit screens in memory. They reset on reload. This is not an authenticated administration interface. Do not enter real contact details. Production requires server authorization, persistence and public read projection.

## Public development preview hosting
GitHub Pages is for the fictional-data development preview only. In repository Settings → Pages select GitHub Actions as source; allow deployment from develop in the github-pages environment if required. A push to develop builds and audits, then publishes only the verified artifact from that exact revision. Staging/main pushes do not publish. The expected project site path is `/kxm/`; verify the actual deployment URL in Actions and compare `revision.txt`. Never enable real contact collection, client data, credentials, payments or backend integrations on this public preview. Before real data or production hosting, approve separate secure origins, authentication and infrastructure. Disable Pages or revert the deployment workflow if needed.

## Installable dev preview
The manifest uses relative scope and start URL and a temporary `kxm dev` icon; add to the phone's home screen using its browser's installation/share menu. Physical iOS/Android verification is pending. The network-only service worker stores no responses or records and shows an offline page for failed app navigation. No offline booking or payment is supported. Browser smoke CI verifies the compiled root renders at `/kxm/` before deployment. Production/staging installation identities and final branding must be configured before promoting this preview.
