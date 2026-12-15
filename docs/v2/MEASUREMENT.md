# Phase F · Measurement after release

Use the existing GA4 web stream and Search Console property, their free standard reports and a private spreadsheet or the local Python script below. No new account, paid dashboard, backend, API credentials, or retained visitor database is required. There are no property exports or verified live results in this checkpoint.

## Tag and privacy audit

At `b18d3d0` the shared layout used one GA4 configuration for the apex build. Private calculators and the embeddable widget omitted it. Build-time origin alone allowed a copied package to load the tag on another host or inside a frame. No consent banner or consent-management platform was present in source.

- The existing measurement ID and default page view remain in use. The browser now loads one async tag only for a production build configured for the apex, running top-level at the exact HTTPS apex. A pre-existing tag or loader suppresses duplicate setup. Previews, aliases, iframes, the standalone embed and the offline shell have no active tag. The public widget **guide** can report copying.
- The public tag uses a site path without query strings or fragments and a referrer reduced to its origin. Missing pages use a fixed error path. This reduces attribution detail. Utility events have fixed names and the existing stream destination only. No user IDs, form data, calendar selections, reminder data, ages, birthdays, event titles, filenames, search terms or clipboard contents are event parameters.
- A global privacy control or Do Not Track signal suppresses measurement at startup. The public tag also respects its browser disable flag. These checks do not establish legal consent. Ordinary eligible visits still load GA4 without a consent prompt. The owner must review analytics consent and the property's Enhanced Measurement, data retention, Google Signals, ad links and data redaction settings. Disable collection where applicable consent is missing. See the [regional checklist](MONETIZATION.md).
- The converter, birthday and age pages load no third-party tag and send no calculator page views. A maximum of 20 fixed event names with local expiry timestamps can wait in tab session storage. They are removed on the next eligible public page and only names under 30 minutes old are replayed. Timestamps stay local. A closed tab, unavailable storage, an opt-out or no subsequent eligible page can lose observations. Reporting time and page context are those of the receiving page. Never attribute these events to that page's content or divide them by calculator page views.
- Repeats of a given name within one second on the same document are suppressed. Legitimate rapid actions may be undercounted. Blockers, offline use, storage loss and browser API support further limit coverage. GA4 can use cookies and device identifiers. No claim of anonymity or verified ingestion is made.

## Event dictionary

| Name | Trigger | Interpretation |
| --- | --- | --- |
| `converter_success` | Either supported direction returns an exportable result | Invalid and gated attempts excluded |
| `birthday_success` | Valid birthday or age calculation, including supported Gregorian fallback | Excludes anniversary and wedding modes |
| `calendar_navigation` | Calendar or daily link, month navigation, opening a calendar day, or location form submission | Action count, destination load unconfirmed |
| `verified_festival_open` | The published verified festival template opens | No event for held pages, ordinary lists or countdown embeds |
| `share_intent` | Share options dialog opens | No claim that a recipient received anything |
| `download_handoff` | A nonempty generated file is handed to the browser | Save, cancellation and final destination are unknown |
| `download_complete` | The optional calendar studio file picker writes a PDF or PNG and the writable stream closes successfully | Supported browsers only. Failed writes, cancellation, printing and plain links excluded |
| `widget_copy` | Widget guide clipboard write resolves | Manual copy and actual host installation unobservable |
| `search_selection` | A local finder result is activated by pointer or keyboard | No search text or destination parameter |
| `pwa_install` | Browser fires `appinstalled` once in a document | Manual iOS installs and other unsupported flows may be missing |

Keep automatic GA4 events such as `file_download` separate. Neither these signals nor a later visit proves a conversion or marketing attribution.

## Local verification

Build a no-origin package and start `node scripts/preview-pages.mjs --ip 127.0.0.1 --port 8795`. After that server copies its package, build with `SITE_URL=https://bongoponji.com npm run build` and serve that package on port 8796 in another shell. Use `env -u SITE_URL npm run build` for the first build.

Run `node scripts/test-measurement.mjs 8795 8796` with Playwright Chromium, or set `CHROMIUM_PATH=/usr/bin/chromium` for system Chromium. The browser requests are intercepted, the apex is simulated using the local packages and the Google script is inert. The test inspects the queue, loader and configuration counts, privacy signals, frames, failed actions, expiry and successful events. The static audit and `scripts/audit-search.py` inspect the production configuration marker because the loader is now inserted after the runtime checks.

Only after an authorized release, use a clean browser with synthetic inputs and inspect network payloads, Realtime and DebugView with owner access. Check a public path, private calculator followed by a public path, held festival, real embed, preview and alias. Confirm a single intended stream, no automatic form or search leakage and no duplicate custom events. Check filters, consent, data thresholds and processing delays before interpreting absences. Keep screenshots, IDs from debug sessions and exports private.

## Optional report from authorized CSVs

Use the same property, reporting interval and filters for each period. Export English headers, comma-delimited UTF-8, whole counts and decimal points. Remove summary/footer rows and repeated sections. GA4 comment lines starting with `#` are supported. Supply only the reports available.

| Argument | Source and columns |
| --- | --- |
| `--search` | Search Console Performance → Web → Pages. `Top pages`, `Clicks`, `Impressions`, optional `Position` |
| `--landings` | GA4 Landing page. `Landing page` or `Landing page + query string`, plus `Sessions` |
| `--events` | GA4 Events. `Event name`, `Event count`, one aggregate per name |
| `--returning` | GA4 period total. Exactly one row with `Returning users`. Do not add daily unique users |

Keep exports and results outside the checkout. Never use `public/`, a tracked report or a shared artifact directory. The repository also ignores new CSV, spreadsheet and ZIP files and the root private and exports folders. Review the staged file list before committing.

```sh
python3 scripts/measurement-report.py \
  --search "$HOME/private/Pages.csv" --landings "$HOME/private/Landing.csv" \
  --events "$HOME/private/Events.csv" --returning "$HOME/private/Returning.csv" \
  > "$HOME/private/period.json"
```

The offline script prints JSON to standard output. It keeps known site paths, removes queries and fragments, ranks up to ten search pages by clicks and ten landing pages by sessions, and accepts only the events above. Page CTR is clicks divided by impressions. Aggregated position is impression-weighted when all contributing positions are available. Missing position or zero-denominator ratios are null. Missing reports are omitted. Review excluded paths, export limits and sampling in the source tools. Search page clicks and GA4 sessions are separate measures. Do not join individuals or infer a purchase rate.

## 7, 28 and 90 days after release

Record the actual release time, reporting time zones, consent changes, outages, publication coverage and seasonal events. Exclude the partial release day and use fully processed days. Keep Search Console Web filters, GA4 segments and device/country splits stable. Examine India and Bangladesh separately where samples allow. Compare like weekdays and festival-relative windows, including prior-year equivalents where available. Record any shifts in festival dates or school holidays. Keep small samples descriptive.

| Review | Comparison and action | Hypothesis to test |
| --- | --- | --- |
| Day 7 | First seven complete days vs preceding seven. Check top search pages, clicks, impressions, CTR, position, GA4 landing sessions, privacy and duplicate events. Establish first event baseline. | Existing comparable pages retain at least 95% of prior clicks. Investigate a decline by page and query group before drawing conclusions. |
| Day 28 | First 28 vs previous 28. Compare weeks 3–4 with weeks 1–2 for new events per 100 eligible sessions. Check navigation, converter and birthday actions, search, shares, saves, verified opens and widget copies. | Utility events per 100 measured sessions rise by 5% relative to the first fortnight. Inspect coverage and browser mix before adjusting UX. |
| Day 90 | First 90 vs preceding 90 and aligned seasonal windows. Compare days 63–90 to days 1–28 for returning users and observable installs. Review organic landing concentration and usefulness of repeat tools. | The latest 28 days have 5% more returning users than the first 28. Check for a festival spike or tracking changes before crediting a feature. |

All targets are hypotheses. If the baseline is absent, zero or materially different, report insufficient evidence. Do not promise traffic, approval or income.
