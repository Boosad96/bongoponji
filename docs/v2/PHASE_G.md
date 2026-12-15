# Phase G verification

Local evidence for PR #7 from 9da34a02. No deployment or live account changes.

## G1 · Functional evidence

- Node 24.22.3, npm ci (lock unchanged), npm test 59/59, npm run check zero diagnostics in 120 files. The prebuild guard reproduced 88 Kolkata records. Unit coverage includes evidence fingerprints, held and unsupported values, invalid dates, leap years, regional conversion and feeds.
- node scripts/verify-builds.mjs ran npm run build, check-static and packaged workerd for both unset SITE_URL and https://bongoponji.com. Both passed with 142 HTML pages each and respectively 0 and 125 sitemap URLs. Static assertions include JSON-LD, exclusion of Event types, pending metadata, approved cards and ICS. Local slashless calendar/2027 and tools/date-converter requests redirected 308 to their trailing-slash routes. Hosted domain redirects require independent verification.
- npm run test:e2e with the ignored cloud Playwright adapter (system Chromium 156, example-origin dev server) passed 41 original cases. Coverage includes the picker, date dialog, keyboard search in Bengali, English and transliteration, civil and solar conversion, birthday, offline PNG/PDF, share fallbacks, preferences, theme, widgets, Dhaka date selection and Kolkata midnight expiry. The additional experience.spec.ts countdown case checks both sides of the approved festival after tab resume.
- Local Pages copies on ports 8795 (unset) and 8796 (apex). With CHROMIUM_PATH=/usr/bin/chromium, node scripts/test-offline.mjs 8796 passed installability, upgrade, offline fallback, PDF and recovery. This does not establish native install or sharing on a physical device.
- Countdown passed separately (1/1). python3 scripts/audit-search.py --preview 8795 --apex 8796 passed 187 inventory rows and 320 internal targets per package including canonical and preview rules. node scripts/test-measurement.mjs 8795 8796 passed simulated GA4 scope, privacy, outcomes and deduplication.
