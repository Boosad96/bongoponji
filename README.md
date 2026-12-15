# বঙ্গপঞ্জি · Bongoponji

Bengali-first Astro calendar with a Bangladesh civil date converter, Gregorian and Bengali annual and monthly views, and timezone-aware daily pages. The interface defaults to Kolkata. Regional evidence and the publication state determine which data appears.

## Bongoponji 2.0 · HOLD

Read the [release report](docs/v2/FINAL_RELEASE_REPORT.md), [known limitations](KNOWN_LIMITATIONS.md), [search review](SEO_REPORT.md) and [owner checklist](LAUNCH_CHECKLIST.md). PR #7 is a candidate. Security clearance and explicit owner approval are outstanding. Only the owner may merge or publish.

The site includes Gregorian 2026–2030 and Bengali civil 1433–1435 views, local search, age and birthday tools, share cards, PDF calendars, verified feeds, widgets and optional browser preferences. Copied card URLs and widget code use https://bongoponji.com even during local review. Daily links omit selected dates and cities. Offline fallback deliberately excludes live Panchang.

Only 88 Kolkata dates and three West Bengal festivals have the recorded approvals. Rule-based Bangladesh civil dates cannot substitute for pending West Bengal solar dates. See [calendar evidence](docs/v2/CALENDAR_EVIDENCE.md).

## Development

Use Node 24.22.3 or a tested newer version. Run `npm ci`, then `npm run dev`. Keep SITE_URL unset for a noindexed preview. In a separate terminal run the repository checks.

```sh
npm run check
npm test
node scripts/verify-builds.mjs
npx playwright install chromium
npm run test:e2e
```

The build verifier replaces `dist` twice and runs static and Worker tests with matching origins. It finishes with a local production-origin package. Use `npm run preview:pages -- --port 8822` to inspect that copy. To recreate a preview separately, unset SITE_URL, run `npm run build`, then `node scripts/check-static.mjs --preview` and `node scripts/test-worker.mjs --preview`. Never publish the local test output. Cloudflare Pages uses `dist/client` with the advanced-mode Worker. The separate `npm run build:workers` target skips Pages packaging.

## Scheduled Kolkata verification

GitHub Actions runs a monthly recheck of the current UTC year and a separate October run for the following year. **Owner only.** This workflow can commit verified changes to main. For read-only checks use the local command below. For an authorized promotion, open **Actions → Scheduled calendar verification → Run workflow** and optionally enter a year or a month such as `2027-01`. Read the run summary or download the `calendar-validation-report` artifact. The workflow uses standard public-repository runners and requires no paid service, API key or AI access.

Each new approval requires a reviewed date-specific PAC reference and exact sunrise/sunset minutes, identical sunrise tithi, and tithi end within one minute. Existing approvals keep their original method. Missing inputs leave dates pending. If a check fails, review the artifact and correct the reference or documented rule before rerunning. The checked-in manifest starts empty while PAC reuse is unresolved. Add inputs only after confirming they can be stored in the public repository. The workflow keeps the review build noindexed.

Gregorian annual and monthly civil calendars cover 2026 through 2030, with links to the same month in other years. The Kolkata candidate generator works independently of that display range. Each October it checks the following year, and monthly runs recheck the current year. When a new [PAC English edition](https://packolkata.imd.gov.in/rashtriya-panchang-english.php) becomes available, review the Kolkata horizon and tithi references and confirm the comparison inputs may be stored before adding individually reviewed rows to `validation/approved-kolkata-references.json`. Dispatch the workflow with the year or month. Candidates without their own `REFERENCE_REVIEWED` row stay unpublished. The existing conflict holds always apply.

### Phase C evidence checks

See the [calendar evidence record](docs/v2/CALENDAR_EVIDENCE.md) for review fields, reuse requirements, conflict holds and [month-by-month coverage](docs/v2/COVERAGE.csv). Run `node scripts/validate-kolkata-scheduled.mjs 2027 /tmp/kolkata-2027.md` for a read-only comparison against the release. The scheduled job explicitly requests staging. `node scripts/verify-builds.mjs` checks the static output and Worker first without an origin and then with the production origin. Neither command deploys the site.
