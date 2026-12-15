# Phase G verification

Local evidence for PR #7 from 9da34a02. No deployment or live account changes.

## G1 · Functional evidence

- Node 24.22.3, npm ci (lock unchanged), npm test 59/59, npm run check zero diagnostics in 120 files. The prebuild guard reproduced 88 Kolkata records. Unit coverage includes evidence fingerprints, held and unsupported values, invalid dates, leap years, regional conversion and feeds.
- node scripts/verify-builds.mjs ran npm run build, check-static and packaged workerd for both unset SITE_URL and https://bongoponji.com. Both passed with 142 HTML pages each and respectively 0 and 125 sitemap URLs. Static assertions include JSON-LD, exclusion of Event types, pending metadata, approved cards and ICS. Local slashless calendar/2027 and tools/date-converter requests redirected 308 to their trailing-slash routes. Hosted domain redirects require independent verification.
- npm run test:e2e with the ignored cloud Playwright adapter (system Chromium 156, example-origin dev server) passed 41 original cases. Coverage includes the picker, date dialog, keyboard search in Bengali, English and transliteration, civil and solar conversion, birthday, offline PNG/PDF, share fallbacks, preferences, theme, widgets, Dhaka date selection and Kolkata midnight expiry. The additional experience.spec.ts countdown case checks both sides of the approved festival after tab resume.
- Local Pages copies on ports 8795 (unset) and 8796 (apex). With CHROMIUM_PATH=/usr/bin/chromium, node scripts/test-offline.mjs 8796 passed installability, upgrade, offline fallback, PDF and recovery. This does not establish native install or sharing on a physical device.
- Countdown passed separately (1/1). python3 scripts/audit-search.py --preview 8795 --apex 8796 passed 187 inventory rows and 320 internal targets per package including canonical and preview rules. node scripts/test-measurement.mjs 8795 8796 passed simulated GA4 scope, privacy, outcomes and deduplication.

## G1 · Accessibility and visual review

Run scripts/check-visual.mjs with Node, AXE_PATH pointing at axe-core 4.14.1 axe.min.js and CHROMIUM_PATH=/usr/bin/chromium. Pass the local apex port as the first argument (8812 for the final captures). [Results](phase-g/axe.jsonl) and 32 viewport captures in [phase-g](phase-g/) cover all eight Phase A lab paths. All 48 light/dark scans at 320, 390 and 1440 px passed without document overflow or axe violations (WCAG A/AA through 2.2). Incomplete results remain review items, particularly background contrast and home labels.

- Compared mobile and desktop contact sheets across themes and sampled the earlier Phase B dark mobile set. The extended forms and preferences change vertical spacing. No obvious clipping or missing glyphs in the sampled headers, dates or grids. Checked Bengali conjuncts and numerals at native size on the light mobile home. This is visual sampling, not a pixel match.
- Checked base text/card contrast in light and dark (14.5 and 13.1 to one). Off-white against solid hero base colors exceeds 10 to one. Patterned surfaces and every interaction state have not been individually measured.
- The new mobile menu case passed separately on touch Chromium. It checks a 44 px minimum trigger, Tab, Escape, focus restoration and reduced-motion finder animation. Existing cases exercise date-grid arrows and dialog focus. Astro recheck clean (121 files).
- Manual device follow-up remains open. With TalkBack and VoiceOver, traverse menu, finder, date dialog and calculator errors, verify Bengali names, focus order and return, then check zoom and touch near grid edges in both themes. No screen reader or physical phone result is claimed.

## G2 · Corrections and budgets

The first three mobile medians before fixes were home 98 performance / 92 SEO / 2285 ms LCP, today 99 / 100 / 2049 and year 87 / 92 / 936 with 525 ms TBT on year. Stopped that diagnostic set after nine observations to address render cost and crawlability.

- Month.astro gives the dialog link a real daily destination before the chosen date is applied. Layout.astro preloads the existing alpona image only for the decorated views. site.css uses content-visibility on annual cards for screens with a 460 px intrinsic estimate. All dates remain in the document and print is unaffected by the screen rule.
- After edits, 59 unit tests, clean Astro diagnostics, 43 browser cases in one run, both builds, static and Worker checks, and both 187-row/320-target audits passed (local ports 8797 preview and 8798 apex).
- With apex output in dist, node scripts/check-js-budget.mjs 8798 counted all generated client JS chunks, sw.js and inline script bodies including structured data, each gzip compressed. Per-route upper bounds in baseline order were 24094, 23601, 23637, 23682, 23981, 23608, 24151 and 23600 bytes against 102400. Tools are page-specific and heavy rendering is user-triggered. Bengali and Latin subsets are self-hosted. Brand images specify dimensions.
- Sampled hashed layout CSS returned one-year immutable caching. Home and daily returned private no-store, widget no-store and sw.js no-cache. Offline caching covers the icon and civil PDF. The service worker uses network-only document navigation with an explicit fallback and no stored daily HTML. Offline installation traffic is separate from the navigation budget.

### Follow-up on LCP

Preloading alone left homepage LCP at 2292 ms and today at 2155 ms. Year improved from 87 to 92 performance and home/year SEO reached 100. Stopped the intermediate measurement after 13 navigations to replace the preload with Alpona.astro, which embeds only the existing build-time SVG in Daily and the festival template. The public URL remains intact. The first three new home observations gave a median of 834 ms.

Retested 59 unit and 43 browser cases and Astro diagnostics (124 files), preview and apex static and Worker audits. One invocation passed SITE_URL only to the apex build and the Worker harness rejected the canonical because the expected origin was unset. Exporting the same apex origin for the harness passed on the identical package. The preview was built and tested separately without SITE_URL. No assertions changed. The pre-contrast gzip budget range was 23599–24150 bytes.

### Mobile lab before the final decorative opacity adjustment

See [all observations](phase-g/mobile.csv) and [Phase A repeat](LIGHTHOUSE_REPEAT.csv). With Lighthouse 13.6.0 installed outside the checkout, set LIGHTHOUSE_PATH to its core/index.js and CHROMIUM_PATH to system Chromium 156.0.8078.79. Run node scripts/measure-mobile.mjs 8802 against a local apex Pages copy with no other tests running. Same eight paths, three sequential default simulated mobile navigations each in one browser, normal storage reset, Google analytics and tag manager requests blocked. Browser launched via Playwright because the direct launcher could not start in this cloud instance. Differences in host load and launch flags limit precision.

Each cell compares independent medians, Phase A → G. A/BP/SEO columns show final scores. First-party navigation bytes include request overhead, exclude later installation traffic and are not the gzip script estimate.

| Sample | Performance | A / BP / SEO | LCP ms | CLS | TBT ms | Bytes |
| --- | --- | --- | --- | --- | --- | --- |
| home | 100 → 100 | 100 / 100 / 100 | 781 → 834 | 0 → 0.00848 | 64 → 53 | 148606 → 172437 |
| daily | 100 → 100 | 100 / 100 / 100 | 782 → 827 | 0.00022 → 0 | 17 → 2 | 144312 → 167333 |
| year | 92 → 96 | 100 / 100 / 100 | 789 → 909 | 0.00017 → 0 | 351 → 229 | 150548 → 174614 |
| month | 100 → 100 | 100 / 100 / 100 | 787 → 835 | 0.00008 → 0 | 22 → 17 | 147119 → 169199 |
| converter | 100 → 100 | 100 / 100 / 100 | 776 → 775 | 0 → 0 | 1 → 0 | 148147 → 164039 |
| birthday | 100 → 100 | 100 / 100 / 100 | 777 → 789 | 0.05575 → 0 | 0 → 18 | 147774 → 165252 |
| festival | 100 → 100 | 100 / 100 / 100 | 776 → 861 | 0.00004 → 0.02356 | 0 → 2 | 146271 → 162550 |
| held | 100 → 100 | 100 / 100 / 69 | 1932 → 827 | 0.00022 → 0 | 25 → 27 | 143803 → 165429 |

All Performance medians met 90. Accessibility and Best Practices cleared 95. Eligible SEO scores cleared 95. Held SEO 69 matches the protected noindex baseline and must remain excluded. Annual performance varied 83–96 with one 711 ms TBT observation. Recheck the grid on slower devices. Transfers rose by about 16–24 kB on most routes with more scripts and markup. Home and festival layout shift increased but stayed below 0.1. Reserve space for the festival countdown if real users experience shifts.

Field p75 targets are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. Field results are NOT RUN. TBT is only a lab diagnostic. These observations cannot certify real-user responsiveness.

## G1 · Security and privacy checks

- PASS for the local response contract. Run node scripts/check-response-policy.mjs PORT for each Pages copy. On ports 8801 and 8802, the homepage, daily page, annual page and widget matched the framing, referrer, permissions, content type and dynamic caching expectations. Widget CSP is scoped to framing, base and object policy. The ordinary pages sampled did not send a site-wide CSP. The offline document has its own restrictive policy. This is limited evidence.
- PASS for the exercised output and origin rules. Layout and Navigation escape less-than signs in embedded JSON. Feed output escapes XML and calendar text. Search builds links from local destinations. The mock analytics suite confirms apex-only scope, exclusions and deduplication, with no live collection. The offline upgrade and fallback suite passed again. No ad scripts or revenue features enabled.
- PASS for lockfile consistency. npm ci and npm ls --omit=dev --all completed. npm ls ws --all resolved the retained 8.23.1 override throughout. package.json and package-lock.json are unchanged from Phase F.
- BLOCKED for independent package signatures. npm audit signatures --omit=dev failed to download TUF timestamps twice. The proxy returned CONNECT 403 for tuf-repo-cdn.sigstore.dev. No verification was disabled. The CI dependency advisory check is NOT RUN here. Adversarial XSS, URL bypass and cache-poisoning tests are NOT RUN. Normal output checks and cache policy assertions do not clear those risks. Require independent security sign-off before release.

## Final package recheck

Manual inspection found that the inline ornament could interfere with text. For the brightest gold stroke (#ffda92) over the light hero endpoint (#781f32), estimated contrast for gold text (#ffdf9f) was 3.49 to one at opacity 0.37. Reducing opacity to 0.15 raised this to 5.78 to one, with off-white text at 7.10 to one. This is a conservative solid-stroke calculation using sRGB compositing and relative luminance. The 24 Lighthouse observations precede this CSS-only change. No additional Lighthouse results are implied.

Final ports 8811 (preview) and 8812 (apex) passed both response matrices, static and Worker audits, offline and mocked measurement checks. Repeated 59 unit tests, Astro check on 124 files and 43 Chromium cases passed. JavaScript estimate 23600–24151 bytes. The extended scripts/audit-search.py checked 187 rows and 320 distinct internal targets per build, plus 19 preview and 25 apex first-party assets referenced by HTML including linked styles, script sources, icons and social images. Each returned nonempty, non-HTML content with HTTP 200. This excludes external sites and native destinations.

All 48 final axe scans passed with no document overflow. Reviewed the updated decorated desktop views in both themes and checked the dark mobile home at native size. The lighter pattern preserves the layout and reduces interference behind the Bengali date.

## §8 G3 · Release decision

**Software readiness — HOLD.** Functional and lab checks are local. Security clearance and owner authorization remain outstanding.

**Data coverage — PARTIAL, unchanged.** For 2026–2030, [the coverage evidence](CALENDAR_EVIDENCE.md) records 88 verified Kolkata days, 1735 pending and three conflicts (2026-12-09, 2027-01-31 and 2027-08-05). Three festival dates are verified. Bangladesh has 1826 rule-based civil days. West Bengal daily solar conversion is pending across the interval. No new source approval or tolerance changes.

| Gate | Status | Evidence and limits |
| --- | --- | --- |
| 1. Routes and preview isolation | PASS | Both local inventory comparisons preserved all 125 eligible paths, canonical and robots rules, redirect expectations and zero preview sitemap entries. Hosted alias remediation and live verification are outside these package results. |
| 2. Calendar integrity | PASS | Release guard, snapshots, rollover and hold tests, feed, ICS, cards, metadata and output checks passed. Phase G did not change calendar data or rules. |
| 3. Templates and features | PASS | Within the documented matrix, the 43 browser cases, offline checks, local assets and internal links passed. Sampled empty and held states explain limitations. No unfinished copy identified in reviewed templates. Native share destinations and physical printers remain unverified. |
| 4. Engineering and security | BLOCKED | Type, unit, static, Worker and browser checks passed. Security evidence is incomplete as described above. HOLD until independently cleared. |
| 5. Experience and business scope | PASS | Local visual, axe, keyboard, mobile lab and mocked analytics evidence reviewed. No serious outstanding regression observed in scope. Ads remain disabled. Field metrics, screen readers, device behavior and consent review are outstanding. |
| 6. Rollback and approval | BLOCKED | Rollback procedure documented below. No release approval. Do not merge or deploy. |

### Owner approval and rollback

Keep PR #7 unmerged and the current production deployment unchanged. Before any separately approved release, the owner must record the actual last good Pages production deployment ID, source SHA, production origin, redirect settings and release evidence. Phase F is a development checkpoint and is not a production rollback ID.

If an approved future rollout changes eligibility, serves stale or held values, breaks critical tools or loads measurement outside its scope, stop rollout. The owner should use Pages deployment history to restore that recorded successful production deployment. Restore changed configuration separately against the recorded values. Verify the served revision, apex and preview robots/canonicals, sitemap membership, alias redirects with a query, a verified and a held day, widget framing and local-day freshness. Test a returning browser with the previous service worker and a fresh profile. Confirm the restored worker activates before relying on its caches. Record timestamps, outcomes and remaining incidents. If the previous version cannot be verified, keep the incident open. No rollback, deployment or live validation was performed here.
