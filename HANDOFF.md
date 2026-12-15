# Bongoponji 2.0 handoff

**Phase H · HOLD.** Start with the [release report](docs/v2/FINAL_RELEASE_REPORT.md) and [owner checklist](LAUNCH_CHECKLIST.md). Earlier phase-specific next steps are historical.

## Phase 0 · 2026-12-14

Created `bongoponji-v2` from the verified tip of `Boosad96/bongoponji` on
`main` at `f5631ff386ce075c471a49c3d6d17dd69e80d442`. The working tree
was clean. This checkpoint changes only `HANDOFF.md`. No application tests,
builds, live audit or deployment were performed in Phase 0.

**Known baseline from the previous run** (supplied by the owner, not rechecked here)

- All 125 live sitemap URLs returned HTTP 200 with canonicals on `https://bongoponji.com`.
- The `www` redirect to the apex preserved the path and query string.
- The production alias `bongoponji.pages.dev` still served duplicate content.

Older launch notes describe earlier states. Use this baseline for Phase A and
record any differences with dated evidence. Keep the duplicate alias open for
review without changing Cloudflare settings.

## Execution plan

The phased plan v2 overrides Master Prompt §10. Work alone, one phase per
session, on `bongoponji-v2` only. Update this file, commit and push after
each phase. Report the SHA and PR link, then stop. If a push or PR fails,
stop immediately and report the exact error. Verify the remote checkpoint on
GitHub before the next phase. Never push to `main`, merge or deploy.

| Phase | Scope |
| --- | --- |
| 0 | Record the starting point and rules, push the checkpoint and open a PR against `main`. |
| A · §2 | Protect URLs and SEO, document the baseline, design, performance and search evidence. |
| B · §3 | Build the Bengali-first design system and improve the core page templates. |
| C · §4 | Review calendar evidence, regional methods, coverage and publication gates. |
| D · §5 | Improve Utility Studio, search, downloads, sharing and other growth features. |
| E · §6 | Verify technical SEO, AEO, GEO, structured data and content eligibility. |
| F · §7 | Review analytics, privacy, measurement and monetisation readiness. |
| G · §8 | Test functionality, accessibility, security and performance. Record release gate results. |
| H · §9 | Deliver the final evidence, unresolved work and owner-only release and rollback steps. |

## Phase A · 2026-12-14

Verified [PR #7](https://github.com/Boosad96/bongoponji/pull/7) was open at
`38e07a6a5668bd140e3ad8340b7f448e665c2d46` before auditing. See
[status](docs/v2/STATUS.md), [baseline](docs/v2/BASELINE_AUDIT.md) and
[URL preservation map](docs/v2/ROUTE_INVENTORY.csv). This checkpoint adds
audit evidence and updates documentation only.

Both local builds passed their static checks. All 125 sitemap paths returned
200 locally with matching apex canonicals. The local preview had an empty
sitemap and no indexable HTML in the sample. All 37 unit and 11 browser
tests passed, as did Astro checks and the packaged Worker test. Keep the
108 screenshots and both Lighthouse sets for comparison. Prioritize the
dense calendar grid, small controls and links distinguished only by color.

Fresh public and competitor checks were blocked by proxy CONNECT 403.
The prior live baseline above still applies. The Pages duplicate remains
unresolved. No authorized GSC/GA4 exports were available. Follow the
[export guide](docs/v2/GSC_EXPORT_GUIDE.md) privately if supplied later.

## Phase B · 2026-12-14

Started from the verified Phase A head `2f53b8ada5955c52ff0be667db36db7ac97225f3`
on [PR #7](https://github.com/Boosad96/bongoponji/pull/7). Completed §3 B1–B3.
See the [design system and comparison](docs/v2/DESIGN_SYSTEM.md) and
[verification record](docs/v2/STATUS.md).

The 320px January grid fell from 2,417px to 397px. Day details remain in
server-rendered lists. The mobile checks found no undersized targets or
document overflow in 96 samples. All 32 comparable axe scans were clear.
All 37 unit and 19 browser tests passed, along with Astro checks, both builds,
static audits and the packaged Worker test. All 187 inventory rows retained
their URL, status, redirects and canonical behavior. No data or publication
gate changes. No merge, deployment or live account changes.

The 2026–2030 month controls retain older direct query support through 2099.
Homepage markers use city time, civil tables use Dhaka and West Bengal
festival countdowns use Kolkata. Physical-device and screen-reader checks
remain open alongside Phase A's public access and analytics limitations.

## Phase C · 2026-12-14

Started from the verified Phase B checkpoint
`c2f1274ea774e3c185daa206446adba366735ac5` on
[PR #7](https://github.com/Boosad96/bongoponji/pull/7). Completed §4 C1–C3
within the existing evidence. See the [evidence record](docs/v2/CALENDAR_EVIDENCE.md),
[monthly field matrix](docs/v2/COVERAGE.csv) and [status](docs/v2/STATUS.md).

**Expansion BLOCKED.** The proxy denied the PAC/IMD, Math, RKM and search
requests with CONNECT 403, including on retry. No current 1949 Saka edition,
complete 1434 boundaries or new reuse permission could be established.
Keep the manifest empty until independent date-specific review and rights
are documented. Preserve the 9 December 2026, 31 January 2027 and 5 August
2027 holds. Do not extrapolate from one observance or engine agreement.

All 88 Kolkata daily approvals reproduced under their own methods. The
original 88 sets of elements and three festival dates are unchanged.
No additions, corrections or ritual windows. The five-year check found
1,735 pending and three held days. The Bangladesh civil range remains
2019-10-16 through 2099-12-31. Local checks include both origin modes,
the packaged Worker, Astro, unit and browser suites. No workflow dispatch,
merge or deployment.

## Phase D · D1–D3 only · 2026-12-14

Started from verified Phase C head `c2495b090a6604d9801956224ac50056f6ac3051`
on [PR #7](https://github.com/Boosad96/bongoponji/pull/7). Extended the
existing finder, daily and festival actions and calendar controls. See
[status and verification](docs/v2/STATUS.md) for the file map and checks.

The finder covers the 125 indexable routes. Page-local PNG, A4 PDF,
print and mobile wallpaper exports work offline after load. The 88
verified Kolkata days and three approved West Bengal festivals supply
the complete public card set. Public daily query variants use generic
artwork. Civil dates use their own labels. The three conflict holds,
pending records, reuse restrictions and unsupported locations remain
unchanged. No new observations, approval changes or ritual times.

All 46 unit and 29 Chromium tests passed. Astro checks, both builds,
static audits and packaged Worker checks passed. All 187 baseline routes
retained status, redirects, canonicals and indexing behavior. No merge,
deployment or account changes.

## Phase D · D4 and D5 only · 2026-12-14

Started from verified [PR #7](https://github.com/Boosad96/bongoponji/pull/7)
head `d555374ad4b02260e44dbf77f86f6e4ff4f1fec6`. See the
[implementation and verification record](docs/v2/STATUS.md).

- D4 keeps the existing civil conversion and birthday formulas. The converter,
  birthday and age pages exclude analytics and use browser-only calculations,
  copying and PNG generation. No birth date enters a link, reminder or
  analytics request. Only the selected method and the next scheduled date
  for each event type can be saved, by explicit choice. Reminders are visible
  in the two personal calculators. No notifications or sync.
- D5 adds `/festivals/#discovery` with Kolkata sunrise observations and
  separately approved West Bengal festivals. Filters and the Kolkata-local
  countdown use published records only. The 88 days, three festivals,
  all three conflict holds and source reuse restrictions are unchanged.
  No new ritual dates, astronomical calculations or source approvals.

All 51 unit and 34 browser tests passed, along with Astro checks, both
static builds and packaged Worker audits. No merge or deployment.

## Phase E · 2026-12-14

Started from verified [PR #7](https://github.com/Boosad96/bongoponji/pull/7)
head `5cb2f5b46a2aeafd1a1f5613b6330ae4f132cce9`. See the
[Phase E report and owner checklist](docs/v2/SEO_AEO_GEO_REPORT.md),
[internal link report](docs/v2/INTERNAL_LINKS.csv) and [keyword map](KEYWORD_MAP.csv).

E1–E3 share route eligibility and metadata, use content revisions in the
sitemap, improve Bengali answers and navigation, and verify visible schema
and discovery files. The 187 inventory probes matched in both local packages.
The apex package has 125 sitemap entries and review has zero. No new pages,
calendar approvals, indexing changes, tracking changes, merge or deployment.

All 56 unit and 34 browser tests, Astro checks, static and Worker audits
passed. External documentation and live robots and sitemap checks remain
blocked by proxy CONNECT 403. Keep the Pages alias issue open. No Search
Console measurements, external rich-result validation or independent native
Bengali review were available. No ranking assumptions.

## D6–D8 audit and implementation · 2026-12-14

Started at PR #7 head `e7c0b577694e61c46efc9f77c68db76a53ba94dd`.
See [the checkpoint and test commands](docs/v2/STATUS.md).

- D6 was partial. The three embeds and gated calendar feeds existed. Added
  theme selection, responsive copy controls, privacy and accessibility fixes,
  explicit partial coverage, feed types and stable preview entry IDs. Only
  three verified West Bengal all-day dates qualify. No ritual times.
- D7 was missing. Production-origin builds provide a manifest, maskable icon,
  service worker and Bengali offline fallback. Only the icon and Bangladesh
  civil 2027 PDF enter Cache Storage. Relative daily results expire at local
  midnight. Check the device clock if a fresh page reports a mismatch.
- D8 was partial. Kept the theme, personal method and optional reminders.
  Added a saved city and calendar shortcut, dated bookmarks, scoped reset and
  privacy guidance. Default Kolkata and West Bengal and explicit URLs win.
  No account, personal-data collection, background alerts or push service.

Passed 57 unit and 41 browser tests, Astro diagnostics, both local builds,
static and Worker audits, 187 route probes per build and the Chromium PWA
test. Physical installations and other browser engines remain untested.

## Phase F · 2026-12-14

Started at the verified PR #7 head `b18d3d0792fcfafe17651817873a908edcdc9776`.
See the [measurement plan and event definitions](docs/v2/MEASUREMENT.md),
[owner checklist](docs/v2/MONETIZATION.md) and [test results](docs/v2/STATUS.md).

- Retained the existing GA4 ID and property. Added production build, runtime
  apex, top-level frame, duplicate and privacy checks. The widget guide can
  measure successful copy. Embeds and previews have no active tag.
- Calculators still load no third-party tag. Fixed event names can be
  forwarded on the next eligible page in the same tab within 30 minutes.
  No input or local timestamps are forwarded. Confirmed file saves require
  the optional studio picker and a successful close. Browser handoffs count
  separately. Keep these limitations in reporting.
- Added a local CSV summary, export exclusions and 7/28/90-day hypotheses.
  Updated Bengali privacy and terms. Placement flags are off. No ad scripts,
  publisher record, application, affiliate links, payments or account changes.

Passed 59 unit and 41 browser tests, Astro checks, both local packages, static
and Worker audits, 187 route checks per package, mock GA4 and PWA checks.
No property access, live ingestion confirmation or private exports. Policy
sources returned proxy CONNECT 403. Owner review of analytics consent, regional
rules, publisher eligibility and payment setup remains outstanding.

**Next session** — Verify `git status -sb`, `git log -1` and
`gh pr view 7 --json headRefOid,headRefName,state` against this checkpoint.
Stop at Phase F until separately authorized. No merge or deployment.

## Hard rules from Master Prompt §1

1. Before editing, inspect the working tree and history. Read `AGENTS.md`,
   `README.md`, `PROGRESS.md`, `KNOWN_LIMITATIONS.md`, `VALIDATION_REPORT.md`,
   `SEO_REPORT.md`, `LAUNCH_CHECKLIST.md`, package scripts, CI workflows and
   deployment configuration. Resolve discrepancies using current code and live
   evidence. Protect unrelated changes. Never reset or force-push.
2. Keep Astro, TypeScript, Tailwind, Cloudflare Pages/Workers, Astronomy Engine,
   Vitest and Playwright. Confirm versions and compatibility before changes.
   Preserve `package-lock.json` and use `npm ci` for reproducible installs.
3. Make small, coherent feature-branch commits. Preserve existing URLs,
   canonicals, redirects, Search Console verification and production Analytics.
   Keep previews noindexed. Changes to DNS, Cloudflare, Search Console,
   monetisation accounts or secrets require explicit owner authorisation.
4. Use free services only. Prefer static output, existing Workers, local
   processing and original or open-source assets. Avoid paid APIs, hosting,
   subscriptions, premium licences and unnecessary backends. Verify current
   official quotas and document limits, costs and a free alternative if exceeded.
5. Never invent sources, Panchang or muhurat data, festival dates, ritual times,
   astronomy, search volumes, reviews, metrics, test results or release outcomes.
   Keep VERIFIED, RULE-BASED CIVIL, PENDING, CONFLICT, UNSUPPORTED and independently
   validated calculations distinct. Preserve provenance, method versions and
   approved values. Keep civil rules, astronomy and observances separate.
   Never substitute Bangladesh civil dates for West Bengal solar dates.
   Require independent date-specific evidence and reuse clearance. Never bypass
   publication gates or relax tolerances. Keep exact Kolkata sunrise and sunset
   minutes, identical sunrise tithi and at most one minute of tithi-end difference.
   Hold 2026-12-09, 2027-01-31 and 2027-08-05.
6. Verify rights before reusing text, scans, calendars, branding, imagery or
   datasets. Public access alone confers no reuse rights. Document licences
   and attribution. Never commit keys, OAuth credentials, personal data,
   private Search Console exports or restricted source tables.
7. Proceed independently with safe, reversible work within the active phase.
   Record precise blockers for missing access, credentials, references, licences
   or owner actions. Continue independent tasks subject to the push/PR stop
   rule. Never use fake data to pass a gate or present placeholders as finished.
8. At implementation milestones update `PROGRESS.md` and `docs/v2/STATUS.md`
   with changed files, actual checks, blockers and the next command or task.
   Maintain `KNOWN_LIMITATIONS.md` per `AGENTS.md`. Run `npm test`,
   `npm run check` and `npm run build` for each releasable milestone.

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

## Phase H · Share links and release evidence · 15 December 2026 UTC

Started at the verified PR #7 tip `38cf0262c5b7c0b16ecf1b073a18255701e2cae3`.
The share dialog previously used the browsing origin. Card URLs and copied
widget snippets now use the public apex on local, preview and apex packages.
File shares still omit the URL. The dialog uses ivory or charcoal-maroon.
See `docs/v2/phase-h/` for 12 focused axe checks and eight screenshots.

Local checks passed for 59 unit cases, 125-file diagnostics, 44 browser
cases, two Pages packages, route and asset matrices, mocked measurement,
offline behavior, headers and JS size. Next finish §9 documentation and
review the mobile results. The security and owner holds remain in force.

## Phase H · §9 owner handoff · 15 December 2026 UTC

Implementation `ebe7523a589e5a70252ee88206f601304ec45619` follows Phase G on
`bongoponji-v2`. The report commit adds the [24-run comparison](docs/v2/phase-h/mobile.csv)
and reconciles README, PROGRESS, KNOWN_LIMITATIONS, SEO_REPORT, LAUNCH_CHECKLIST
and docs/v2/STATUS.md. See the release report for test commands, gate outcomes
and rollback. Verify the current PR head with `gh pr view 7 --json headRefOid,headRefName,state`.
The owner must check candidate CI, the hosted preview, security sign-off,
consent, data limitations and the last good deployment before any release.
No live changes made. Stop here without new authorization.
