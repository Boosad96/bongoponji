# Phase H · 15 December 2026 UTC · HOLD

Use [the release report](FINAL_RELEASE_REPORT.md) and [owner checklist](../../LAUNCH_CHECKLIST.md). Earlier checkpoints below are historical. Candidate `ebe7523` on `bongoponji-v2` fixes ShareCard and WidgetGuide destinations, scopes the dialog theme in site.css and adds browser, mock and dialog checks. The reporting commit updates the six root documents, this status and [mobile results](phase-h/mobile.csv).

Local checks passed for 59 unit and 44 browser cases, Astro diagnostics, paired packages, search inventory, response policy, offline fallback, mock analytics, JS budget and 12 open-dialog scans. 24 mobile observations were collected. The held query stays noindex. No new data or account access. Next obtain owner-reviewed CI, hosted preview, rights, privacy and security evidence. Keep PR #7 open and unmerged pending explicit approval.

---

# Phase F checkpoint · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · started at `b18d3d0792fcfafe17651817873a908edcdc9776`.

| Area | Result |
| --- | --- |
| Production scope | Layout, GoogleAnalytics and `src/lib/measurement.ts` retain the existing property and require the exact apex at build and runtime. Frames, aliases, preview, private-page tags and duplicate loaders are excluded. Public configuration uses a clean path and origin-only referrer. |
| Utility measurement | Fixed names cover successful conversions and birthdays, calendar navigation, verified festival opens, share intent, confirmed studio saves, browser handoffs, guide copies, search selection and observable installs. See [definitions and limitations](MEASUREMENT.md). Private inputs and search terms are excluded. |
| Local reporting | `scripts/measurement-report.py`, parser tests and ignore rules support authorized exports without account access. The [7/28/90-day plan](MEASUREMENT.md) labels targets as hypotheses. |
| Owner decisions | Updated Bengali privacy and terms. `AdPlacement.astro` has two disabled end-of-content locations and no network integration. The [readiness and consent checklist](MONETIZATION.md) records the regional review, affiliate conditions and deferred payments. |

## Checks

- `npm test` passed 59 tests. `npm run check` reported zero diagnostics across 120 files. `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs --workers=1` passed all 41 Chromium tests.
- Both release-guarded `npm run build` packages passed `scripts/check-static.mjs` and `scripts/test-worker.mjs`. Each had 142 static HTML pages. `scripts/audit-search.py` matched 187 inventory rows and 320 distinct internal targets per build. Review and apex sitemap counts remained 0 and 125.
- Local packaged Chromium checks passed `scripts/test-offline.mjs 8796` and `scripts/test-measurement.mjs 8795 8796` with `CHROMIUM_PATH=/usr/bin/chromium`. The latter intercepts the Google loader with an inert response. No live GA4 ingestion, audience, search performance, consent compliance or ad approval was verified.

No property access or authorized private reports were available. Policy sources returned proxy CONNECT 403. Owner review is required before ad integration. No application, affiliate activation, payment setup, deployment or merge. Verify the PR head before any newly authorized phase.

---

# D6–D8 checkpoint · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · started at `e7c0b577694e61c46efc9f77c68db76a53ba94dd`.

| Scope | Audit | Changes |
| --- | --- | --- |
| D6 | Today and month used Bangladesh civil rules. Festival countdown and feeds used verified records. Embed snippets were fixed width. | WidgetGuide and embed now support automatic, light and dark themes, clipboard fallback, responsive frames and referrer protection. Middleware keeps embeds frameable. Feed outputs and headers identify the partial, all-day selection. Production IDs remain stable. Atom retains its verified list update plus three observances. |
| D7 | Daily responses already used no-store. Icons existed but installation and offline navigation were missing. | Layout links a manifest and registers the worker on production-origin builds. The opaque maskable icon uses the site's original favicon artwork. The build versions the worker and its two public assets. The fallback labels the build time in Kolkata, offers a retry and downloads the existing civil PDF. Freshness and local-day handle midnight, tab restoration and month markers. |
| D8 | The theme, personal calculator method and opt-in reminders already used browser storage. | Daily and Preferences add a saved calendar link and removable dated bookmarks. Site-specific reset also removes personal reminders. Birthday refreshes the local list and clears expired results. Privacy copy explains shared-device visibility and ordinary calendar URL parameters. |

No calendar records, verification thresholds, indexing decisions, dependencies, infrastructure or analytics settings changed. Browser storage is optional and may be blocked or evicted. No push or background reminder delivery.

## Local verification

- `npm test` passed 57 tests. `npm run check` reported zero diagnostics across 116 files.
- `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs --workers=1` passed 41 Chromium tests, including rollover, blocked storage, reset, widget copying and the previous tool regressions.
- Both no-origin and production-origin `npm run build` packages passed static and Worker audits. Each had 142 static HTML pages. The sitemap contained zero review and 125 apex entries. `scripts/audit-search.py` matched all 187 inventory rows per package.
- For the installation check, build locally with `SITE_URL=https://bongoponji.com npm run build`, run `node scripts/preview-pages.mjs --ip 127.0.0.1 --port 8798` and execute `node scripts/test-offline.mjs 8798` in another shell. Set `CHROMIUM_PATH=/usr/bin/chromium` when using system Chromium. The test uses a disposable profile and checks manifest and installability diagnostics, controller replacement, obsolete cache cleanup, offline fallback, PDF download and online recovery.

Physical devices, Safari and real installation UI remain untested. Next, verify the PR head before any separately authorized work. No Phase F work, merge or deployment.

---

# Phase E checkpoint · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · started at `5cb2f5b46a2aeafd1a1f5613b6330ae4f132cce9`.

| Scope | Outcome |
| --- | --- |
| E1 | `routes.ts`, `metadata.ts`, Layout, Daily, the slug template and sitemap enforce reviewed eligibility, contextual metadata and stable revisions. Updated Organization, WebApplication and list semantics. `scripts/update-llms.mjs` generates both public discovery files from the same eligible content. |
| E2 | Updated [keyword map](../../KEYWORD_MAP.csv), cross-year month links, festival evidence paths and tool navigation. [Internal link report](INTERNAL_LINKS.csv) shows at least two eligible referring pages per eligible URL. |
| E3 | Answer copy, calendar notes, Methodology, About and the shared visible FAQ explain field provenance, calendar differences and verification limits. [Phase E report](SEO_AEO_GEO_REPORT.md) includes the route matrix, source limits and owner checklist. |

`npm test` passed 56 tests and `npm run check` reported zero diagnostics across 109 files. `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs --workers=1` passed 34 tests. Both release-guarded builds passed `scripts/check-static.mjs` and packaged Worker tests. The final `scripts/audit-search.py` comparison checked 187 routes and 318 distinct internal targets per local package. All protected decisions matched. The sitemap counts were 0 for review and 125 for the apex.

Live robots, sitemap and current search-provider documentation were blocked by proxy CONNECT 403. Search Console data, external eligibility testing and independent Bengali review remain outstanding. No merge or deployment. Verify the PR head before any new scope.

---

# Phase D checkpoint · D4 and D5 only · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · started at `d555374ad4b02260e44dbf77f86f6e4ff4f1fec6`.

## D4 · Civil and personal tools

- The existing converter and birthday components already used the Bangladesh rules and had copy and reset controls. `Converter.astro`, `Birthday.astro` and `lib/personal.ts` add method selection, validation, anniversary and wedding calculations. Civil conversion still covers 16 October 2019 through 31 December 2099. Earlier births receive an explicit Gregorian-only explanation. West Bengal solar conversion stays gated.
- Full years and anniversary countdowns use Dhaka dates. The existing civil policy maps 30 Falgun to 29 Falgun in ordinary years. The existing Gregorian age comparison places the anniversary of 29 February on 1 March in ordinary years. Wedding dates are user selections with no religious recommendation.
- `ToolResult.astro`, `lib/tool-result.ts`, `ShareCard.astro` and `lib/card-canvas.ts` reuse the existing local Bengali renderer. Calculator PNGs download locally with a generic filename. Birthday and anniversary images omit the original date in both calendars. Results and actions clear on changes or reset. Only valid results can be copied or exported.
- `Layout.astro` and the slug template omit analytics and set no-referrer on the three calculator pages. The personal date input is unnamed. Dialog forms do not submit to a server. No birth date in local storage, analytics, query parameters or public artwork. Method persistence and one future reminder per type require explicit choices. Users can uncheck the method preference and delete reminders. Storage denial leaves calculations available. The privacy page explains these changes.

## D5 · Verified discovery

- `Discovery.astro` extends the festivals hub with an HTML list built from `verifiedKolkataDays()` and `verifiedFestivals`. The script filters those rows without downloading the source dataset. `lib/discovery.ts` handles the selected day, Monday–Sunday week or month. Tithi, nakshatra and festival filters intersect. The next matching approved festival countdown uses Kolkata civil days. Past, incomplete and held dates do not generate new events.
- Calendar and festival links, `lib/search.ts` aliases and `site.css` make the tool discoverable. The incomplete list explains the difference between sunrise tithi, astronomical phase transitions and independently approved observances. No inference of fasts or ritual times. No change to conversion code, the verified readers, evidence, release guard, dependencies or routes.

## Verification

- `npm test` passed 51 tests. `npm run check` returned zero diagnostics across 106 files. `tests/personal.test.ts` covers numerals, impossible and future inputs, leap days, coverage, privacy and period boundaries.
- `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs --workers=1` passed 34 tests in local Chromium. `tests/browser/personal.spec.ts` checks offline PNGs, blocked storage, opt-in and deletion, civil-only gates, resets, exact public listings without JavaScript and empty or held results.
- `node scripts/verify-builds.mjs` passed both release-guarded builds, static audits and packaged Worker checks. `scripts/check-static.mjs` verifies the calculator privacy exclusions, exact daily dates and approved festival links. The two builds checked 142 static pages each, with 0 and 125 sitemap URLs.
- All 187 Phase A inventory probes matched for HTTP status, redirects, canonicals, robots and sitemap eligibility. The only GA4 loader differences were the three calculator exclusions above.
- Packaged checks at 320, 390 and 1440px in light and dark mode covered the three calculators and filtered discovery. All 24 automated axe-core WCAG 2.0/2.1 A and AA scans were clear, with no document overflow. No external calculator requests were observed. Physical-device and assistive technology checks remain open.

Stop at D5. Verify the remote head before starting any separately authorized work. No merge, deployment or account changes.

---

# Phase D checkpoint · D1–D3 only · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · started at `c2495b090a6604d9801956224ac50056f6ac3051`.

| Scope | Changes and boundaries |
| --- | --- |
| D1 | `Navigation.astro` and `lib/search.ts` extend the existing title finder with normalized Bengali, English and curated Romanized queries, ranked links, keyboard controls and spoken result counts. The embedded list matches the 125 indexable paths and measures 12,410 bytes or 1,472 bytes gzipped. No search URL, network query or external index. |
| D2 | `Daily`, `FestivalActions`, `ShareCard`, `Layout` and the slug template share a gated model from `lib/cards.ts`. `pages/cards/[key].jpg.ts` prerenders 88 Kolkata and three festival images. The date, daily method version or festival slug, and artwork version determine each key. Increment the artwork version for revised content. Static cache lifetime is one hour. Dynamic query pages use generic public artwork. |
| D2 rendering | `sharp` 0.35.5 was already locked and is now a direct build dependency. Its Pango renderer uses the local OFL Bengali subset in `scripts/fonts` documented in `NOTICE.md`. Local Web Share, copy and 1200×630 or 1080×1080 PNG downloads use the page font. Clean links omit selections. Without canvas the dialog retains text and a copy option. |
| D3 | `CalendarControls`, `lib/studio.ts`, `lib/canvas.ts`, `lib/pdf.ts` and `site.css` replace whole-page printing from the control. Each annual or monthly page supplies its own period and accessible HTML. Month sheets show both calendars. Annual sheets use the selected convention. A4 print, direct image-based PDF, ink saving and monthly 1080×1920 wallpapers run locally. Optional partial West Bengal overlays come only from in-period approved observances. The existing 2027 PDF is unchanged. |

## Phase D verification

- `npm test` passed 46 tests including `tests/studio.test.ts`. All eight supported years and their 96 months were checked for continuity, alignment and overlay scope. `npm run check` returned zero diagnostics in 99 files.
- `node scripts/verify-builds.mjs` ran the release guard, both npm builds, `scripts/check-static.mjs` and packaged `tests/runtime/worker.mjs` checks. Each mode checked 142 HTML pages. Sitemap counts were 0 and 125. All 187 packaged route probes matched the Phase A inventory for HTTP status, redirects, canonicals, robots and index eligibility.
- All 91 public JPEGs passed the filename, 1200×630 geometry and 120,000-byte budget checks. They total 6,351,327 bytes. The largest measured 76,791 bytes. Visually reviewed Bengali conjuncts in the Shivaratri artwork and local daily and festival previews.
- `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs --workers=1` passed 29 Chromium tests using the existing local adapter. `tests/browser/studio.spec.ts` exercises disconnected searches and exports, held and invalid cases, clipboard and canvas fallback, and a simulated Web Share target.
- Reviewed downloaded and browser-printed 2027, February 2027 and Baishakh 1434 samples including ink saving. Poppler reported one A4 page in all six PDFs. The direct downloads measured 391,995–638,045 bytes.
- After dialog animations settled, 30 local packaged axe-core WCAG 2.0/2.1 A and AA scans found no violations or document overflow across the open finder, two share dialogs and two calendar studios at 320, 390 and 1440px in both themes. Native share destinations, physical printers and assistive technology still require device testing.

Offline operation covers the loaded page and its resources. Navigation to uncached pages still needs connectivity. No new data, paid service, PWA, deployment or merge. Verify the remote PR head before the next authorized scope.

---

# Phase C checkpoint · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · started at `c2f1274ea774e3c185daa206446adba366735ac5`.

| Scope | Outcome |
| --- | --- |
| C1 · Evidence | Shared Kolkata policy, typed coverage, daily, element and observance readers now enforce date, region, provenance and conflict checks. Baseline fingerprints and original method versions match. |
| C2 · Research | [Source access and research](CALENDAR_EVIDENCE.md) and [840-row matrix](COVERAGE.csv). Expansion BLOCKED by proxy CONNECT 403 and absent new review and reuse evidence. No release data change. |
| C2 · Automation | Updated the scheduled verifier, prebuild check and both validation workflows. Local runs for 2026–2030 reproduced 88 approvals and withheld 1,735 pending and three conflict dates. A local January 2027 staging run made zero additions. No hosted dispatch. |
| C3 · Public evidence | Updated Daily, Month, SourcesPage, Coverage, MethodologyPage, FAQ, corrections, festival and widget views. Supported civil, unsupported local, pending and conflict states have distinct messages. |

## Phase C verification

- `npm test` passed 43 tests. `npm run check` reported zero diagnostics in 90 files. `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs --workers=1` passed 21 local Chromium tests.
- `node scripts/verify-builds.mjs` passed both static and packaged Worker audits in sequence. The no-origin preview had zero sitemap entries, production-origin had 125, and each static audit checked 142 pages. The 125 paths matched Phase A.
- The packaged sources, methodology, corrections, held daily and unsupported daily pages had no document overflow or axe-core 4.14.1 WCAG 2.0/2.1 A and AA violations in 30 scans at 320, 390 and 1440px across both themes. Manual device and assistive technology checks remain open.
- The Phase B data JSON, empty reference manifest, civil PDF, social image and lockfile are unchanged. No merge, production change or deployment.

---

# Phase B checkpoint · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · started at `2f53b8ada5955c52ff0be667db36db7ac97225f3`.

| Scope | Result |
| --- | --- |
| B1 | [Design system and inventory](DESIGN_SYSTEM.md). Shared shell, navigation, icon set, tokens, local branding and Organization logo. |
| B2 | City-local date, daily evidence, compact calendar, quick tools, verified countdowns and upcoming civil month starts in Daily and Month. |
| B3 | Daily navigation, calendar controls, festival actions, converter, birthday and age results, pending and missing pages, widget timezone. [96 viewport comparisons](phase-b/viewports.csv) and [36 screenshots](phase-b/). |

## Phase B verification

Ran the two build modes and checks listed below. Both builds passed. The production-mode static audit checked 125 sitemap entries and 142 pages. The preview checked zero entries and 142 pages. The packaged Worker passed. The static checker now compares the calendar hub list with all 88 approved days and checks the three conflict holds. Logo assertions now require the packaged asset.

`npm test` passed 37 tests. `npm run check` returned zero diagnostics on 84 files. `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs --workers=1` passed 19 tests using the local Chromium adapter and example-origin server, including eight new cases in `tests/browser/experience.spec.ts`.

Replayed the [187 entries](ROUTE_INVENTORY.csv) against both local Pages builds. The path sets matched exactly. Only content size, rendered text length and link counts changed in the comparison. All 125 eligible paths kept HTTP 200 and their apex canonicals. Missing path and unknown city probes retained 404. The existing direct `/404` resource remains noindex with no canonical. No deployment or production probe.

Physical-device and assistive technology checks remained open at this checkpoint. Phase A's public access blockers and duplicate alias are unchanged.

---

# Phase A checkpoint · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · Phase A started at `38e07a6a5668bd140e3ad8340b7f448e665c2d46`.

| Work | Result | Evidence |
| --- | --- | --- |
| A1 repository and local builds | PASS | [Baseline](BASELINE_AUDIT.md), [187-row inventory](ROUTE_INVENTORY.csv), [preservation decisions](SEO_PROTECTION_PLAN.md) |
| A1 public checks | BLOCKED | Proxy denied CONNECT to apex, www and Pages. Use the prior live baseline. Duplicate alias remains open. |
| A2 design and measurement | Captured, issues open | [96 viewport checks](VIEWPORTS.csv), [108 screenshots](screenshots/), [48 mobile lab runs](PERFORMANCE.md). Serious inline-link findings and very dense grids require follow-up. |
| A3 search and competitors | BLOCKED for fresh data | [Owner export guide](GSC_EXPORT_GUIDE.md), [empty CSV](SEARCH_EVIDENCE.csv), [historical review and access record](COMPETITOR_AUDIT.md). No authorized Google reports or reachable competitor pages. |

## Local verification

From the repository root with the existing lockfile installation and Astro telemetry disabled, ran the following checks. Wrangler 4.168.0 copies each build to a separate temporary directory. Keep each preview process in its own shell for comparisons.

```sh
npm test
npm run check
npm run build  # SITE_URL unset
node scripts/check-static.mjs --preview
SITE_URL=https://bongoponji.com npm run build
node scripts/check-static.mjs
node scripts/test-worker.mjs
npm run preview:pages -- --port 8789
# In another shell with SITE_URL unset
npm run build
node scripts/check-static.mjs --preview
npm run preview:pages -- --port 8790
```

37/37 unit tests, zero Astro diagnostics across 79 files, both preview audits (0 entries / 142 pages), apex audit (125 / 142) and packaged workerd test passed. The browser suite used the existing example-origin dev service on port 4321 and the cloud environment's local Playwright adapter for system Chromium. `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs` passed 11/11. The adapter lives outside tracked source. On a standard installation use the README's Playwright setup. These functional tests do not clear the separate axe findings.

For later review, compare the inventory against newly packaged responses before changing route policy. Store private exports separately. Only audit documentation and screenshots changed in this phase, plus the root progress, limitations and handoff entries. No release or account changes.

## Phase G · Verify both packages and festival countdown

From 9da34a02 on PR #7. See docs/v2/PHASE_G.md and tests/browser/experience.spec.ts. Passed 59 unit, 41 existing browser and one new countdown case, type, static, Worker, route, offline and mock measurement checks. Hosted redirects unverified. Next run accessibility and visual checks.

## Phase G · Check Bengali layouts and accessible navigation

Added scripts/check-visual.mjs, docs/v2/phase-g captures and axe results, PHASE_G.md review and mobile menu regression. 48 scans clear, touch and focus test passed. Manual assistive technology review open. Next compare Lighthouse medians.

## Phase G · Reduce calendar rendering work and verify script budget

Saved Layout, Month and screen CSS fixes plus scripts/check-js-budget.mjs and scripts/measure-mobile.mjs. See docs/v2/PHASE_G.md. Full 43-case browser rerun and package audits passed. Next finish three mobile runs per route and review medians before security checks.

## Phase G · Inline the shared ornament to recover mobile paint time

Replaced the preload with the local Alpona component in Daily and festival markup, preserving the public asset. Home LCP median 834 ms. See docs/v2/PHASE_G.md for the corrected Worker invocation and reruns. Next capture the complete eight-route comparison, recheck visuals and audit assets.

## Phase G · Record all 24 mobile Lighthouse observations

docs/v2/phase-g/mobile.csv and docs/v2/PHASE_G.md compare medians with Phase A. Performance 96–100, A/BP 100, eligible SEO 100, held SEO 69 as expected. Field p75 unavailable. Next finish asset, visual and security evidence then G3.

## Phase G · Verify response policy and document security holds

Added scripts/check-response-policy.mjs and recorded the limited local review in docs/v2/PHASE_G.md. Both response matrices and ws resolution passed. Signature retrieval blocked, independent security review open. Next finish manual contrast correction, rerun final package checks and close G3 on HOLD.

## Phase G · Improve contrast and record the G3 release hold

Final audit in docs/v2/PHASE_G.md. Updated site.css ornament contrast, phase-g captures, check-visual and audit-search. 59 unit, 43 browser, 48 axe, both package and asset audits passed. G3 gates 1, 2, 3 and 5 PASS in tested scope. Gates 4 and 6 BLOCKED. Software HOLD, data partial and unchanged. Next require independent security clearance and explicit owner authorization. Stop at Phase G. No merge or deployment.
