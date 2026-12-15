# Bongoponji 2.0 · Phase A baseline

**Snapshot** · 14 December 2026 UTC · `bongoponji-v2` at [38e07a6](https://github.com/Boosad96/bongoponji/commit/38e07a6a5668bd140e3ad8340b7f448e665c2d46) · [PR #7](https://github.com/Boosad96/bongoponji/pull/7)

The packaged site preserves all 125 eligible URLs. The largest observed usability problem is the calendar grid. At 320 px the January table is 2,417 px tall, even though the document fits horizontally. Keep the verified text in the HTML while designing a more compact view in Phase B.

## A1 · Evidence and scope

**Live baseline carried forward from [HANDOFF](../../HANDOFF.md).** All 125 live sitemap URLs returned 200 with apex canonicals. The www redirect preserved path and query. The production Pages alias served duplicate content. The earlier run did not supply per-path captures or a timestamp. Treat the alias as unresolved.

**Fresh live checks — NOT RUN.** At 07:31:35 and 07:31:50 UTC the environment proxy rejected HTTPS CONNECT with 403 for the apex homepage and the nested path `/calendar/2027/april/?x=1` on www and the production Pages alias. No origin responded. Current redirect hops, deployed robots, sitemap, metadata and preview isolation remain unconfirmed. No separate branch preview URL was supplied. No Cloudflare, DNS or account changes were made.

**Local evidence.** Node 24.22.3, Astro 7.4.13, Cloudflare adapter 14.4.9, TypeScript 5.9.3, Tailwind 4.3.5, Astronomy Engine 2.1.19, Vitest 5.1.2 and Playwright 1.58.2. Used the existing lockfile installation. See [status and commands](STATUS.md), [inventory](ROUTE_INVENTORY.csv) and [protection plan](SEO_PROTECTION_PLAN.md).

### How to read the inventory

At 07:36 UTC, requested the same 187 paths on two independent local Wrangler Pages instances. One served an apex-configured package, one an unset-origin package. GET requests used manual redirect handling and parsed raw HTML before JavaScript.

- 142 static directory pages plus the 404 file, 21 Worker paths including all 15 city slugs, seven public feed, crawler and download resources, and 16 probes. The probes sample parameter families, redirects and errors. Hashed assets, icons and permutations of arbitrary query strings are outside the route inventory.
- `path` → `new_path` is the preservation map. Only existing redirects have different destinations. `local_http` and `preview_http` are measured locally. `live_http_prior` applies the supplied aggregate result to the 125 current sitemap members by assumption. It does not prove the historical path set was identical. Blank fields mean absent or unobserved.
- `index_eligible` requires a local HTML 200, no noindex and an exact self-canonical on the production apex. This is a policy check. Actual Google indexing is unknown. All 125 eligible paths match the sitemap and have a title, H1, server-rendered main content, inbound link, matching OG URL, OG image and self-references for bn and x-default. No separate regional alternatives were found.
- `main_chars` counts non-whitespace UTF-16 units after removing scripts and styles. `internal_link_count` counts internal anchor occurrences including repeated navigation. `unique_inbound` counts distinct non-probe source pages linking to the exact path and query, including self-links. `source_state` describes coverage at the route level. Individual fields still need their own evidence. `decoded_bytes` is response body size after decoding.
- Both builds gave 181 HTTP 200 responses, four redirects and two 404s. Every successful preview HTML response (174) was noindex with no canonical or GA4 loader. Preview robots disallowed all and its sitemap was empty. The apex build allowed crawling and referenced the apex sitemap. The local emulator used fallback Request.cf data, so edge configuration cannot be inferred.

### Repository map and contracts

| Area | Current behavior and evidence |
| --- | --- |
| Static routing | `src/lib/routes.ts` and `src/pages/[...slug].astro` build 122 eligible directory pages and 20 excluded ones. The latter comprise 14 festival pages including Durga Puja 2026, four muhurat pages, corrections and the Bangladesh 2027 alternative. `sitemap.xml.ts` adds home and both clean panjika paths. `robots.txt.ts` switches on the configured origin. |
| Dynamic routing | `scripts/package-pages.mjs` copies the Worker into `dist/client` and restricts invocations via `_routes.json`. Home, today, panjika, panchang and widgets render per request. Daily responses are private/no-store. Widgets use no-store. Static responses revalidate. `public/_headers` sets HSTS and immutable hashed assets. `src/middleware.ts` adds nosniff, referrer and permissions policies and same-origin framing except the embed. Check HSTS on real Worker responses separately. |
| Search and analytics | `Layout.astro` controls metadata and JSON-LD. Among eligible pages 118 have BreadcrumbList alone, three add WebPage for verified festivals, and one each adds ItemList, FAQPage or WebApplication. Home uses WebSite and Organization. No Event markup. `GoogleAnalytics.astro` tests the configured apex origin. Each eligible page had one loader. Embeds and unset-origin previews had none. This says nothing about ingestion or which host served a copied production package. |
| Calendar | `Daily.astro`, `lib/site.ts` and `dates.ts` default to Kolkata, use Asia/Kolkata for ten Indian cities and Asia/Dhaka for five Bangladesh cities. `lib/bengali.ts` implements revised Bangladesh civil dates from 2019-10-16 through 2099-12-31. West Bengal solar publication remains gated. `Birthday.astro` uses Dhaka for civil age calculations. |
| Publication | `publication.ts` and `daily.ts` require one matching verified record, method, engine, valid dates, HTTPS evidence and redistribution clearance. `daily.v1.json` holds 88 distinct Kolkata dates from 2026-11-27 through 2027-04-20 (45 v1, 43 v2). `verified-elements.ts` combines its initial records with `verified-elements.json`. `verified-day.ts` supplies calendar cells. `verified-festivals.ts` filters by verified day. Three dates reach festival pages, Atom and ICS. `wb-holidays-2026.ts` is a separate civil source. Keep the three conflict holds and exact tolerances. |
| Templates and tests | `Daily`, `Month`, `CalendarNotes`, `Converter`, `Birthday`, `FestivalActions` and `WidgetGuide` share `site.css` and layout conventions. Eight Vitest files, the static audit, packaged Worker test and 11 browser cases cover different layers. The scheduled verifier has write access on main. It was not dispatched. |

### Historical notes that need context

The pre-launch sections of README, SEO_REPORT, LAUNCH_CHECKLIST and KNOWN_LIMITATIONS still describe pending domain/indexing work. PROGRESS v6 records launch, sitemap submission and GA4. Its v6.1 redirect result predates the supplied www success. Keep the latter as the working baseline. Early VALIDATION_REPORT counts, browser startup failures and the SEO report's unmeasured lab status predate later checks. KNOWN_LIMITATIONS lists ICS as future work, but the verified subset is already packaged. Preserve those records as history. No authorized Standora/Stainora reference was identified in the workspace or the owner repository list available to this session.

## A2 · Responsive and accessibility findings

[Viewport matrix](VIEWPORTS.csv) · [Screenshots](screenshots/) · [Performance](PERFORMANCE.md)

Chromium 156.0.8078.79 via Playwright, Asia/Kolkata, bn-IN, scale 1, light and dark system preferences, reduced motion, external requests blocked. Eight routes × six widths × two themes produced 96 first-viewport JPEGs. Heights were 844 at 320/360/390 and 1000 at 768/1024/1440. Twelve extra grid captures scroll to January on year and month pages at 320, 390 and 1440. Daily uses the verified January 1 example and held uses January 31. The screenshots show application defaults only.

1. **Grid readability.** [January at 320](screenshots/month-grid-light-320.jpg) wraps five lines of details into very narrow fragments. The detail column measured 32 px at 320 and 42 px at 390. Text measures 10.88 px on month pages and 9.92 px in annual grids. Even at [1440 on the year page](screenshots/year-grid-dark-1440.jpg), January is 1,640 px tall. Give dates a compact summary and an accessible route to full details. Preserve crawlable verified text and festival links.
2. **First viewport.** At [320](screenshots/home-light-320.jpg) navigation wraps, the introduction consumes most of the hero and the daily values fall below the fold. The [converter](screenshots/converter-light-320.jpg) repeats the range before the form. On [desktop](screenshots/daily-dark-1440.jpg) the daily panel leaves substantial unused horizontal space. Bring the primary answer or action forward and retain region and coverage labels.
3. **Trust.** The [held day](screenshots/held-dark-390.jpg) omits timings and gives a generic verification notice. Readers cannot tell a conflict from a missing reference. The [verified day](screenshots/daily-dark-390.jpg) still has an independent West Bengal solar-date warning. Make field-level scope clear without suggesting the entire day is unverified.
4. **Links and contrast.** axe-core 4.14.1 (WCAG 2.0/2.1 A and AA tags) ran at 390 and 1440 in both themes. Twelve of 32 scans reported serious `link-in-text-block` issues, two nodes each on year and month and one on converter, across all four combinations. Example link-to-surrounding-text ratios were 2.07:1 light and 1.55:1 dark. Add a persistent underline or equivalent non-color cue. Other scans returned no violations within this scope. No full conformance claim.
5. **Input and focus.** At 390, 40 of 48 visible home links/controls and 48 of 50 year links/controls measured below 44 CSS px on at least one axis. This includes inline links and is a design heuristic. The home navigation link measured 36 × 34. At 1440 on all 16 theme/page combinations, Tab exposed the skip link with a 2 px outline, Enter moved to #main and Tab reached a focus-visible control. Full keyboard traversal and assistive technology testing remain open.
6. **Rendering.** No document overflow across 96 readings. Hidden overflow on calendar month-name spans was intentional screen-reader text in the sampled grid. Both local Bengali and Latin font faces loaded, including the converter's optional-display family. Bengali text rendered in the reviewed mobile and desktop samples. No active animations at the reduced-motion samples. Recheck cold font loading and increased text size during redesign.

## A3 · Search evidence

[Export instructions](GSC_EXPORT_GUIDE.md) · [Empty evidence template](SEARCH_EVIDENCE.csv) · [Competitor audit](COMPETITOR_AUDIT.md)

No authorized property report, export or analytics connector was available. The production tag and previous launch notes cannot establish query demand, ranking, traffic or revenue. Priorities in the protection plan are hypotheses pending owner evidence.
