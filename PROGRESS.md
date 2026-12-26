# Project progress

## AdSense content-depth guides · 26 December 2026

AdSense rejected the site for low value content. Audit (docs/adsense-low-value-audit-2026-12-26.md): 105 of 127 sitemap URLs are templated calendar pages; editorial depth was concentrated in methodology/sources. Added /guides/ hub plus four original Bengali guides (tithi, nakshatra, Bengali calendar systems, how to read and verify the panjika), each with FAQ, no festival dates and no muhurat claims. Guides wired into sitemap routes (132 entries), llms.txt, primary nav and footer. No calendar data, robots or Cloudflare changes. AdSense review deliberately NOT re-requested: deploy, index, add more guides and grow traffic first.

Local verification: npm test 89/89, npm run check 0 diagnostics, npm run build complete; guide pages render 353-587 visible words.

CI fix · 26 December 2026: the guides deploy (d5078ba) failed "Validate calendar and build" because scripts/check-static.mjs still hard-coded the pre-guides sitemap count (127) and allowed FAQPage schema only on /mcp-server/, /methodology/ and /panchang-reddit/. Updated the audit to expect 132 sitemap entries including /guides/ and the four guide pages, and to allow + visibly validate FAQPage on the four guides (3+ questions each, rendered as h3/p). No site content, calendar data, robots or Cloudflare changes. Local verification: check 0 diagnostics, test 89/89, verify-builds passed preview + production (132 sitemap entries, 149 static HTML pages), Playwright e2e 46/46. npm audit could not run locally (registry proxy policy); CI runs it.

CI fix 2 · 26 December 2026: the check-static fix (b7942da) then failed CI at `npm audit --omit=dev --audit-level=high` — new high-severity advisory GHSA-42h4-gpjh-8xhf in domutils 3.2.2 (astro > svgo > css-select > domutils). Added npm override `domutils: ^4.0.3` (resolves 4.1.2) and regenerated package-lock.json. No site content, calendar data, robots or Cloudflare changes. Local verification: check 0 diagnostics, test 89/89, verify-builds passed (132 sitemap entries, 149 static HTML pages), Playwright e2e 46/46. npm audit still blocked locally by registry proxy policy; CI is the audit gate.

## 3D interactive landing hero · 20 December 2026

Homepage hero rebuilt to the approved 3D mockup: ivory/maroon/saffron, huge আজকের পঞ্জিকা title, pointer-tilt spiral calendar (real current Gregorian month, today marked; Bangladesh civil label kept rule-based, West Bengal date still approval-pending), floating glass cards for sunrise tithi, nakshatra, sunrise, sunset and yoga-karana, next verified festival pill, and four feature cards (calendar, festivals, Ekadashi, marriage). Every value comes from the existing verified daily record; when a day is unsupported/conflict/pending the scene shows the status notice instead of timings. The mockup's illustrative April 2026 dates and shubh-muhurat timing were not copied: muhurat stays gated, so the marriage card states verification is pending and no timing is published. Daily summary/provenance/share extracted to DailySummary.astro unchanged; non-home daily pages keep the previous hero. Also commits the already-live AdSense account meta and public/ads.txt so a Git rebuild cannot drop them. No calendar data, robots or Cloudflare changes.

Local verification: npm test 89/89, npm run check 0 diagnostics, npm run build passed; desktop and mobile screenshots compared against the mockup. Merge/deploy route: branch + PR; Muse GitHub integration merge may be blocked (403), then owner/Codex merges.

## Reddit GEO explainer · 20 December 2026

Added the standalone indexable /panchang-reddit/ page: an English + Bengali explainer of what a panchang/panjika is (tithi, nakshatra, sunrise rule, why sites disagree), aimed at Reddit readers, linking to /panjika/today/. It carries no muhurat timings and no festival dates; accuracy copy states the IMD Rashtriya Panchang / Ramakrishna Mission verification gate (verified or unpublished). Sitemap grows 126 to 127 entries; llms-full.txt regenerated. No calendar data, robots or Cloudflare changes.

Local verification: npm test 89/89, npm run check 0 diagnostics, verify-builds passed preview (0 sitemap) and production (127 sitemap entries, 144 static HTML pages). Merge to main and the resulting Pages rebuild remain owner/Codex steps; Muse GitHub integration cannot merge.

## Favorites and calendar subscriptions · 17 December 2026 UTC

Added Google Favorites to the shared footer. The noindex /widgets/ page offers webcal, Google Calendar, copy and download links for both feeds. The static /panjika/kolkata.ics contains 88 verified all-day sunrise observations with per-record evidence dates. The three-event West Bengal calendar is byte-for-byte unchanged.

Local verification passed 89 unit tests and 46 Chromium tests. Astro reported no diagnostics. Preview and production builds passed static and Worker checks, including 0 and 126 sitemap entries respectively. Mocked measurement checks passed. ICAL.js parsed both feeds served by local Pages. Local page comparisons matched 17 December 2026 (শুক্লপক্ষ অষ্টমী, 06:10), 11 February 2027 (সরস্বতী পূজা) and 15 April 2027 (পয়লা বৈশাখ). Live comparisons remain blocked by proxy HTTP 403 responses.

## MCP Phase D · 16 December 2026 UTC · Local verification passed

The [verification report](docs/mcp-verification.md) records 86 unit and 45 Chromium passes, zero Astro diagnostics, both build modes, five positive and three negative local SDK cases, package checks and three local page comparisons. The versioned Registry schema passed. Muse will check live values separately. OpenAI portal validation remains unconfirmed.

The owner approved making /mcp-server/ indexable on deployment. Production-origin builds retain all 125 prior sitemap entries and add only that URL, for 126. Robots is unchanged and the preview stays isolated. [Owner steps](SUBMISSION.md) prioritize OpenAI and Google. The Claude directory submission is deferred. Claude compatibility and the package remain intact. No merge, deployment, settings changes or submissions.

## MCP Phase C · 16 December 2026 UTC · Owner and Muse review

The [server and listing guide](docs/mcp-server.md) covers the shared metadata, OpenAI ZIP, Claude and Google console materials, Registry, discovery routes and Origin policy. [SUBMISSION.md](SUBMISSION.md) is for later owner use. Phase D has not started.

- `npm run generate:mcp` and `npm run check:mcp` passed, including all 61 phrases, five positive cases and reproducible two-file ZIP (SHA-256 `26d47424a8272e9034a237d91819ffc2c7e565f3403717d9b4e82234815be54d`).
- `npm run check` returned zero diagnostics. `npm test` passed 84 tests. `npm run test:e2e -- --config .astro/cloud-playwright.ts --workers=1` passed 45 Chromium tests including keyboard setup and endpoint copying.
- `node scripts/verify-builds.mjs` passed both static and workerd checks. Each build checked 143 static HTML pages. The preview had zero sitemap entries and the apex retained exactly the same 125 URLs. No robots or calendar data changes.
- `node scripts/test-mcp-client.mjs` passed on local Pages, including all five mapped submission cases. The landing page, both llms files, catalog, card, icon and OpenAPI returned HTTP 200 without redirects. All five request examples and five responses validated against their OpenAPI schema branches.
- The local origin matrix covers omitted, same-origin, approved foreign and rejected foreign Origin values. Hosted client tests remain outstanding. No merge, deployment, submission or Cloudflare action.

## MCP Phase B · 16 December 2026 UTC · Owner and Muse review

The owner approved [Phase A](docs/mcp-audit.md), pushed as `fa43302b2b4020e2cfda81e48a251cf7e9a566d7` on `bongoponji-mcp`. [Phase B](docs/mcp-server.md) adds the official SDK, five read-only tools, three prompts, two resources and direct verification routes for OpenAI and Google. The runtime identity comes from `metadata/listing.json`. No changes to calendar records, site eligibility, GA4 or sharing.

- A clean lockfile install and `npm run check` passed. `npm test` passed 84 tests in 14 files, including 25 new MCP cases.
- `node scripts/verify-builds.mjs` reproduced 88 Kolkata approvals and passed static and workerd checks on both builds. Each checked 142 static pages. The preview sitemap was empty. All 125 production URLs matched the route inventory.
- `npm run test:e2e -- --config .astro/cloud-playwright.ts --workers=1` passed all 44 site tests using the workspace Chromium executable. The ignored local config only selects the browser and resolves the existing test paths.
- `node scripts/test-mcp-client.mjs` passed against local Wrangler Pages. Verified all five tools, three prompts, two resources and direct challenge responses with disposable bindings. Missing bindings returned 404.
- `npm audit --omit=dev --audit-level=high` exited successfully with the same five moderate findings as Phase A. The ws override remains in place.
- Stop here for owner and Muse review. No Phase C listing packages, external submissions, Cloudflare changes, merge or deployment.

## Current decision · Phase H · 15 December 2026 UTC

**HOLD.** [Final release report](docs/v2/FINAL_RELEASE_REPORT.md) · [Owner checklist](LAUNCH_CHECKLIST.md) · [PR #7](https://github.com/Boosad96/bongoponji/pull/7). This decision supersedes the dated history below.

From `38cf026` to tested implementation `ebe7523`, fixed host-dependent share links and copied widget code, added exact-origin clipboard, preview and Web Share checks and changed only the share dialog palette. Public links use the HTTPS apex without private selections. No data, route, dependency or production configuration change. Updated README, search review, limitations, launch steps, status and handoff.

Passed 59 unit and 44 Chromium tests, Astro diagnostics, static and Worker checks in both modes, 187 inventory rows per build and 12 dialog accessibility checks. Mobile Performance medians were 96–100. Evidence is under [phase-h](docs/v2/phase-h/). Independent security review, current CI and hosted verification remain open. Owner action starts with preview review and a known-good rollback record. No merge or deployment.

## Earlier milestones

## Phase 1

Created the local Git repository and established an Astro, TypeScript and Tailwind baseline. Built civil and West Bengal source-check engines, an Astronomy Engine wrapper and a publication gate. Documented PAC, RKM and Bangladesh evidence, tolerances and rule boundaries. The first milestone tests passed. Full traditional validation and source table reuse clearance are open.

## Phase 2, civil product and fail-closed daily shell

Built the Bengali-first homepage, light and dark themes, local-time daily routes, city and region selection, bidirectional Bangladesh conversion, and annual and monthly views. Static HTML includes calendar data. Workerd exercised the packaged Pages Worker and the three independently checked Kolkata sample records. The dependency audit prompted upgrades to Astro 7 and the Cloudflare 14 adapter after their package requirements were verified. Production build, source checks and the refreshed audit passed. Browser QA remains blocked by the managed server startup failure.

Added conditional sitemap and canonical origins, noindexed festival and muhurat routes, Search Console and migration guidance, CI and competitor research. These are support for the core milestone. Phase 3 verification and deployment are open.

## Phase 3, GitHub recovery and indexing checks

Reconnected the existing checkout to the public repository `Boosad96/bongoponji`. The initial remote `main` already matched the two original local commits, and local `main` now tracks `origin/main`. This checkpoint adds an audit for both review and configured-origin builds. The configured-origin build passed checks for 84 sitemap URLs and 113 static pages. The review build passed checks for an empty sitemap, blocked crawling and noindex metadata on all 113 static pages. Pending festival and muhurat routes stay out of the configured-origin sitemap. No daily Panchang records or observance dates were added.

All 16 Vitest tests, Astro diagnostics and the packaged workerd integration test passed. The Playwright web server exited before browser cases could run. Cloudflare deployment and Search Console verification remain open.

## Phase 3, validation and domain preparation

Expanded independently checked Kolkata solar and sunrise-tithi coverage to 27 November–3 December 2026. Added navigable daily dates with invalid-input handling, production-origin restrictions for Cloudflare Pages, publisher metadata and browser regressions for date navigation, regional switching and theme persistence. See PHASE_3_REPORT.md for the execution checklist and VALIDATION_REPORT.md for date-by-date comparisons.

Next: obtain the verified 1434 Kolkata month boundaries and permission or an independently reusable rule set for traditional calendar work. Continue authoritative comparisons beyond 3 December, deploy the noindexed Pages build through the owner account, then verify the custom apex and Search Console after release clearance.

## Phase 4, Step 1 boundary investigation

Added a research-only Kolkata solar boundary probe based on RKM's described local mean midnight convention and an independently evaluated Sun position. It generated 24 pending candidates. Ten 1433 candidates agree with the existing PAC fixture, and two differ by one civil day. Printed examples reported by RKM corroborate the probe on the two differences. The dated comparison table and method notes are in VALIDATION_REPORT.md. A follow-up cross-check against the Vivekananda Math, Barrackpore schedule corroborated nine 1433 starts and explicitly anchored 1 Baishakh 1434 to 15 April 2027. Full 1433–1434 coverage and reuse clearance remain unresolved. No daily records or publication paths changed.

GitHub Actions run [45984998863](https://github.com/Boosad96/bongoponji/actions/runs/45984998863) confirms all five Phase 3 browser tests executed and passed on commit 4401e9a. The managed local startup failure remains a separate issue. Phase 4 browser work has not begun because the earlier steps are gated.

The Phase 4 checkpoint passed 21 Vitest tests, Astro diagnostics, the example-origin audit (84 sitemap entries and 113 static pages), the packaged Worker integration, and the noindexed review build audit (zero sitemap entries and 113 static pages).

## Phase 4, Grahan cross-check

Pinned MIT-licensed Grahan Vedic 1.0.1 as a development dependency and ran the independent sunrise comparison on 24 boundary candidate days and all 393 Step 2 dates. Reproduce the per-date report with `node scripts/cross-check-kolkata.mjs`. See VALIDATION_REPORT.md for agreement counts and the differing sunrise tithi on 5 August 2027. Engine agreement has no publication authority. The 1434 printed edition and equivalent 2027–28 institutional schedule could not be confirmed as published. Eleven 1434 boundaries remain gated on the reference becoming available. The release dataset still covers 27 November–3 December 2026.

## Step 2, December-only checkpoint

Resolved the September Grahan sunset anomaly by isolating its higher refraction constant. Published online Kolkata tables assign Shukla Chaturthi on 5 August 2027. The two engines disagree close to sunrise, and the applicable PAC or printed folio is still unavailable, so the date is withheld. Compared all 28 December candidate dates with PAC and approved 22. The six failed dates are listed in VALIDATION_REPORT.md. The authorized December batch does not open the 1434 boundary gate or subsequent months.

Local validation passed 22 Vitest tests, Astro diagnostics, the example-origin static audit and Worker test, and the noindexed review build with an empty sitemap. The dataset holds 29 records in total.

## Step 2, January checkpoint

Reran the six withheld December dates as a sunset diagnostic with Grahan's refraction and solar semidiameter. Five passed the exact-minute check. 27 December still missed, and 9 December still has a separate tithi conflict under the existing method. December publication entries were left intact.

Validated all 31 January dates against the PAC Kolkata horizon table and Pausha or Magha folio under the established method. Approved 16 dates and withheld 15. See VALIDATION_REPORT.md for each comparison. The release dataset now contains 45 records. Later batches and the traditional month-boundary gate remain open tasks.

Local checks passed 23 Vitest tests, Astro diagnostics, the example-origin build and static audit, the packaged Worker test, and the noindexed review build audit.

## Step 2, versioned horizon correction

Adopted `drik-sunrise-tithi-v2` for new approvals. Earlier v1 approvals keep their method and values. The v2 rerun approved December 12 and 29 and January 1, 5, 10, 13, 21, 23 and 26. The other twelve reruns remain withheld. January 31 and December 9 retain the sunrise-tithi conflicts. December 27 still misses the exact solar comparison. Next batch is February 2027 under v2.

## Step 2, February checkpoint

Compared 28 February Kolkata dates under v2. Approved 15, bringing the release total to 69. The 13 withheld February dates and their comparisons are in VALIDATION_REPORT.md. Future daily batches should use v2 for new approvals, retain v1 provenance on existing records, and use the same date-specific PAC checks. The separate 1434 month-boundary publication gate remains unresolved.

Local validation passed 24 Vitest tests, Astro diagnostics, the example-origin static and packaged Worker checks, and the noindexed review build audit.

## Phase 4 v3 prompt, Step A

Recorded unrounded v2 residuals for both horizon events on all 25 withheld dates with PAC rows. Flooring matches 9 of 50 compared events versus 24 for nearest-minute rounding, and rescues no misses. The evidence does not justify v3. Proceed with the March Step B batch using v2 and the existing gate.

## Phase 4 v3 prompt, Step B March

Checked all 31 March dates with v2 and approved nine. The print edition provides the 2027 Chaitra tithi and horizon rows from 22 March onward. The online Chaitra page contains 2026 data. Next check April against the printed 2027 folio and horizon table.

## Phase 4 v3 prompt, Step B April

Checked all 30 April candidates. The PAC 2027 appendix covers 1–20 April and ten of those dates passed under v2. Withheld 21–30 April for missing applicable references and ten other April dates for failed comparisons. Release total is 88. Next confirm whether PAC has published its full 2027–28 horizon and tithi edition before checking May.

The May batch is blocked: the latest accessible PAC Kolkata horizon and tithi references end on 20 April 2027, and no applicable 2027–28 edition was located. March and April each passed 24 Vitest tests, Astro diagnostics, the example-origin static audit and Worker smoke test. April also passed the noindexed review audit. The [March CI run](https://github.com/Boosad96/bongoponji/actions/runs/45998528630) and [April CI run](https://github.com/Boosad96/bongoponji/actions/runs/45998665267) also passed. A continuation recheck of the [PAC English editions index](https://packolkata.imd.gov.in/rashtriya-panchang-english.php) still found 2026–27 as the latest listed edition on 2026-11-27. No new daily records qualified for comparison.

## Step D, verified festival pages

Published source-attributed pages in the repository for Saraswati Puja, Maha Shivaratri and Poila Boishakh. Each requires an existing verified Kolkata daily record. The pages show the applicable Bengali calendar convention and no ritual timings. Other festival pages remain noindexed. May validation and the 1434 publication check are deferred by instruction. Next run Step F browser and Lighthouse checks.

## Step F, local browser and Lighthouse

All five Playwright cases passed locally. Captured three mobile screenshots and measured Lighthouse on the local Astro dev service. See VALIDATION_REPORT.md for scores and metric caveats. Fixed dangling sourcemap references in the Pages package. The Wrangler preview still hits a local missing-facade error. Next implement Step G growth features with verified festival inputs only.

## Step G, growth features

Added embeddable today, calendar month and verified-festival countdown views, verified festival sharing, a Bangladesh civil 2027 PDF download, and Bengali birthday and age tools. Local browser checks passed on seven cases. Next implement Step H with a fail-closed reference gate and run the manual workflow.

## Step H, scheduled verification

Added a keyless GitHub Actions workflow for October generation, monthly revalidation and on-demand runs. Local January 2027 dry run regenerated 31 candidates, reproduced 23 prior approvals, found seven missing references and retained one conflict. The release file was unchanged. New approvals require an individually reviewed PAC comparison that clears every existing tolerance. The local suite passed 26 Vitest tests, Astro diagnostics, seven Playwright cases, and packaged Worker tests for both build configurations. The configured-origin and review audits passed with 89 and zero sitemap entries respectively, over 112 static HTML pages.

The [manual January workflow run](https://github.com/Boosad96/bongoponji/actions/runs/46001172951) succeeded, uploaded the report, ran seven browser cases and recorded zero new records. The [main-branch CI run](https://github.com/Boosad96/bongoponji/actions/runs/46001171920) also passed.

## Step E, ritual review, sunrise elements, and festival performance

Reviewed marriage, Annaprashan, Griha Pravesh and Upanayan in that order. All remain UNVERIFIED and noindexed pending a complete Kolkata rule and independent dated reference. Verified and exposed sunrise nakshatra, yoga and karana for five previously approved Kolkata dates only. The other dates and later karanas remain pending. Five sankranti candidates matched the signs but missed their PAC times by four minutes, so the timings stay withheld. See VALIDATION_REPORT.md for each comparison and the exact scope.

Added a Bengali font preload to verified festival pages. Lighthouse mobile lab medians on the built Poila Boishakh page were 0.75 s before and after, and the earlier 4.1-second dev result did not reproduce. The suite passed 26 Vitest tests, seven Chromium cases, Astro diagnostics, build audits and packaged Worker checks.

## v4 reference checkpoint

Rechecked the PAC index and download listing, the printed 1434 listing and the Math schedule on 27 November 2026 IST. No applicable new references surfaced. Skipped Step 2 and continued with the offset diagnostics.

## v4 diagnostics, approved expansion and launch preparation

Compared 57 withheld and 88 approved horizon pairs across six variants and checked apparent noon separately. Retained v2 and all existing tolerances. PAC's variable monthly ayanamsa brought five sankranti instants within one minute, with verification recorded in VALIDATION_REPORT.md and no ritual or ingress UI output. Confirmed sunrise nakshatra, yoga and karana on all 88 approved Kolkata dates, up from five. Four rites and thirteen festivals remain withheld.

Measured three live review pages via mobile Lighthouse. Live LCP was 0.836–0.877 s. Identified the converter's font-driven CLS regression and changed its font display policy. After the automatic review rebuild, live mobile Lighthouse measured CLS 0, LCP 0.843 s and Performance 100. Fixed local Wrangler Pages preview by isolating the package from Astro's generated Workers configuration. Added LAUNCH_CHECKLIST.md for the owner. The suite passed after the reference, diagnostics, expansion, performance and launch checkpoints, including 26 Vitest tests, Astro diagnostics, the configured-origin audit (89 sitemap entries and 112 static pages), and the packaged Worker checks. The final seven Playwright cases passed.

## v4 follow-up, structured data and multi-year calendars

Added homepage and verified festival JSON-LD and extended civil year and month routes through 2030. The local generator processed 1,096 future candidates across 2028–2030 and approved zero. The configured-origin audit passed on 115 sitemap entries and 138 HTML pages. The review audit passed with an empty sitemap. All 26 unit and eight Playwright tests passed, along with Astro diagnostics and packaged Worker checks in both configurations.

The [2028 workflow dispatch](https://github.com/Boosad96/bongoponji/actions/runs/46015687227) passed and published zero records. The live Git-connected review now serves the homepage and all three verified festival JSON-LD blocks, plus the February 2030 civil calendar. The tested review routes retain noindex.

## v5 design review

Confirmed the live report against desktop and a 390 px Chromium viewport. Preserved the West Bengal and Bangladesh publication gate. Fixed converter first use, birthday results and explicit historical coverage, hero and calendar density, navigation affordances, labels, and the verified festival lists. See VALIDATION_REPORT.md for the findings that did not reproduce.

After the automatic live rebuild, verified the first-click conversion, adult and covered birthday cases, both themes, the West Bengal and Dhaka data gate, the November today marker, and the three dated festivals. Chromium passed the main pages at 390 px. The 26 unit tests, 11 Playwright tests, and both build audits passed.

## v5.1 Pages production origin

On 27 November 2026 IST, deployment `d070122e` and the Pages project alias both served a zero-entry sitemap and `User-agent: *` followed by `Disallow: /`. That output corresponds to the review build. Local tests could not reproduce the failure with the correct build environment. With Cloudflare Pages production flags and SITE_URL set, the build emitted 115 apex sitemap entries and robots.txt with `Allow: /` and `Sitemap: https://bongoponji.com/sitemap.xml`. With SITE_URL unset, the review build retained zero entries and `Disallow: /`. All 26 unit tests, Astro diagnostics, both builds and static audits, and the production Worker smoke test passed.

Astro now logs the validated public SITE_URL or that it is unset during builds. A fresh Git push of `7da6fdc` triggered successful Pages deployment [d341a5ca-ce4f-4606-a9f6-908fe0bff121](https://d341a5ca.bongoponji.pages.dev). Direct requests confirmed zero sitemap entries and robots.txt containing exactly `User-agent: *` and `Disallow: /`. Retry reuse alone cannot explain both deployments. The fresh artifacts still have no effective production origin. Cloudflare sign-in was required to check the deployment log and whether SITE_URL was stored as plaintext or encrypted, or scoped incorrectly. The exact dashboard cause remains unconfirmed.

Next for v5.1: in Cloudflare Pages → bongoponji → Settings → Variables and Secrets, select Production and check that SITE_URL is a Text variable with value `https://bongoponji.com`. Keep it unset in Preview. On the next fresh build, check the `[bongoponji] SITE_URL:` log line, then fetch the new deployment's sitemap and robots files directly. Acceptance requires exactly 115 apex URLs and the two production robots directives recorded above.

## Verified feeds and 2027 list

Added a Bengali 2027 list of the three observances that already pass the daily gate, an iCalendar file of those dates only, and an Atom feed of the same records. Titles and descriptions on the homepage, daily pages, year pages, month pages, and verified festival pages now use the phrases people search, without stating an unpublished solar date. A disclaimer page sits beside the existing privacy, terms, about, and contact pages. Language markup is `bn` with a matching hreflang. Separate `bn-IN` and `bn-BD` alternates were not added, because those regions do not have their own accurate URLs yet.

## Trust and indexing

Opened `/panjika/today/`, `/panjika/tomorrow/`, `/festivals/`, `/festivals/2026/`, and `/festivals/2027/` to indexing and the sitemap. Muhurat, corrections, widget routes, and `/festivals/durga-puja/2026/` stay noindexed. Added favicon files, a 1200×630 share image, sitemap lastmod, breadcrumb names, Event markup only for festivals that already passed the daily gate, and a visible methodology FAQ. Month and year pages now include a dated introduction, 2026 civil office closures, and a West Bengal versus Bangladesh note. Ritual dates from the holiday notification are not published. About, methodology, and sources describe only the published rules. The public mailbox is hello@bongoponji.com. The 1 December 2026 solar date and the three conflict holds are unchanged.

## v5.2 Pages variable delivery

The owner confirmed that Production has a plaintext SITE_URL with the correct apex value and Preview has no SITE_URL. The supplied build log for d341a5ca shows Astro received no SITE_URL and that Pages reported no build variables while reading wrangler.toml. The fallback log wording describes the resolved build settings. The deployment itself was marked Production.

GitHub's Cloudflare Pages check for the main push at 7da6fdc points to the expected bongoponji project and deployment. That corroborates the reported branch and Git connection. The reported build command and output match package.json and the root Pages configuration. The dashboard build preset and effective Node version still need inspection. The repository runs Astro directly and packages its output afterward. Neither GitHub workflow deploys to Pages. The root Pages config has no vars, and the Workers config is used by the Astro adapter. Cloudflare documents that a Pages Wrangler file can take precedence over dashboard settings, making the active root config a plausible lead. Which source the builder used for this deployment remains unconfirmed. [Cloudflare Pages configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/)

The dashboard session is signed out and displayed a verification error. At that checkpoint, the Production re-save, retry, and fresh Git build remained pending. See the subsequent checks below. Record the deployment ID, resolved-origin log line and direct sitemap/robots responses after each attempt before moving on. Repo code and staging configuration were untouched. If these dashboard remedies fail, obtain owner approval before testing a build-configuration fallback. One candidate is to have the dashboard own the Pages configuration in a controlled trial, preserving the output directory and compatibility date and keeping the Workers configuration in place. Avoid a default SITE_URL.

Local verification passed all 26 unit tests and Astro diagnostics. The configured build produced 115 apex URLs, `Allow: /` and the apex sitemap line. The unset preview build produced zero URLs and `Disallow: /`. Both static audits passed on 138 pages. Production deployment verification remains open.

### Fresh production build request, 27 November 2026 at about 23:01 IST

The owner confirmed that d341a5ca remained the latest Production deployment. The two intervening documentation commits skipped CI, so neither tested the current dashboard settings. The owner reconfirmed that Production SITE_URL is plaintext and Preview has no SITE_URL. This documentation commit intentionally triggers a fresh Git-connected Production build without changing configuration. Verify the resolved SITE_URL in the new deployment log and check the deployment URL for exactly 115 apex sitemap URLs, `Allow: /` and the apex sitemap directive.

The non-skipped main commit `9a1038e` triggered [deployment b0063586-4413-4b11-b06e-45f5928d03c2](https://b0063586.bongoponji.pages.dev), which the Cloudflare Pages GitHub check reported successful. Direct requests after completion returned an empty sitemap (0 URLs) and robots.txt with `User-agent: *` and `Disallow: /`. The fresh deployment therefore still lacks an effective canonical origin. The GitHub check links to the authenticated Cloudflare log and does not expose its lines. The new deployment's exact SITE_URL log line and the cause of variable delivery remain unconfirmed. No local checks were repeated and no configuration was changed.

### Production re-save and retry, 27 November 2026 at about 23:23 IST

The owner re-saved the Production Text variable. The dashboard required a value change to enable Save, so the owner temporarily saved a trailing slash and then restored exactly `https://bongoponji.com`. Preview was untouched. Both retry clicks created deployments. The latest [Production attempt 8b8b2405](https://8b8b2405.bongoponji.pages.dev), built from `9a1038e`, succeeded in 30 seconds according to the owner. The owner reported these exact build log lines:

```text
Build environment variables: (none found)
[bongoponji] SITE_URL: unset (noindexed review build)
```

Direct requests to that deployment confirmed 0 sitemap URLs and robots.txt containing `User-agent: *` and `Disallow: /`. The fresh Git build and the retry after a re-save both reproduced the failure. The underlying configuration precedence is still a hypothesis.

Proposed next step, pending owner approval: confirm the dashboard holds the same Pages build command, output directory and compatibility date, then temporarily remove only the root Pages `wrangler.toml` so the dashboard controls Pages configuration for one fresh Git build. Leave `wrangler.workers.toml` and Astro's SITE_URL handling in place. Check the production build log and direct sitemap/robots responses, and verify a Preview build still blocks crawling. If the test fails or deviates from the expected settings, revert the one-file change. No build behavior was changed in this documentation update. [Cloudflare Pages configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/)

### Dashboard-managed Pages test

The owner confirmed the Production command `npm run build`, output `dist/client`, blank root directory and runtime compatibility date `2026-11-27`. With approval, commit `e4acf22` removed only the root Pages `wrangler.toml` and triggered one fresh Git build. Cloudflare reported success for [deployment 91be1933-315b-4bd7-bab6-748fc6c098b2](https://91be1933.bongoponji.pages.dev). Its sitemap served exactly 115 URLs, all under `https://bongoponji.com`. Its robots.txt served:

```text
User-agent: *
Allow: /
Sitemap: https://bongoponji.com/sitemap.xml
```

The artifacts confirm the production origin reached Astro after the one-file change, which was retained. The authenticated Cloudflare build log is unavailable from this session, so the exact origin line was not read directly. With the trial checkout, an unset SITE_URL and the Preview branch environment, a local Preview build logged `[bongoponji] SITE_URL: unset (noindexed review build)`, served zero sitemap entries and emitted `Disallow: /`. Its 138-page static audit and Worker smoke test passed. No new remote Preview deployment was triggered.

## v6 analytics and policy pages

The owner reported the apex and www launch and successful sitemap submission on 28 November 2026 IST. Added direct GA4 tag G-WYKF4P7K3L to the shared layout for the configured apex build. Preview and the separate third-party iframe embed remain untracked. Added Bengali Privacy, Contact and Terms with footer links, exposed all three in the production sitemap, and redirected the legacy Privacy Policy path. No advertising code or consent banner was added.

The privacy policy describes aggregate reporting rather than promising anonymous collection. Google can use cookies and browser identifiers, and email correspondence includes the sender's address and message. The policy limits its storage statement to on-site tool inputs, identifies advertising cookie choices, and states that AdSense is currently inactive. GA4 account-level retention and advertising settings were not audited.

Passed 26 unit tests, Astro diagnostics, both static audits and Worker smoke tests. The configured build emitted 118 distinct apex sitemap URLs and the production robots directives. The built calendar emitted the direct tag and the policy pages had apex canonicals. The review build emitted an empty sitemap and `Disallow: /`, with no indexing or analytics tag on the checked pages.

Cloudflare deployed `c151959` as `4cbb81fb-d9cf-4f99-9c8e-6c702fa4592b`. Direct apex checks confirmed 118 unique sitemap URLs, the expected robots directives, HTTP 200 with Bengali content and apex canonicals on all three policy pages, and their footer links. The homepage, 2027 calendar and all three policy pages contained the tag exactly once. The old privacy URL redirects with HTTP 301. Chromium confirmed Cloudflare's email obfuscation decodes to the expected mailto link. [Implementation CI passed](https://github.com/Boosad96/bongoponji/actions/runs/46055091672). GA4 reporting or ingestion was not inspected.

## v6.1 apex redirect test

Commit `472b7de` added the two requested host rules while preserving the legacy privacy rule. Cloudflare Pages deployment `5355ca39-1dde-4ea0-9838-fef620d20e04` succeeded. Direct checks after deployment found that both alias homepages and the www April calendar URL with `?x=1` still returned 200. The apex returned 200, the legacy privacy path still returned 301 to `/privacy/`, and the live sitemap still held 118 distinct apex URLs. All 26 unit tests, Astro diagnostics and [CI](https://github.com/Boosad96/bongoponji/actions/runs/46129081875) passed.

Launch checklist step 4 remains open. Cloudflare Pages documents domain-level sources as unsupported in `_redirects`. The requested three lines were preserved. Completing host redirects would require an approved alternative such as the Cloudflare redirect rules already described in the launch checklist. [Cloudflare Pages redirect support](https://developers.cloudflare.com/pages/configuration/redirects/#advanced-redirects)

## Scheduled verifier build origin

The 1 December 2026 scheduled run [46744591152](https://github.com/Boosad96/bongoponji/actions/runs/46744591152) on `782d5e3` failed `node scripts/test-worker.mjs` at `clean today page should be indexable`. That single build had no `SITE_URL`, so `Astro.site` was unset and the clean today page rendered `noindex,follow`. The preview audit still requires that no-origin build: an empty sitemap and `Disallow: /`. The workflow now keeps `npm run build` and `node scripts/check-static.mjs --preview` unchanged, then runs a second `npm run build` with `SITE_URL=https://bongoponji.com` immediately before `node scripts/test-worker.mjs`. Playwright starts its own dev server and does not read `dist`. Calendar data, dates, tests, and the later workflow steps are unchanged. The 9 December 2026, 31 January 2027, and 5 August 2027 conflict holds remain. A local pass of the 2026 candidate check published nothing. All 33 unit tests, Astro diagnostics, the no-origin build, the preview audit (0 sitemap entries and 142 pages), the production-origin build, the packaged worker test, and 11 Playwright tests passed. `src/data/daily.v1.json` was unchanged, so the commit step would record no new records.

## Transitive ws override

`npm audit --omit=dev --audit-level=high` failed on `main` with 5 high findings, all [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) (`ws` before 8.23.0). The installed copies were `ws@8.22.0` from `@cloudflare/vite-plugin@1.70.2` and `ws@8.21.0` from `miniflare@5.20261123.1-beta`, which `wrangler@4.168.0` depends on. The report also listed `@cloudflare/vite-plugin`, `miniflare`, `wrangler`, and `@astrojs/cloudflare@14.4.9` because they depend on those copies. `npm audit fix --force` would install `@astrojs/cloudflare@12.6.13`. No current parent release depends on patched `ws`: `@cloudflare/vite-plugin@1.70.2` still declares `ws@8.22.0`, and `wrangler@4.170.0` with `miniflare@5.20261129.0-beta` still declares `ws@8.21.0`.

The root `overrides` entry pins every transitive `ws` to 8.23.1, the current patch on the line fixed in 8.23.0. Direct dependency ranges stay at their previous pins. The nested `miniflare` copy dedupes to the overridden 8.23.1. After `npm ci` on Node 24.22.3, the same audit command printed `found 0 vulnerabilities` and exited 0.

Local checks used `SITE_URL=https://bongoponji.example`. `npm ci`, `npm run check` (0 errors), `npm test` (33 passed), `npm run build`, `node scripts/check-static.mjs` (125 sitemap entries and 142 static HTML pages), `node scripts/test-worker.mjs`, the production audit above, and `npm run test:e2e` (11 passed) all succeeded. GitHub Actions validate runs [46824637570](https://github.com/Boosad96/bongoponji/actions/runs/46824637570) and [46824660792](https://github.com/Boosad96/bongoponji/actions/runs/46824660792) passed on `8315c95`. Calendar data, dates, content, and SEO files were left as they were.

## Static HTML for the verified panchang

Month grids now include each gated Kolkata record as visible text: the Bangladesh civil date, tithi, nakshatra, yoga and karana. Astro writes that text into the page at build time. The 88 records appear on `/calendar/`, on the 2026 and 2027 year pages, and on the month pages that contain them. September 2026 has no gated Kolkata record, so that page still has none of those words. Withheld dates, including 9 December 2026, 31 January 2027 and 5 August 2027, stay blank. `/panjika/today/` and `/panjika/tomorrow/` remain request-rendered, so the civil day can change. Their tithi and nakshatra come from the worker response, not from client script.

Added `public/llms.txt` and `public/llms-full.txt`. The full file lists the same paths as the sitemap. The curated file points at `/tools/bengali-birthday/`, `/festivals/shivaratri/2027/` and `/festivals/pohela-boishakh/2027/`. Homepage Organization markup now carries the requested names, founder, topics and profile links. There is no `logo.png`, so the logo property is omitted. The existing 1200×630 `/og-default.png` remains the shared `og:image` and `twitter:image`. The sitemap already emitted `<lastmod>` for every URL; the production build still has 125 of each. `public/_headers` sets `Strict-Transport-Security` on all paths. The homepage, date converter and three verified festival pages each gained one Bengali answer paragraph.

With `SITE_URL=https://bongoponji.com`, 37 Vitest tests, Astro diagnostics, the production build, the static audit (125 sitemap URLs and 142 HTML pages), the packaged worker test and 11 Playwright tests passed.

## Festival Event markup removed (8 December 2026)

Search Console reported non-critical Events structured data issues (missing `performer`, `offers` and `organizer`) on the verified festival pages. The shared layout added a schema.org `Event` JSON-LD block whenever a page passed a verified festival record, so `/festivals/saraswati-puja/2027/`, `/festivals/shivaratri/2027/` and `/festivals/pohela-boishakh/2027/` each emitted one. Google's Event rich result is for attendable events with a venue, organizer and tickets, and a calendar date has none of those. Filling the fields would have meant publishing unverified data.

The `Event` block and the unused `event` layout prop are removed. The three festival pages keep their existing `BreadcrumbList` and `WebPage` markup, and the `WebPage` block still carries the verified date in `temporalCoverage`, the source in `citation`, and `spatialCoverage`. No performer, offer or organizer was added. Visible page content, verified dates, robots directives, canonical URLs and the sitemap are unchanged: a production build with `SITE_URL=https://bongoponji.com` differs from `main` only in those three HTML files, each of which lost exactly the `Event` script block. The sitemap and all other static files are byte-identical; in the packaged worker bundle, the shared layout chunk lost the same `Event` code and the other chunks differ only in the chunk file names they import.

`scripts/check-static.mjs` now fails if any built HTML page contains a JSON-LD block typed as `Event` or an Event subtype, including nested blocks. With `SITE_URL=https://bongoponji.com`, `npm run check` (0 errors), `npm test` (37 passed), `npm run build`, `node scripts/check-static.mjs` (125 sitemap entries and 142 static HTML pages) and `node scripts/test-worker.mjs` passed. All 149 built JSON-LD blocks parse as valid JSON, and none is typed `Event`. Search Console will clear the issue only after Google recrawls the pages; the owner can click "Validate fix" in the Events report.

## Resume here

1. Continue April 21 onward and the eleven 1434 boundaries when their published references become available. Use the unchanged exact-minute horizon and one-minute end-time gates. Keep the three sunrise-tithi conflicts held.
2. Continue ritual and festival coverage when date-specific approvals and independent evidence of the applicable observance rules are available. For more sankranti checks, use the edition-specific variable ayanamsa and apparent geocentric probe with independent dated PAC comparisons. The five checked ingresses have no associated ritual windows.
3. See LAUNCH_CHECKLIST.md for the owner-only launch steps. Keep SITE_URL unset in the review environment.

## Bongoponji 2.0 Phase A · 14 December 2026

Recorded the [local baseline](docs/v2/BASELINE_AUDIT.md), [URL map](docs/v2/ROUTE_INVENTORY.csv), SEO protection plan, search evidence guide, competitor access record, screenshots and mobile lab measurements. Retained the Phase 0 live baseline. The fresh public checks were blocked by proxy policy and no authorized search reports were available. Local tests passed (37 unit, 11 browser, Astro, two build modes, static audits and Worker). The [checkpoint](docs/v2/STATUS.md) separates the open accessibility and data-access findings from these checks. No application, data or deployment changes. Phase B awaits a separate instruction.

## Bongoponji 2.0 Phase B · 14 December 2026

Implemented §3 in the shared Astro components, page templates, stylesheet and public brand assets. The [component inventory and comparison](docs/v2/DESIGN_SYSTEM.md) covers the daily hero, mobile and keyboard navigation, calendar dialog and readable HTML list, tool results, festival actions and accessibility fixes. Updated static and logo assertions and added eight browser tests. Both builds, both static audits, the Worker, 37 unit tests, Astro checks and 19 browser tests passed. All 187 baseline responses retained URL and canonical behavior. [Status and next task](docs/v2/STATUS.md). No release or gate changes.

## Bongoponji 2.0 Phase C · 14 December 2026

Completed §4 C1–C3 for the supported scope. Updated the runtime readers, evidence and coverage model, scheduled verifier, build checks, Bengali trust surfaces and regression tests. [Evidence report](docs/v2/CALENDAR_EVIDENCE.md) and [monthly coverage](docs/v2/COVERAGE.csv) record 88 unchanged Kolkata days, 88 element sets, three festival dates and no new approvals. Source expansion remains blocked. All 43 unit tests, 21 browser tests, Astro checks and both build modes with static and Worker audits passed. See [status](docs/v2/STATUS.md) for the next task. No deployment or merge.

## Bongoponji 2.0 Phase D · D1–D3 only · 14 December 2026

Extended the existing route finder with Bengali normalization and curated aliases. Added approved static social previews, local PNG sharing, A4 month and year downloads, print layouts and monthly wallpapers. Optional overlays show a labeled subset of verified festivals. No calendar evidence or publication rules changed.

[Phase D status](docs/v2/STATUS.md) records the implementation files and verification. All 46 unit and 29 browser tests, Astro checks, both origin builds and packaged Worker audits passed. All 187 baseline probes retained their URL behavior. Stop at D3 and verify the remote head before the next authorized scope.

## Bongoponji 2.0 Phase D · D4 and D5 only · 14 December 2026

Updated the converter, birthday and age tools with method controls, validation, local PNGs, optional preferences and reminders, anniversaries and a user-selected wedding countdown. The three calculator pages exclude analytics. Conversion and birthday formulas are unchanged. Added verified discovery at `/festivals/#discovery` with Kolkata day, week and month filters, tithi, nakshatra, observances and a countdown to the next matching approved festival.

See [status](docs/v2/STATUS.md) for the file map, privacy limits and checks. All 51 unit and 34 browser tests passed, alongside Astro checks, both builds, static and Worker audits, and 24 packaged accessibility scans. All 187 route probes retained their previous URL behavior. Verify the PR head before the next authorized scope. No merge or deployment.

## Bongoponji 2.0 Phase E · 14 December 2026

Completed the local E1–E3 implementation. Shared index eligibility, metadata, sitemap revisions and discovery files now have regression tests. Calendar and daily answers disclose the relevant method and period. The updated keyword map records evidence status and keeps unapproved intents blocked. No changes to public paths, canonicals, indexing, analytics or calendar evidence.

All 56 unit and 34 Chromium tests, Astro checks, both builds and both Worker audits passed. The [Phase E report](docs/v2/SEO_AEO_GEO_REPORT.md) covers all 187 baseline probes, 318 internal targets, the remaining proxy and review limitations and owner checks. Verify the remote checkpoint before proceeding under separate authorization.

## Bongoponji 2.0 D6–D8 · 14 December 2026

Audited the existing widgets, verified feeds, app assets and browser storage. Completed the widget guide, embed privacy, feed coverage labels, installable manifest, offline fallback, daily expiry, saved calendar, bookmarks and local reset. The existing evidence gates and conversion rules remain unchanged.

The [checkpoint](docs/v2/STATUS.md) records the changed components, 57 unit and 41 Chromium tests, Astro diagnostics, both local builds, route checks and service worker upgrade test. Physical device installation remains unverified. Check PR #7 before continuing with separately authorized work. No Phase F work, merge or deployment.

## Bongoponji 2.0 Phase F · 14 December 2026

Kept the GA4 property and added runtime host, frame and privacy checks. Implemented fixed-name utility events, optional confirmed file saves, local CSV reporting and a [7/28/90-day measurement plan](docs/v2/MEASUREMENT.md). Updated Bengali privacy and terms and added disabled placement components. The [owner checklist](docs/v2/MONETIZATION.md) records consent, AdSense, affiliate and payment gates.

Passed 59 unit and 41 browser tests, Astro diagnostics, both builds, Worker and route checks, mocked measurement and offline checks. See [the checkpoint](docs/v2/STATUS.md). No live property results or advertising activation. Verify the PR head before further authorized work. No merge or deployment.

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
