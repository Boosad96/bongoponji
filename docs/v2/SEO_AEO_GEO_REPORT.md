# Phase E · Search and content verification

14 December 2026 UTC · `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · starting head `5cb2f5b46a2aeafd1a1f5613b6330ae4f132cce9`

**Local packages passed. Live verification remains open.** No deployment, merge, changes to account settings, submission requests or new routes. The search and referral hypotheses below have no measured traffic or ranking evidence.

## E1 · What was tested

| Test | Production-origin package | No-origin review package |
| --- | --- | --- |
| Baseline HTTP, location, canonical, robots and analytics checks | 187/187 matched | 187/187 matched |
| Sitemap | 125 unique HTTPS apex URLs, all 200, eligible and self-canonical | 0 entries |
| Robots file | Wildcard allow and one apex sitemap line | Wildcard disallow |
| Static audits | 142 HTML pages plus 404 checks | 142 HTML pages plus 404 checks |
| Worker | Passed with controlled local-date fixtures | Passed with controlled local-date fixtures |
| Distinct internal link targets checked | 318 | 318 |

The comparator reads the [Phase A inventory](ROUTE_INVENTORY.csv) and retains the three D4 calculator tracking exclusions. The production-origin run is local. It cannot confirm current DNS, edge aliases, Search Console verification, search engine indexing or rankings. No verification files, redirect rules, analytics IDs or account settings changed.

### Canonicals, indexing and discovery

- `src/lib/routes.ts` and `src/lib/metadata.ts` supply the eligible path set, descriptions, clean canonical URLs and social metadata. Text pages require explicit review. Calendar routes must match supported years and month slugs. Festival detail pages require the source, date and Bengali date of an approved record. Missing, pending, filtered Worker, duplicated regional and unsupported pages cannot gain eligibility from a missing flag. Internal search produces no results URL.
- Production uses `https://bongoponji.com`. Directory URLs keep their trailing slash. Both the slashless daily and calendar redirect probes, and the legacy privacy redirect, retained the baseline status and destination. The static April tracking-query probe still serves its existing indexable HTML and clean canonical. Daily Worker queries retain noindex and a clean canonical. The two behaviors intentionally match the baseline. Unknown cities retain HTTP 404. Preview HTML remains noindex without canonicals. Preview robots disallow crawling separately.
- `lastmod` uses content revisions. Calendar, tool, daily, evidence and editorial changes in this branch are dated 14 December. Rebuilding tomorrow leaves these values unchanged. Revise dates only with substantive edits. No automatic `dateModified` or daily sitemap splitting.
- Only the existing self `bn` and `x-default` alternates appear on eligible pages. The same Bengali page serves both audiences. Regional conventions and local time zones are disclosed in text. There are no separate equivalent language versions justifying `bn-IN` and `bn-BD` alternates. The OG locale indicates the page's regional context.
- The local brand SVG is sized and paired with visible Bengali text. The footer image loads lazily. The publisher logo resolves to a 512×512 PNG. Versioned 1200×630 JPEGs are limited to 88 approved Kolkata days and three approved festival dates, with descriptive alt text. Other pages retain the default artwork. Dynamic selections do not create public image URLs.
- `node scripts/update-llms.mjs` regenerates both optional discovery files from the route metadata. Tests require the short list to be eligible and the full list to equal the sitemap set. The files have no indexing authority. Search and answer systems can read ordinary server HTML, citations, anchors and the public sitemap. There is no special AI schema or promise of inclusion.

### Robots, crawlers and external evidence

The production wildcard currently permits crawling by all compliant agents, including potential training crawlers. No new permissions or exclusions were added. Owner policy for training remains unconfirmed. Before changing directives, check current controls separately for Googlebot and Google-Extended, Bingbot, OAI-SearchBot, GPTBot and ChatGPT-User. Preserve search access and the ability to read noindex on excluded pages. A crawl restriction alone cannot communicate a page's noindex directive.

The environment proxy returned `CONNECT tunnel failed, response 403` before origin contact, including an approved retry. The following are **review targets**. Their current contents could not be confirmed in this run.

- Google Search Central [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [canonical consolidation](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing), [structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [FAQ](https://developers.google.com/search/docs/appearance/structured-data/faqpage) and [AI features](https://developers.google.com/search/docs/appearance/ai-features)
- [Bing crawler documentation](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) and [OpenAI bots](https://platform.openai.com/docs/bots)
- Live [robots.txt](https://bongoponji.com/robots.txt) and [sitemap.xml](https://bongoponji.com/sitemap.xml)

### Schema checks

1. **Syntax.** Static audits parse every emitted JSON-LD block, check the schema context and reject Event types. The Worker tests parse the homepage graph. The public identity uses the apex even in no-origin review markup.
2. **Meaning.** Homepage WebSite points to the existing Organization and its local logo. Language of the organization uses `knowsLanguage`. Breadcrumbs correspond to actual pages and positions. Festival WebPage coverage and citations must match the visible approved date and source. The holiday ItemList contains only the three approved detail URLs. The converter WebApplication has no invented offer, review or rating. The five methodology FAQ entries must match visible headings and answers exactly.
3. **Search presentation.** No Google eligibility result was obtained. The presence of FAQPage, WebApplication, ItemList or other schema does not establish rich-result eligibility. Test against current supported types before release. Calendar observances have no Event markup. Keep that restriction even if historical Event warnings remain in Search Console.

## E2 · Route and content matrix

| Intent | Eligible paths | Answer and evidence | Exclusions |
| --- | ---: | --- | --- |
| Local day | 3 | Home, today and tomorrow. City-local date, timezone, sunrise convention and verified field status. | `/today/`, city routes, daily queries and widgets retain their existing exclusions. |
| Calendar and region | 105 | Hub, five Gregorian and three Bengali years, 96 months. First and last days come from Bangladesh civil conversions. Grid and lists are readable without JS. | The separate Bangladesh 2027 variant remains noindex. West Bengal daily solar dates remain withheld. |
| Observances | 7 | Three festival hubs, three approved details and the partial 2027 holiday list. The 2026 hub explains office closure evidence and the absence of approved rites. | Fourteen pending festival pages and four muhurat pages stay noindex. |
| Tools | 3 | Converter, birthday and age pages expose method and coverage before interaction. Calculation needs JS. | No public user-result or birthday URLs. |
| Knowledge and publisher | 7 | Methodology, sources, about, contact, terms, privacy and disclaimer. | The corrections record stays reachable and noindex. |

[Keyword map](../../KEYWORD_MAP.csv) contains 25 editorial hypotheses. The two blocked intents identify existing noindex paths for monitoring only. The two daily civil-date hypotheses point to the eligible home answer. The legacy `/today/` remains unchanged. The [evidence file](SEARCH_EVIDENCE.csv) has no authorized measurements. Preserve established titles pending query-by-page evidence. Do not create alias pages or add search variants to prose.

**Before admitting another URL** record its distinct intent, substantial visible answer or working tool, source rights and field coverage, regional method, unique metadata, self-canonical, internal entry points, and duplication review. Require a reviewed change to the route policy and inventory fixture, successful static and Worker checks, and an HTTP 200 crawl. A pending observance or missing daily value cannot be promoted by editorial copy.

### Internal link report

[Per-path counts](INTERNAL_LINKS.csv) come from server-rendered anchors. Repeated links from one page and self-links count once or zero respectively. Inbound counts use other eligible pages only. Local queries are distinct targets. Fragments are checked against actual destination IDs. Assets and noindex destinations can count as outgoing targets without becoming eligible.

- 2,696 distinct directed links between eligible pages, zero eligible orphans, zero broken local destinations or missing fragments in either package. The minimum is two eligible incoming pages.
- The first and last supported Bengali months and the 2026 festival hub have the fewest incoming pages. Adjacent month links respect year boundaries. The 2026 calendar now links to the festival evidence explanation. Verified festival pages link to their month and approved daily view. The year and regional pages link to conversion and method guidance.
- For a repeatable check start a local Pages process for each completed build. The preview helper copies the package on startup. Wait until the first process is ready before replacing `dist` with the second build. Use the commands below from the repository root in separate terminals.

```sh
env -u SITE_URL npm run build && node scripts/preview-pages.mjs --ip 127.0.0.1 --port 8795
SITE_URL=https://bongoponji.com npm run build && node scripts/preview-pages.mjs --ip 127.0.0.1 --port 8796
python3 scripts/audit-search.py --preview 8795 --apex 8796 --report docs/v2/INTERNAL_LINKS.csv
```

## E3 · Answer quality and provenance

Daily answers name the city and timezone. A selected city's civil day can be expressed under the Bangladesh calendar without implying an approved local West Bengal solar date. The month and year answers give the actual period before the grid. The four lunar terms are explained in [methodology](../../src/components/MethodologyPage.astro) using the local calculation conventions. See [calculation code](../../scripts/probe-pac-elements.mjs), [calendar evidence](CALENDAR_EVIDENCE.md) and [coverage](COVERAGE.csv).

The FAQ uses one visible and machine-readable [question set](../../src/data/faq.ts). Publisher identity and contact come from About and site settings. Sunrise and comparison tolerances come from the Kolkata policy. Calendar differences use the Bangladesh rules and approved festival evidence. The withholding answer follows the observance gate. No new questions or unsupported ritual answers were introduced. The leap example uses Falgun 1434 and the regional comparison uses the verified 2027 new year. Bengali wording received an editorial pass. Independent native-speaker review remains outstanding.

### Owner checklist for Search Console

- [ ] Confirm access to the existing apex property and retain its verification. Check current documentation and the public robots and sitemap files when access is available. Confirm the preferred training-crawler policy separately.
- [ ] After a separately approved release, test root and nested redirects on www and the production Pages alias with a query. Confirm the alias issue recorded in the handoff has actually cleared. Check a preview separately for noindex.
- [ ] Inspect the existing sitemap submission and last read. Compare the canonical set to the inventory. Submit the normal sitemap only if needed. Avoid repeated crawl requests and the Indexing API for calendar pages.
- [ ] Inspect the home, today, a civil month, one approved festival and a calculator. Compare rendered content, HTTP status, declared versus selected canonical and index coverage. Check a held query, a pending festival and a muhurat for expected exclusion.
- [ ] Validate representative HTML in a schema validator and current Google Rich Results Test. Check the historical Event issue after recrawl. Do not add Event details for a calendar date.
- [ ] Follow the [export guide](GSC_EXPORT_GUIDE.md) for comparable 7, 28 and 90 day windows. Keep private exports out of Git. Revisit the map only with actual evidence. Attribute AI referrals only to observable sources. Leave unknown traffic unattributed.
