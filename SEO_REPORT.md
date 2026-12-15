# Bongoponji 2.0 search review

**HOLD · Phase H · 15 December 2026 UTC.** [Release decision](docs/v2/FINAL_RELEASE_REPORT.md) · [Owner checklist](LAUNCH_CHECKLIST.md) · [Phase A inventory](docs/v2/ROUTE_INVENTORY.csv) · [Phase E rationale](docs/v2/SEO_AEO_GEO_REPORT.md).

## Local package comparison

| Scope | Phase A | Phase H |
| --- | --- | --- |
| Eligible directory pages + clean daily Worker routes | 122 + 3 | 122 + 3 |
| Apex sitemap | 125 | 125 |
| Preview sitemap | 0 | 0 |
| Inventory outcomes per package | 181 OK, 4 redirects, 2 expected missing | Same |
| New, removed or newly redirected indexable URLs | Baseline | 0, 0, 0 |

The 187 checks include probes and resources. All baseline status, location, canonical and robots expectations matched. There were 320 internal targets per build and 19 preview / 25 apex first-party asset targets in the HTML audit. New supporting artwork, icons, manifest and service worker are outside the search landing-page set.

- Retained 301s from `/privacy-policy/` to `/privacy/` and `/panjika/today` to `/panjika/today/`. Retained 308s from `/404.html` to `/404` and `/calendar/2027` to `/calendar/2027/`.
- Apex robots allow crawling and list the apex sitemap. Eligible pages are self-canonical, with Bengali and x-default alternates. Daily query variants use a clean canonical and noindex. The sampled static tracking query retains the clean page's indexability. Pending festivals, ritual windows, city variants, calculator results and widgets add no eligible URLs. Preview HTML stays noindex without canonicals and preview robots disallow crawling. Public share destinations do not confer indexing permission.
- Central metadata and reviewed route rules govern titles, descriptions, alternates and social images. Verified festivals use cited WebPage dates. No Event types. WebSite, Organization, breadcrumbs, visible FAQ, converter WebApplication and reviewed ItemList remain scoped to relevant pages. The converter no longer emits a price offer. Do not infer rich results or AI inclusion.

## External evidence

An earlier owner baseline reported working apex canonicals and www redirects but a duplicate production Pages alias. Current hosted behavior is unverified. Preserve verification files, test nested paths and queries and keep review hosts isolated. See the [protection plan](docs/v2/SEO_PROTECTION_PLAN.md).

No authorized Search Console or GA4 reports were supplied for 7/28/90 days. Actual indexing, clicks, rankings, search presentation and conversion results remain unknown. Follow the [private export guide](docs/v2/GSC_EXPORT_GUIDE.md) and inspect representative URLs after release. Do not repeatedly request crawling.
