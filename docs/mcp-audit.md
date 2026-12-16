# Bongoponji MCP · Phase A audit for owner and Muse review

**Approved Phase A snapshot.** See the [Phase B implementation and verification](mcp-server.md). Local branch `bongoponji-mcp` starts at [main 5aa31f56346fcb95321f32ffd7773fbed22f9f93](https://github.com/Boosad96/bongoponji/commit/5aa31f56346fcb95321f32ffd7773fbed22f9f93). At the audit checkpoint there was no server, challenge route, listing, submission or deployment.

## What the site can answer

| Data | Existing source and publication path | Boundary |
| --- | --- | --- |
| Sunrise, sunset, sunrise tithi, paksha and tithi end | [daily.v1.json](../src/data/daily.v1.json) → [verifiedDaily](../src/lib/daily.ts) via [publication](../src/lib/publication.ts) and [Kolkata policy](../src/lib/kolkata-policy.mjs) | Exactly one approved Kolkata / West Bengal row, valid evidence and times. Never use raw JSON as the API. |
| Nakshatra, yoga, karana at sunrise and their ends | [verifiedElements](../src/lib/verified-elements.ts) combines 83 [JSON records](../src/data/verified-elements.json) and five inline sets. It checks original approval, daily eligibility and its own record. | 88 dates currently. A future daily approval alone does not approve these fields. No later karanas or all-day sequence. |
| Bangladesh civil date | [bengali.ts](../src/lib/bengali.ts) supplies the existing revised rule, bounds, names and formatting. [Converter](../src/components/Converter.astro) calls it and blocks the solar option. | 2019-10-16 through 2099-12-31. Label RULE-BASED CIVIL. No date-specific printed verification implied. |
| West Bengal solar date | [coverage.ts](../src/lib/coverage.ts) marks solar conversion pending. The Bangladesh date printed beside Kolkata data is explicitly civil. | No general conversion. Never substitute a civil date or use a research fixture. An approved festival's own Bengali label applies only to that event. |
| Festival dates | [verifiedFestivals](../src/lib/verified-festivals.ts) requires independent slug, date and source approval plus a verified Kolkata day. [routes.ts](../src/lib/routes.ts) checks the exact public page. | Three approved all-day dates. Thirteen other 2027 festival entries and Durga 2026 are withheld. No ritual clock times. |
| Tithi discovery | [Discovery](../src/components/Discovery.astro) reads [verifiedKolkataDays](../src/lib/verified-day.ts) and approved festivals separately. | A tithi at sunrise cannot establish a fasting day, worship interval or precise lunar phase. |

**Coverage is discontinuous.** The 88 distinct days span 27 November 2026 to 20 April 2027. Counts by month are November 4, December 27, January 23, February 15, March 9 and April 10. Of 1,826 days in the 2026–2030 civil grids, 1,735 are pending and three are explicit conflicts for Kolkata. Those holds are 2026-12-09, 2027-01-31 and 2027-08-05. Never expose dependent values on those dates. All other cities lack approved local religious data. The 15 city options in the interface do not confer coverage.

The current release contains six Ekadashi, three Purnima and one Amavasya **sunrise observations**. These counts describe this snapshot only. No independent fasting schedule is approved. The [calendar evidence](v2/CALENDAR_EVIDENCE.md) describes the PAC horizon and daily folio checks. The [review manifest](../validation/approved-kolkata-references.json) is empty. Do not use candidates, holiday closures, external lookups or scans to fill gaps.

| Approved 2027 event | Public date | Evidence |
| --- | --- | --- |
| সরস্বতী পূজা · Saraswati Puja | 11 February | PAC entry 76 and Magha |
| মহাশিবরাত্রি · Maha Shivaratri | 6 March | PAC entry 81 and Phalguna |
| পয়লা বৈশাখ · Poila Boishakh | 15 April | Vivekananda Math programme |

### Page behavior to retain

- [Today](../src/pages/panjika/today.astro) and [tomorrow](../src/pages/panjika/tomorrow.astro) share [Daily.astro](../src/components/Daily.astro). The page resolves local civil dates, calls `dailyEvidence` and uses Bengali labels from `verified-day.ts`. The API should reject invalid dates and unsupported cities explicitly, never copy a page fallback to today or Kolkata. Use [dayNumber](../src/lib/dates.ts) for real calendar validation. Resolve relative questions to explicit local dates before tool invocation. Ask for a date when the reference day is uncertain.
- [The catch-all page](../src/pages/%5B...slug%5D.astro) renders eligible festivals and the converter. Require both a matching approved record and `eligiblePath` for the festival detail URL. For withheld names, use the site's actual pending label **যাচাই অপেক্ষমাণ** and [disclaimer](../src/components/DisclaimerPage.astro) wording “পূজা, ব্রত বা বিয়ের দিন ঠিক করা একটি প্রথাগত বিশ্বাস।” Give no event date, time, guessed month or gated detail link.
- Use the existing methods, checked dates and reference IDs. Expose an allowlist of public values only. Never serialize the observer coordinates, entire evidence envelopes or private inputs. English transliterations need a reviewed display glossary, separate from date-bearing records. Existing search aliases and month slugs are not a complete transliteration reference.

## One endpoint

Propose a non-prerendered Astro API route in `src/pages/mcp.ts` served by the existing Cloudflare Pages advanced Worker. Use stateless Streamable HTTP and JSON-RPC at exactly `https://bongoponji.com/mcp`. Add the exact path and the challenge path to the include list in [package-pages.mjs](../scripts/package-pages.mjs). Both are absent today. Verify POST reaches the packaged handler without redirect under the existing trailing-slash setting. If necessary, dispatch the two exact paths from the Worker entry before Astro routing. Keep ordinary site routing unchanged.

Prefer the official SDK's Web Standard transport if it works under workerd, the repository's pinned runtime and actual bundle budget. Confirm initialization, negotiation, notifications, tools, prompts and resources against a real client before deciding. For JSON-only stateless mode, reject unsupported streams appropriately. Never cache whole JSON-RPC responses with request IDs. Reuse immutable published data and deterministic tool results. No sessions, external request-time service or auth required.

The separate runtime GET at `/.well-known/openai-apps-challenge` should serve only plain text from the owner's runtime binding `OPENAI_APPS_CHALLENGE_TOKEN`, with 404 for missing or blank values and no caching. No owner settings or tokens needed for audit.

Server identity would be `bongoponji-panjika`, **Bongoponji — বাংলা পঞ্জিকা**, v1.0.0. One title, website and icon across both clients and Registry. Prompts `ajker_panjika`, `festival_date_bn` and `bangla_date_today` should route only to the tools below. Resources should project the same public festival reader and Bengali month list.

## Proposed v1 contract

All five tools read only bundled site data. Each declares `readOnlyHint: true`, `destructiveHint: false` and `openWorldHint: false` because neither local lookups nor formatting access external systems. Return structured JSON and matching concise text. Reject unknown parameters, timestamps, impossible dates and precise location fields. Never solicit personal details.

Every result includes `status`, `verified`, `summary: {bn, en}` and `source_url` on the HTTPS apex. Use `verified: true` only for approved facts, never as a promise of complete coverage. Use `status: rule_based_civil` and `verified: false` for successful rule-only conversions. Unavailable results carry `verified: false` and a reason such as `pending`, `conflict`, `unsupported_city`, `withheld` or `out_of_coverage`. Omit unpublished values. Invalid arguments are validation errors. Use a public methodology, discovery or coverage link for unavailable answers.

Use `Name = {bn, latin}` for Bengali and reviewed transliteration. Dates are Gregorian YYYY-MM-DD. Local solar clocks retain HH:mm with Asia/Kolkata. End times retain full original timestamps and offsets including next-day endings. No derived duration or extrapolated values.

| Tool | Input object | Additional result fields |
| --- | --- | --- |
| `get_panjika_for_date` | `{date, city?}`, default and only supported city Kolkata | `date, city, timezone, sunrise, sunset, paksha: Name, tithi, nakshatra, yoga, karana, bengali_date, reference_id`. Each lunar field is `{name: Name, ends_at}` or an explicit unavailable field. Top-level approval refers to the daily record. Keep civil status nested separately. |
| `convert_to_bengali_date` | `{date, convention?}`, default `bangladesh_civil`, alternative `west_bengal` | `date, convention, method, year, month, day, month_name: Name, formatted: {bn, en}` on civil success. The solar option returns its convention and unavailable status only. |
| `get_festival_date` | `{name, year}`, Bengali, romanised or English name and integer Gregorian year | `kind, matches[], coverage`. Festival matches have `name, date, region, bengali_label, calendar, source_url`. Explicit sunrise-tithi lookups use a distinct kind and exclude unverified observance dates. |
| `get_upcoming_observances` | `{from_date, days}`, inclusive start, integer 1–31 | `from_date, days, coverage: {verified_days, requested_days}, festivals[], sunrise_tithis[]`. Each match carries `date, name, kind, source_url`. Sort by date, flag gaps and never interpret an empty list as proof of no observance. |
| `get_sunrise_sunset` | `{date, city?}`, same city validation as the daily tool | `date, city, timezone, sunrise, sunset, reference_id` only after the daily gate passes. |

Daily citations should pin the date to `/panjika/today/?city=kolkata&region=west-bengal&date=YYYY-MM-DD`. Festival citations use the approved `/festivals/{slug}/{year}/` path. Conversion cites `/tools/date-converter/`. Range summaries cite `/festivals/#discovery` with dated citations per match. These references leave existing share links and canonical rules untouched.

## Decisions requested before Phase B

1. **Civil dates.** Reuse the existing site converter for an explicitly labeled Bangladesh civil companion on verified daily responses. Keep West Bengal conversion closed. In 2027, 14 April is 1 Baishakh under the Bangladesh rule. The 15 April approval is a West Bengal festival record only.
2. **Tithi questions.** For “একাদশী কবে?” or “purnima kobe?”, give verified Kolkata sunrise matches as such, separated from festivals. If asked for fasting, ritual or exact moon-phase timing, return unavailable. No auspicious-day recommendation or muhurat tool.
3. **Discovery.** Preserve the current 125 apex sitemap URLs and preview isolation. Keep the future landing page out of the sitemap pending explicit approval. Adding just that page would take the set to 126. [robots.txt](../src/pages/robots.txt.ts) already allows crawling on the configured apex and disallows preview crawling. No robots change proposed. Keep generated [llms files](../src/lib/llms.ts) aligned with existing eligibility tests. Directory and Registry field requirements still need current official validation before packaging.

## Verification record

- Confirmed the clean starting tree and GitHub main SHA. Reviewed site readers, gates, existing UI labels, Worker packaging and the [coverage matrix](v2/COVERAGE.csv).
- `npm test` passed all 59 existing tests in 13 files. `node scripts/validate-kolkata-scheduled.mjs --check-release` reproduced all 88 Kolkata records. Checked row counts and date distribution against the repository.
- No MCP implementation, live comparison, endpoint test, directory submission or production action in Phase A. The usage meter was unavailable in this session. The owner subsequently approved Phase B.
