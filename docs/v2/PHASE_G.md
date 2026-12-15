# Phase G verification

Local evidence for PR #7 from 9da34a02. No deployment or live account changes.

## G1 · Functional evidence

- Node 24.22.3, npm ci (lock unchanged), npm test 59/59, npm run check zero diagnostics in 120 files. The prebuild guard reproduced 88 Kolkata records. Unit coverage includes evidence fingerprints, held and unsupported values, invalid dates, leap years, regional conversion and feeds.
- node scripts/verify-builds.mjs ran npm run build, check-static and packaged workerd for both unset SITE_URL and https://bongoponji.com. Both passed with 142 HTML pages each and respectively 0 and 125 sitemap URLs. Static assertions include JSON-LD, exclusion of Event types, pending metadata, approved cards and ICS. Local slashless calendar/2027 and tools/date-converter requests redirected 308 to their trailing-slash routes. Hosted domain redirects require independent verification.
- npm run test:e2e with the ignored cloud Playwright adapter (system Chromium 156, example-origin dev server) passed 41 original cases. Coverage includes the picker, date dialog, keyboard search in Bengali, English and transliteration, civil and solar conversion, birthday, offline PNG/PDF, share fallbacks, preferences, theme, widgets, Dhaka date selection and Kolkata midnight expiry. The additional experience.spec.ts countdown case checks both sides of the approved festival after tab resume.
- Local Pages copies on ports 8795 (unset) and 8796 (apex). With CHROMIUM_PATH=/usr/bin/chromium, node scripts/test-offline.mjs 8796 passed installability, upgrade, offline fallback, PDF and recovery. This does not establish native install or sharing on a physical device.
- Countdown passed separately (1/1). python3 scripts/audit-search.py --preview 8795 --apex 8796 passed 187 inventory rows and 320 internal targets per package including canonical and preview rules. node scripts/test-measurement.mjs 8795 8796 passed simulated GA4 scope, privacy, outcomes and deduplication.

## G1 · Accessibility and visual review

Run scripts/check-visual.mjs with Node, AXE_PATH pointing at axe-core 4.14.1 axe.min.js and CHROMIUM_PATH=/usr/bin/chromium. Use the local apex package on 8796. [Results](phase-g/axe.jsonl) and 32 viewport captures in [phase-g](phase-g/) cover all eight Phase A lab paths. All 48 light/dark scans at 320, 390 and 1440 px passed without document overflow or axe violations (WCAG A/AA through 2.2). Incomplete results remain review items, particularly background contrast and home labels.

- Compared mobile and desktop contact sheets across themes and sampled the earlier Phase B dark mobile set. The extended forms and preferences change vertical spacing. No obvious clipping or missing glyphs in the sampled headers, dates or grids. Checked Bengali conjuncts and numerals at native size on the light mobile home. This is visual sampling, not a pixel match.
- Checked base text/card contrast in light and dark (14.5 and 13.1 to one). Off-white against solid hero base colors exceeds 10 to one. Patterned surfaces and every interaction state have not been individually measured.
- The new mobile menu case passed separately on touch Chromium. It checks a 44 px minimum trigger, Tab, Escape, focus restoration and reduced-motion finder animation. Existing cases exercise date-grid arrows and dialog focus. Astro recheck clean (121 files).
- Manual device follow-up remains open. With TalkBack and VoiceOver, traverse menu, finder, date dialog and calculator errors, verify Bengali names, focus order and return, then check zoom and touch near grid edges in both themes. No screen reader or physical phone result is claimed.
