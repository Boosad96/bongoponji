# Known limitations

## Favorites and calendar subscriptions · 17 December 2026 UTC

Kolkata coverage is partial from 27 November 2026 through 20 April 2027. Gaps are intentional. Sunrise tithi alone cannot establish fasting, ritual or muhurat dates. Calendar apps control refresh timing and downloaded files are snapshots.

Google's publisher script loads on every shared layout, including calculators with GA4 excluded and referrers suppressed. Third-party scripts can read page content. Local tests checked the markup and used an inert publisher script for measurement checks. Google rendering and external calendar imports remain unverified. The network proxy blocked the three live comparisons with HTTP 403.

The historical search inventory predates the MCP page and Discover directive. A supplemental local check accounting for those changes and the MCP page’s English alternate verified the subscription links. It also flagged the existing /mcp-server/ page as lacking an inbound link from an indexable page. This branch leaves the inventory and navigation unchanged.

## MCP Phase D · local scope

The [Phase D report](docs/mcp-verification.md) supersedes Phase C status. Muse will perform the live cross-check separately. No hosted assistant routing, portal acceptance or live deployment was tested. OpenAI manifests passed the owner's documented fields locally. Independent confirmation against the current OpenAI portal remains blocked. Registry validation passed against the official versioned schema from GitHub.

Claude directory submission is deferred until a paid plan and separate approval are available. The local production build now indexes /mcp-server/ with 126 sitemap entries. Nothing has been deployed by this checkpoint.

## MCP Phase C · review materials only

- The Registry manifest passed the [official repository draft schema](https://github.com/modelcontextprotocol/registry/blob/58bd856d19abef0dee5322dfafbeff9395b0e229/docs/reference/server-json/draft/server.schema.json). The versioned schema host and OpenAI submission documentation returned HTTP 403 in this workspace. Portal acceptance, supported category values, geographic availability and the permanent Claude slug require confirmation. No provider account was used.
- [Origin checks](docs/mcp-server.md) simulate client headers locally. The hosted providers' actual Origin values and assistant routing are unverified. Only approved origins and absent headers pass. No wildcard CORS or OAuth was added.
- The bilingual page remains noindex pending approval. The sitemap would grow from 125 to 126 with that page alone. The workspace did not expose a usage meter. No live checks, Phase D report or submission took place.

## MCP Phase B · local Pages package only

- The [server](docs/mcp-server.md) has 88 discontinuous Kolkata days and three eligible West Bengal festivals. Six Ekadashi, three Purnima and one Amavasya records describe sunrise observations only. Other cities, general West Bengal solar conversion, ritual timings and withheld dates remain unavailable. Bangladesh civil conversion is rule-based from 2019-10-16 through 2099-12-31.
- Only local Pages and workerd verification has run. Real challenge bindings, Google preview access, third-party client approval and hosted limits are unverified. Wrangler's local emulator skips the existing two absolute-host redirect rules. It does exercise the exact MCP and challenge paths. No production host behavior is inferred.
- Both the Phase A and Phase B production dependency audits report five moderate findings through `css-what`, `css-select`, `svgo`, `astro` and `@astrojs/cloudflare`, with no high or critical findings. No forced framework downgrade was applied.
- A usage meter was unavailable in the workspace. Review the display spellings and data boundaries before moving to Phase C.

## Phase H · 15 December 2026 UTC · HOLD

The [release report](docs/v2/FINAL_RELEASE_REPORT.md) supersedes earlier launch assumptions. Independent security clearance, current CI evidence and owner approval are missing. Package signature verification was blocked during Phase G. A matching dependency tree alone cannot clear the advisory gate. No Phase H deployment, live rollback test, GA4 property report or Search Console inspection was performed.

Card links now use the public apex even on preview builds. They deliberately omit selections, so a recipient can see a different day or city. Preview-only changes are not published by copying a link. Native share targets, paper output, screen readers and physical devices require separate review.

## Coverage and platform limits

- Daily Panchang coverage consists of 88 checked Kolkata records through April 2027. Nine March and ten April dates passed. February 2, 5, 6, 7, 8, 10, 12, 15, 18, 19, 21, 23 and 25 remain withheld. December 4, 9, 15 and 27 remain withheld, as do January 4, 7, 17, 20, 24, 27, 30 and 31. Other dates and cities show unavailable status. Coordinates and independent comparisons outside Kolkata are pending.
- West Bengal conversion remains internal and range-limited. PAC reuse clearance and full printed 1433–1434 boundary coverage are pending. Two 1433 PAC dates disagree with the RKM printed examples, and the Barrackpore institutional schedule corroborates 1 Baishakh 1434 only. Eleven 1434 boundaries await publication or access to an authoritative reference. The Grahan comparison supplies additional astronomical evidence only. PAC-based batches reach 20 April 2027. The remainder of April and all of May lack an applicable PAC horizon and tithi reference. The consecutive validation stops at May until the 1949 Saka edition or equivalent PAC evidence is accessible. Bishuddha Siddhanta and Gupta Press publication claims require complete rules and comparisons.
- Bangladesh mode applies rule-level validation to the revised civil calendar. It covers October 2019 to December 2099. Future individual government calendar editions have yet to be cross-checked.
- Verified sunrise nakshatra, yoga and karana are available on the 88 approved Kolkata dates. Later karanas and other dates are pending. Three festival pages have date-specific approvals. Durga Puja 2026 stays noindexed and has no ritual dates until a verified daily record exists. Festival pages emit no schema.org Event markup, because a calendar date is not an attendable event; the three verified festival pages describe their date with WebPage markup instead. Search Console reported non-critical Events issues (missing performer, offers and organizer) on 8 December 2026, and its current status requires property access. The 2026 calendar lists civil office closures from notification 4188-F(P2) only. The other 2027 festival pages and every muhurat page stay noindexed.
- Broader verified religious event coverage remains pending. Telegram, admin and monetization are pending.
- The correction log is public and still empty. Reports go to hello@bongoponji.com. The site no longer reads PUBLIC_CORRECTION_EMAIL. No private report store is active.
- Playwright and the isolated Wrangler Pages preview work locally. See the release report for local Lighthouse conditions. Production field Core Web Vitals and live rate limits remain unverified.
- The source repository is public on GitHub. Prior owner evidence describes an apex site and duplicate production Pages alias. Current host redirects, property access and actual indexing remain unverified.

The scheduled verifier can regenerate candidates and check the reproducibility of approved dates without external access. Automatic promotion requires a reviewed date-specific comparison manifest with evidence that the comparison inputs can be stored in the public repository. The manifest is empty while PAC redistribution clearance remains open. Festival and muhurat promotion remains outside the daily workflow.

The first five sankranti samples missed by four minutes under Lahiri. All five passed with the PAC monthly variable ayanamsa pilot. The site has no ingress field, and ritual windows remain withheld. The v4 search found candidate timing lists for marriage, Annaprashan, Griha Pravesh and Upanayan, with no verified pairing of a complete Kolkata selection rule and independent time reference for any rite. No ritual timing is released.

The verified calendar file and the 2027 list contain only the three observances that already passed the daily gate. They are not a complete West Bengal government holiday list. No ritual clock time is included.

`/panjika/today/` and `/panjika/tomorrow/` are indexable. The West Bengal solar date on those pages stays unpublished, including 1 December 2026. Query variants stay noindexed. `/corrections/` and `/widgets/` stay noindexed. The 9 December 2026, 31 January 2027, and 5 August 2027 conflict holds are unchanged.

The 2028–2030 calendar routes carry civil dates only. The 1,096 generated Kolkata Panchang candidates for those years are pending individually reviewed reference rows and remain outside the release.

The birthday tools provide Bengali birth and anniversary dates within the validated Bangladesh civil range beginning 16 October 2019. For earlier valid dates, the tools give Gregorian age with a coverage explanation. West Bengal birthday conversion remains gated. Calendar event markers are limited to the three verified West Bengal festivals. Independent holidays and withheld observances are omitted. The v5 live baseline did not reproduce missing Kolkata data, a populated invalid converter input, empty adjacent festival cards, or horizontal overflow at 390 px.

Transitive `ws` is temporarily pinned to 8.23.1 by the root `overrides` entry, independently of the versions declared by `miniflare` and `wrangler`. Those packages, and `@cloudflare/vite-plugin`, still declare `ws` 8.21.0 or 8.22.0. Future dependency maintenance should keep the override, or deliberately retire it once the parent packages ship a release that depends on `ws` >= 8.23.0 and `npm audit --omit=dev --audit-level=high` stays clean without the pin.

Month grids print tithi, nakshatra, yoga and karana only for the 88 gated Kolkata records. A month with none of those records, including September 2026, stays without those words. The Bengali date inside a verified cell is the Bangladesh civil date that grid already used. The West Bengal solar date remains unpublished. `/panjika/today/` and `/panjika/tomorrow/` are still rendered for the request, so a withheld local day does not gain a panchang. `Strict-Transport-Security` is set from `public/_headers`. There is no `public/logo.png`, so the organization record has no logo. The shared image remains `/og-default.png`.

## Bongoponji 2.0 Phase A · 14 December 2026

The [audit](docs/v2/BASELINE_AUDIT.md) supersedes earlier pre-launch assumptions for planning. The owner-supplied baseline reports a working apex and www redirect, with a duplicate production Pages alias. Current public behavior could not be rechecked from this environment. The limited verified ICS already exists. The local audit found extremely narrow, tall calendar cells and inline links that rely on color in both themes. Field Core Web Vitals, fresh competitor observations and authorized search and analytics measurements remain open.

## Bongoponji 2.0 Phase B · 14 December 2026

The [local comparison](docs/v2/DESIGN_SYSTEM.md) resolves the observed grid density, small targets and inline-link findings in the sampled Chromium views. Physical devices, other browser engines, assistive technology and paper output remain unverified. Search, dialogs, interactive calculations and browser print controls require JavaScript. The HTML month table and approved date list remain readable without it. Festival actions use the existing limited ICS collection. No expansion of Kolkata evidence, West Bengal solar coverage or publication eligibility occurred. Phase A's live-access and reporting limitations still apply.

## Bongoponji 2.0 Phase C · 14 December 2026

The cloud proxy denied new PAC, RKM, Math and search requests. Current 1949 Saka availability, remaining 1434 boundaries and new reuse permission are unconfirmed. See the [source review](docs/v2/CALENDAR_EVIDENCE.md). Local reproduction cannot renew independent review. There is no local Panchang outside Kolkata, continuous West Bengal solar conversion, approved ritual window or new festival coverage. The three conflict holds remain. The verifier checks recorded review and rights fields. Humans must establish authenticity, independence and permission before any new input enters the public manifest. Only the local workflow commands were exercised.

## Bongoponji 2.0 Phase D · D1–D3 only · 14 December 2026

- Search and exports work offline after the page, local scripts and fonts load. Opening an uncached destination requires connectivity. See the D7 fallback limits below.
- Direct A4 PDFs preserve Bengali shaping as an image. Use the adjacent HTML calendar for selectable text and screen readers. Web Share and clipboard support vary by device. Downloads, clean links and manual copying remain available. Physical printers and native share destinations have not been tested.
- Public dated artwork covers only approved Kolkata days and West Bengal festivals. Gated daily selections can share civil dates only. Optional festival marks are a partial list. All Phase C evidence and redistribution limits remain in force.

## Bongoponji 2.0 Phase D · D4 and D5 only · 14 December 2026

- Calculator page views are excluded from GA4. Copying a result can place dates on the user's clipboard. Review local PNGs before sharing. Birthday and anniversary cards show completed years and days remaining, which may still be personal.
- Reminders display when opening a personal calculator on the same browser. Each type stores one future occurrence on request. There are no background alerts, automatic annual renewals or sync. Clearing site data removes preferences and reminders. Storage restrictions do not block calculation.
- Discovery shows 88 verified Kolkata sunrise days and three approved West Bengal festivals. Gaps and conflict holds remain. Empty results cannot establish that no tithi or festival occurred. Sunrise labels cannot establish ritual dates, fasting rules or exact astronomical transitions.

## Bongoponji 2.0 Phase E · 14 December 2026

- The proxy returned CONNECT 403 for current Google Search Central, Bing and OpenAI documentation and the live robots and sitemap files, including on retry. Only local packages were verified. The production Pages alias and live redirect behavior remain unconfirmed.
- No current Search Console exports, external rich-result checks or independent native Bengali review were available. Search terms remain hypotheses. The existing wildcard robots policy is unchanged. Confirm training-crawler preferences with the owner before changing directives.
- Retain the documented static query canonical behavior and separate Worker noindex behavior. See the [owner checklist](docs/v2/SEO_AEO_GEO_REPORT.md) before any separately authorized release.

## D6–D8 · 14 December 2026

- The calendar feeds cover three verified all-day West Bengal observances. They omit pending dates, conflict holds, ritual times and unapproved holidays.
- Installation depends on browser support and an initial online load. Only the public icon and 2027 Bangladesh civil PDF are cached by the worker. Daily pages, widgets and feeds require connectivity. An open daily page requires a refresh after local midnight or on a clock mismatch. JavaScript must run for in-page expiry.
- Local preferences and optional reminders are visible to other users of that browser profile. They can disappear when site storage is blocked or cleared. There is no account sync, push service or background delivery. Opening a saved link uses the ordinary public calendar URL.
- Installation checks used local Chromium. Physical device installation, Safari and other browser engines remain unverified.

## Phase F · 14 December 2026

- GA4 checks cover local configuration and mock calls. Property ingestion, attribution, consent settings, Google Signals, filters, Enhanced Measurement and owner exports remain unverified. The site lacks a consent-management platform. Browser opt-out signals alone cannot establish compliance.
- Calculator actions are observed only when a subsequent eligible page can relay the fixed event name in the same tab within 30 minutes. Calculator page views remain excluded. Ordinary browser downloads have no reliable completion signal. Confirmed saves cover only the optional file picker. Manual installs can be missed.
- The local report accepts the [documented CSV schemas](docs/v2/MEASUREMENT.md) and known paths only. Keep source and report files outside the public checkout. Counts and targets are not verified growth or earnings.
- No publisher or affiliate program was confirmed. Placements remain disabled. The proxy blocked current policy references with CONNECT 403. Review the [regional and publisher checklist](docs/v2/MONETIZATION.md) before any activation.

## Phase G

Local packages do not validate production redirects, real analytics ingestion or device-specific behavior. See docs/v2/PHASE_G.md.

Phase G security sign-off is open. The signature metadata download was blocked and adversarial testing and the CI advisory check remain unverified. Ordinary pages lack site-wide CSP coverage. Field p75, physical phones and screen readers remain outside the lab evidence. The held query's SEO score reflects deliberate noindex.
