# Owner release checklist · Bongoponji 2.0

**HOLD.** This runbook grants no authorization. Keep [PR #7](https://github.com/Boosad96/bongoponji/pull/7) open until the owner clears the [release gates](docs/v2/FINAL_RELEASE_REPORT.md). Use the existing project. Historical initial setup instructions are not the current release procedure.

## Before approval

- [ ] Record the exact candidate SHA, tested build settings, current good Cloudflare Pages production deployment ID and matching Git SHA. Save current origin, routing, redirects, DNS and measurement settings privately. Check whether a merge automatically starts deployment. Hold the merge if production cannot be controlled.
- [ ] Inspect a hosted preview of that SHA with `SITE_URL` unset. Confirm noindex, absent canonicals, zero sitemap entries, wildcard disallow, no analytics requests and no production service worker. Verify that copied links use the public apex. Review both themes on mobile and desktop, Bengali typography, focus return, touch and screen readers. Check the calendar, finder, calculators, downloads, offline fallback and widget.
- [ ] Require green **Validate calendar and build** CI for the exact candidate. Review both packages, calendar evidence, dependencies, signatures and outstanding independent security checks. Do not dispatch the separate calendar promotion workflow for release QA. It can write to main.
- [ ] Sign off on Bengali copy, licensing, corrections ownership, partial Kolkata coverage and withheld West Bengal and ritual data. Confirm tracking consent, privacy obligations, retention, reporting access, plan limits and rollback readiness. Keep ads and payments off.
- [ ] Record explicit owner approval for merge and production release, with time, scope and responsible person. Changes to aliases, DNS, analytics or accounts require separate approval.

## Approved release only

- [ ] Owner merges the reviewed branch into `main`. Record the resulting SHA. Verify the production build uses that revision, repository root, Node 24.22.3 or a tested compatible version, `npm ci`, `npm run build`, output `dist/client` and production-only `SITE_URL=https://bongoponji.com`. Confirm Pages Worker compatibility and routing from the build log. Follow the existing integration and avoid a second deployment if one already started.
- [ ] Verify the deployment ID and actual HTTPS responses. Apex must serve the approved site. Test www and the production Pages alias with `/calendar/2027/april/?x=1`. Require permanent redirects to the matching apex path and query without loops. Preserve branch/hash preview isolation and the legacy privacy redirect. Escalate duplicate content to the owner using the [alias plan](docs/v2/SEO_PROTECTION_PLAN.md).
- [ ] Verify `/robots.txt` allows crawling and points to `https://bongoponji.com/sitemap.xml`. Check the sitemap against the reviewed 125-URL set, HTTP 200, self-canonicals, titles, alternates, Open Graph and structured data. Sample clean and filtered daily pages, pending dates and 404s. Verify exclusions and no Event schema.
- [ ] Check Bengali dates and source labels on 2027-01-01 (Kolkata) and the 2027-01-31 hold. Sample Dhaka civil output, the three approved festival pages, pending Durga and muhurat, the converter, PNG link and PDF, feed and ICS. Verify no stale daily content on a returning device after midnight.
- [ ] With permission and consent, use GA4 DebugView or Realtime to verify one expected page view and representative events without private inputs or query strings. Confirm exclusions for previews, aliases, embeds and private calculator page views. Check Worker errors, CPU, requests, quota use and asset loading.
- [ ] In Search Console confirm the correct verified property. Check the submitted apex sitemap and its processing status. Submit once if missing. Use URL Inspection on the home, month, verified festival and excluded examples. Compare selected and declared canonicals. **Do not repeatedly request crawling.** Record results privately at 7, 28 and 90 days using the [export guide](docs/v2/GSC_EXPORT_GUIDE.md).

## Rollback and recovery

Stop rollout for wrong dates or leaked holds, stale daily pages, unexpected indexing or analytics, missing content, redirect loops or critical failures. The owner restores the recorded last good production deployment in Pages. If unavailable, use the documented good Git SHA through an approved recovery build with its matching configuration. Avoid force-pushing. Restore separately changed rules and settings from the saved values. Prevent an automated build from immediately reintroducing the faulty version.

Confirm the restored deployment ID and SHA, then repeat the live apex, redirects, robots, sitemap, canonical, content, privacy and error checks above. Compare with the **restored version's** expected inventory. Test a clean browser and a returning browser for worker activation, offline fallback and cache freshness. Record times, results and outstanding incidents. Keep the release on hold if restoration cannot be demonstrated.
