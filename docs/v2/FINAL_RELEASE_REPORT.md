# Bongoponji 2.0 · Phase H release report

**HOLD · 15 December 2026 UTC · [PR #7](https://github.com/Boosad96/bongoponji/pull/7)**

The candidate passes local functional checks. Independent security clearance, hosted evidence, CI for the release revision and explicit owner approval are missing. Calendar coverage is partial. This report authorizes no release. No merge, deployment, DNS or account change was performed.

| Revision | Git identity |
| --- | --- |
| Original v2 base on `main` | `f5631ff386ce075c471a49c3d6d17dd69e80d442` |
| Phase H start on `bongoponji-v2` | `38cf0262c5b7c0b16ecf1b073a18255701e2cae3` (Phase G, verified against the branch and PR) |
| Final tested implementation, same branch | [`ebe7523a589e5a70252ee88206f601304ec45619`](https://github.com/Boosad96/bongoponji/commit/ebe7523a589e5a70252ee88206f601304ec45619) |
| Final Phase H documentation and evidence commit | The direct child of `ebe7523` introducing this file. Resolve its full immutable SHA with `git log -1 --diff-filter=A --format=%H -- docs/v2/FINAL_RELEASE_REPORT.md`. The commit cannot contain its own hash. |

## Milestones and decision

PASS applies to the evidence stated in each row. BLOCKED means an unmet requirement prevents sign-off. NOT RUN means there is no result. No outstanding local assertion failure was observed. Earlier failed attempts and the corrected Worker environment are recorded in [Phase G](PHASE_G.md).

| Milestone | Status | Boundary |
| --- | --- | --- |
| 0 · branch and history | PASS | Base and PR history recorded in [HANDOFF](../../HANDOFF.md) |
| A · baseline | PASS | [Local inventory and owner-supplied history](BASELINE_AUDIT.md). Fresh live observations NOT RUN |
| B · interface | PASS | [Grid, typography and interaction evidence](DESIGN_SYSTEM.md). Manual device review open |
| C · integrity | PASS | Existing approvals and holds intact. Expansion BLOCKED for lack of sources and rights |
| D1–D8 · tools | PASS | Local search, downloads, sharing, calculators, discovery, embeds, offline fallback and preferences exercised |
| E · search | PASS | Local route and metadata checks. Search Console evidence BLOCKED |
| F · measurement | PASS | Scoped mocked behavior and disabled ads. Actual ingestion and revenue NOT RUN |
| G · release safety | BLOCKED | Technical suites pass locally. Security and owner gates remain open |
| H · release decision | BLOCKED | Report and owner checklist supplied. No security or live release sign-off |
| Owner release and recovery rehearsal | NOT RUN | Owner-only operations |

### G3 gates carried into H

1. **PASS** for local route protection and preview isolation.
2. **PASS** for integrity of the approved data subset.
3. **PASS** for tested templates, links, assets and user workflows.
4. **BLOCKED** for engineering release sign-off pending current CI and security evidence.
5. **PASS** for sampled lab experience, mock analytics and disabled monetization. Field metrics and native device results remain NOT RUN.
6. **BLOCKED** for release authorization. Recovery steps are documented and unexercised.

## What changed

[Implementation comparison](https://github.com/Boosad96/bongoponji/compare/f5631ff...ebe7523) covers 322 files including screenshots and evidence. For the exhaustive path list run `git diff --name-status f5631ff ebe7523`. The [history](STATUS.md) records implementation decisions by phase.

| Area and representative files | Baseline → candidate |
| --- | --- |
| `src/components/Daily.astro`, `Month.astro`, `Navigation.astro`, `src/styles/site.css` | Dense grids → server-rendered tables with keyboard day selection, explicit region, method and hold labels, responsive navigation and themes. January at 320 px went from 2,417 to 397 px in Phase B. Annual cards defer offscreen rendering. The alpona is inline. |
| `src/lib/coverage.ts`, `kolkata-policy.mjs`, `publication.ts`, `verified-*.ts` | Existing records → shared eligibility, conflict and provenance checks. Daily astronomy, civil conversion and observance decisions stay independent. No new approvals. |
| `src/lib/search.ts`, `cards.ts`, `studio.ts`, `pdf.ts`, `personal.ts`, `discovery.ts` | Browser-local Bengali, English and transliteration search, calendar exports, private calculator outputs, date and verified sunrise filters. No hosted search or personal database. A4 PDF contains raster content. HTML remains the accessible source. |
| `src/pages/widgets/`, `src/pages/sw.js.ts`, `src/offline/`, `public/manifest.webmanifest` | Themed embed snippets, verified Atom and ICS, opt-in local bookmarks and reminders, installable apex package. Offline icon and civil PDF plus explicit offline fallback. No cached daily HTML. No account sync or background notification service. |
| `src/lib/routes.ts`, `metadata.ts`, `measurement.ts`, `src/components/Layout.astro` | Central search eligibility, dated artwork, scoped utility events and origin checks. Client-side calculator data stays local. Existing GA4 property only, no active ads. |
| `scripts/`, `tests/`, `.github/workflows/` | Release evidence guard, paired static and Worker checks, browser, route, mock analytics, offline and lab checks. 37 unit / 11 browser cases at baseline → 59 / 44. |
| Phase H | `ShareCard.astro`, `WidgetGuide.astro` and `site.css` plus `tests/browser/{studio,integrations}.spec.ts`, `scripts/test-measurement.mjs`, `scripts/check-share-dialog.mjs`, screenshots and handoff. The reporting commit updates README, PROGRESS, KNOWN_LIMITATIONS, SEO_REPORT, LAUNCH_CHECKLIST, HANDOFF, STATUS and this report with the mobile CSV. |

The stack remains Astro 7.4.13, TypeScript, Tailwind 4, Cloudflare adapter 14.4.9 and Astronomy Engine 2.1.19. Static pages avoid per-request work. The Pages package uses `dist/client` and an advanced-mode Worker for local-day, city and widget responses. Time-sensitive results are no-store and expire on rollover. Hashed assets are immutable. Astronomy and source comparisons run outside the request path.

### Sharing correction

The old dialog derived links from the browsing origin. The shared URL now uses `https://bongoponji.com` plus the path alone. Copy, manual selection and text-only Web Share omit query and fragment, including city and date. The recipient may see a different day or place. A file-capable target receives PNG and text without a URL. Copied iframe snippets also use the apex. Preview navigation stays local.

The localhost browser tests assert exact destinations. An intercepted `review.example` origin served the no-origin package in the measurement test. Both local Pages builds were checked separately. No real external sharing occurred. The modal uses ivory in light mode and charcoal-maroon with gold controls in dark mode. The card stays maroon. The wider site theme is unchanged.

## Data release boundary

[Coverage CSV](COVERAGE.csv) covers 60 months, 840 rows and 1,826 days in 2026–2030. Counts below apply **per field or city**, not additive records. Source review dates remain unchanged. A successful rerun does not renew verification.

| Convention and location | Field | Decision |
| --- | --- | --- |
| West Bengal · Kolkata | Sunrise, sunset, sunrise tithi and tithi end | Each has 88 verified, 1,735 pending and 3 conflict days |
| West Bengal · Kolkata | Sunrise nakshatra, yoga, karana and each end time | Same counts. A held day blocks its dependent fields. Later karanas are outside this coverage |
| West Bengal · all | Daily solar Bengali date | 1,826 pending. Research conversion is withheld |
| West Bengal · each other city | Local Panchang | 1,826 unsupported per city |
| Bangladesh · all | Revised civil date | 1,826 rule-based. Converter window 2019-10-16 to 2099-12-31. Future official editions not individually verified |
| Bangladesh · each city | Local Panchang | 1,826 unsupported per city |
| West Bengal · observances | 2027 festivals | 3 of 16 verified for the date only, 13 pending. No approved ritual windows. Durga 2026 remains educational. Office closures are separate |

- **Evidence.** [Calendar evidence](CALENDAR_EVIDENCE.md), [source register](../../DATA_SOURCES.md), [validation](../../VALIDATION_REPORT.md) and `src/lib/verified-festivals.ts` identify the PAC Kolkata horizon tables and daily folios, PAC entries 76 and 81 (Saraswati Puja 11 February and Maha Shivaratri 6 March 2027) and Vivekananda Math programme (Poila Boishakh 15 April 2027). Bangladesh follows the revised 2019 civil rule documented by the Teachers’ Portal and contemporary reporting. Preserve 45 v1 and 43 v2 daily records. Grahan and local computations are comparison evidence only.
- **Conflicts.** 9 December 2026 has a sunrise-tithi disagreement and a v1 sunset mismatch. 31 January 2027 has unresolved sunrise tithi despite horizon agreement. 5 August 2027 has competing sunrise tithis. Do not promote any of them. PAC versus RKM solar-boundary differences and incomplete printed 1434 evidence also remain unresolved.
- **Rights and deferrals.** Reviewed consecutive PAC evidence runs through 20 April 2027. Obtain applicable later folios, independent comparisons and public repository reuse clearance before adding reviewed rows. The reference manifest remains empty. No permission inferred for scans, tables, programme text, printed almanacs or branding. Do not claim Bishuddha Siddhanta, Gupta Press or full ritual support. Retain [software and font notices](../../NOTICE.md), including the Bengali font OFL. Expansion requires separate review.

## Search and distribution

[Route diff](../../SEO_REPORT.md) · [inventory](ROUTE_INVENTORY.csv) · [search decisions](SEO_AEO_GEO_REPORT.md).

- **Indexable URLs** — 0 added, 125 unchanged, 0 removed, 0 newly redirected. 122 static and three clean Worker URLs. All 187 inventory expectations matched per package, including 181 successful responses, two intended 404s and four unchanged redirects. The 301s cover legacy privacy and slashless today. The 308s cover the 404 file and slashless 2027 year. Supporting resources include 91 approved JPEGs, icons, artwork, manifest and service worker. These are outside the landing-page count.
- **Apex package** — sitemap 125 → 125, wildcard allow, apex sitemap reference, HTTPS self-canonicals and bn/x-default alternates. Daily filters have clean canonicals and noindex. Pending festivals, muhurat, city variants and embeds stay excluded. **Preview** — sitemap 0 → 0, wildcard disallow, noindex HTML without canonicals or active tracking. Copied links do not change this policy.
- **Metadata** — reviewed titles and descriptions, revision-based lastmod, regional OG locale and gated images with alt text. Home WebSite and Organization, BreadcrumbList, cited festival WebPage dates, visible FAQPage, ItemList and WebApplication. Removed the converter price offer. Event markup was already absent at the baseline and stays excluded.
- **External evidence** — earlier owner observations reported 125 successful live URLs, working www and a duplicate production Pages alias. No current hosted confirmation. The prior proxy denied live checks. No authorized Search Console or GA4 exports for 7, 28 or 90 days. Historical Events warnings need fresh inspection. No claim about indexing, ranking, traffic, AI citations or income. Use the [private export guide](GSC_EXPORT_GUIDE.md).

## Visual, accessibility and performance evidence

Compare [Phase A screenshots](screenshots/), [Phase B grids](phase-b/), [Phase G key pages](phase-g/) and [Phase H dialog images](phase-h/). Examples include [light festival](phase-h/preview-light-390.jpg), [dark festival](phase-h/preview-dark-390.jpg) and [desktop daily](phase-h/apex-dark-1440.jpg).

Phase A recorded serious inline-link issues in 12 of 32 scans. The [Phase G matrix](phase-g/axe.jsonl) reported no violations or horizontal overflow in 48 route/theme/width cases. Incomplete contrast and label checks still need human review. Browser regression tests cover the keyboard, date-grid movement, focus restoration, touch and reduced motion. Phase H added [12 open-dialog checks](phase-h/share-axe.jsonl) with axe-core 4.14.1 WCAG A/AA tags through 2.2, two themes, 320/390/1440 px and two local builds. Zero violations, incomplete items or horizontal dialog overflow in that subset. Inspected the 390 px festival captures for Bengali shaping and card contrast. Native sharing, printing, physical devices, other engines and assistive technology remain unverified. No WCAG certification is claimed.

### Mobile medians

[Phase A repeat](LIGHTHOUSE_REPEAT.csv) → [Phase H](phase-h/mobile.csv). Eight identical routes, three sequential navigations per route, medians per column. Lighthouse 13.6.0 with Chromium 156.0.8078.79, simulated mobile defaults (150 ms RTT, 1,638.4 Kbps, 4× CPU slowdown), storage reset and local apex Pages packages. Analytics hosts blocked. Phase H used Playwright to launch the browser. Machine load and launcher can affect differences. Bytes are first-party navigation transfer including overhead, excluding subsequent offline installation. A/BP/SEO are current Accessibility, Best Practices and SEO scores.

| Route | Performance | A / BP / SEO | LCP ms | CLS | TBT ms | Bytes |
| --- | --- | --- | --- | --- | --- | --- |
| home | 100 → 100 | 100 / 100 / 100 | 781 → 866 | 0 → 0.00848 | 64 → 50 | 148606 → 172521 |
| daily | 100 → 100 | 100 / 100 / 100 | 782 → 805 | 0.00022 → 0 | 17 → 2 | 144312 → 167424 |
| year | 92 → 96 | 100 / 100 / 100 | 789 → 852 | 0.00017 → 0 | 351 → 246 | 150548 → 174705 |
| month | 100 → 100 | 100 / 100 / 100 | 787 → 812 | 0.00008 → 0 | 22 → 21 | 147119 → 169266 |
| converter | 100 → 100 | 100 / 100 / 100 | 776 → 784 | 0 → 0 | 1 → 0 | 148147 → 164122 |
| birthday | 100 → 100 | 100 / 100 / 100 | 777 → 792 | 0.05575 → 0 | 0 → 4 | 147774 → 165357 |
| festival | 100 → 100 | 100 / 100 / 100 | 776 → 822 | 0.00004 → 0.02356 | 0 → 0 | 146271 → 162618 |
| held | 100 → 100 | 100 / 100 / 69 | 1932 → 814 | 0.00022 → 0 | 25 → 7 | 143803 → 165493 |

All median Performance scores meet 90. A/BP and eligible SEO meet 95. The held 31 January query retains its intentional noindex and baseline SEO 69. The annual page gained four performance points. Home LCP ranged from 798 to 2,148 ms across three runs. Transfers increased across the sample and the annual grid still has the largest median blocking time. The separate gzip upper bound was 23,597–24,148 bytes against 102,400, including all generated client chunks, service worker and inline scripts. **Field p75 NOT RUN.** LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 remain targets. Lab TBT cannot establish INP.

## Reproducing the Phase H checks

Run from the repository root with Node 24.22.3, npm 11.19.1, the Phase G `npm ci --no-audit --prefer-offline` installation and unchanged lockfile. No new package install in H. The cloud npm cache is under `/tmp/bongo-npm`. Bash commands below group the invocations by purpose. The ignored cloud Playwright config inherits the repository suite, sets its working directory and launches system Chromium. For ordinary CI use `npx playwright install chromium` and `npm run test:e2e`. Keep the two Pages copies in separate terminals. Each wrapper copies the current output at startup. Wait for readiness before replacing `dist`.

```sh
export ASTRO_TELEMETRY_DISABLED=1 CHROMIUM_PATH=/usr/bin/chromium
export npm_config_cache=/tmp/bongo-npm XDG_CONFIG_HOME=/tmp/bongo-config XDG_CACHE_HOME=/tmp/gcache
npm test
npm run check
# Existing local dev server on port 4321, started with
SITE_URL=https://bongoponji.example npm run dev -- --host 127.0.0.1 --port 4321 --strictPort --background
npm run test:e2e -- --config .astro/cloud-playwright.ts --workers=1
npm ls --omit=dev --all
npm ls ws --all

# Terminal 1
unset SITE_URL
npm run build
node scripts/check-static.mjs --preview
node scripts/test-worker.mjs --preview
npm run preview:pages -- --port 8821

# Terminal 2, after preview is ready
export SITE_URL=https://bongoponji.com
npm run build
node scripts/check-static.mjs
node scripts/test-worker.mjs
npm run preview:pages -- --port 8822

# Terminal 3 with CHROMIUM_PATH set, external lab tools installed under /tmp/gtools
python3 scripts/audit-search.py --preview 8821 --apex 8822
node scripts/check-response-policy.mjs 8821
node scripts/check-response-policy.mjs 8822
node scripts/check-js-budget.mjs 8822
node scripts/test-measurement.mjs 8821 8822
node scripts/test-offline.mjs 8822
AXE_PATH=/tmp/gtools/node_modules/axe-core/axe.min.js node scripts/check-share-dialog.mjs
LIGHTHOUSE_PATH=/tmp/gtools/node_modules/lighthouse/core/index.js node scripts/measure-mobile.mjs 8822
```

| Check | Phase H result |
| --- | --- |
| Unit, Astro, browser | PASS · 59 tests in 13 files, zero diagnostics in 125 files, 44 Chromium cases |
| Release guard, builds, static and packaged workerd | PASS · 88 records reproduced per build, 142 static pages each, 0 preview / 125 apex sitemap URLs |
| Inventory and assets | PASS · 187 rows and 320 internal targets per package, 19 preview / 25 apex local asset targets |
| Response policy | PASS · four representative paths per package for framing, referrer, permissions, MIME and relevant caching rules |
| Mock measurement and offline | PASS · scoped events, deduplication, origin exclusions and preview share destination. Manifest, upgrade, cache cleanup, offline routes, civil PDF and recovery passed |
| Share dialog, JS budget, Lighthouse | PASS in the stated local scope above |

### Dependency and security status

The production dependency tree resolved and `ws` remains overridden at 8.23.1 including the deduped copy. [Phase G security review](PHASE_G.md) records two failed `npm audit signatures --omit=dev` attempts due to denied Sigstore timestamp retrieval (CONNECT 403). **Signature evidence BLOCKED.** The candidate's `npm audit --omit=dev --audit-level=high` CI result is **NOT RUN** locally. Historical fixes do not certify the current dependency tree. Independent adversarial security assessment remains **NOT RUN**. The widget has scoped CSP and ordinary pages lack a site-wide CSP. Header assertions, escaping review and offline behavior cover limited contracts. Require independent review and current CI evidence before sign-off.

## Free-tier assumptions and owner release procedure

The design assumes an existing domain, Cloudflare Pages with Workers for dynamic requests, standard public GitHub Actions runners and existing standard analytics reports. No paid API, new database, server-side personal profile or ad integration is required. No current account limits, usage, billing, revenue or headroom were verified. Check [Pages](https://developers.cloudflare.com/pages/platform/limits/), [Workers](https://developers.cloudflare.com/workers/platform/limits/) and [Actions](https://docs.github.com/en/actions/reference/limits) against actual builds, assets, requests, CPU and runner usage. If capacity is insufficient, hold rollout, reduce redundant builds and keep eligible material static. Never cache stale Panchang to meet a quota. Require separate approval before paid changes.

Use the [owner checklist and rollback procedure](../../LAUNCH_CHECKLIST.md) as the release record. None of these steps is signed off here.

1. Record the current known-good Pages deployment ID, Git SHA and configuration privately. Verify the hosted preview, both themes, device accessibility, Bengali content and noindex isolation. Require CI for the reviewed revision, security clearance, data and licence acceptance, privacy/consent review and budget confirmation. Keep ads and payments disabled.
2. Obtain explicit owner approval before merge or deployment. Check auto-deploy behavior first. The owner merges into `main`, confirms the actual merged SHA and verifies the Cloudflare production build with `npm run build`, `dist/client` and production-only `SITE_URL=https://bongoponji.com`.
3. Confirm the live revision, apex HTTPS, www and production Pages alias redirects preserving path and query, preview isolation, robots, sitemap, canonicals and exclusions. Sample the three festivals, an approved and held daily record, Dhaka, tools, copied links and offline recovery. Review GA4 with consent for duplicate or private data and verify Worker health.
4. Confirm Search Console ownership and the existing sitemap. Submit once if missing. Inspect representative URLs and compare declared and selected canonicals. Avoid repeated crawl requests. Collect authorized private evidence at 7/28/90 days. Follow [measurement](MEASUREMENT.md) and [ad restrictions](MONETIZATION.md).
5. On content, indexing, privacy, availability or cache regression, stop rollout. Restore the recorded good Pages deployment or rebuild its exact good Git SHA under owner approval. Restore separate settings from their saved values. The v2 branch base is not automatically the rollback SHA. Verify the restored ID and revision, redirects, prior sitemap and canonical set, held values, fresh and returning clients, service worker update, GA4 scope and errors. Record the outcome. Keep HOLD if restoration is uncertain.

**Final decision — HOLD.** No production readiness claim until the owner resolves the evidence gaps and authorizes release.
