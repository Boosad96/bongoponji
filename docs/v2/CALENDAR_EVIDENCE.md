# Phase C · Calendar evidence and release decisions

**14 December 2026 UTC** · Starting revision `c2f1274ea774e3c185daa206446adba366735ac5` · [Monthly field matrix](COVERAGE.csv) · [Prior independent comparisons](../../VALIDATION_REPORT.md)

**Expansion BLOCKED.** No new date-specific primary references or reuse permissions could be established. The 88 daily records, 88 sets of sunrise elements and three festival dates keep their previous approvals. The record-level check date remains 27 November 2026. Running an algorithm again does not renew a source review.

## C1 · What each status covers

| Status | Meaning in the product |
| --- | --- |
| VERIFIED | Only the reviewed field, civil date, convention and location. A festival date supplies no ritual time. |
| RULE-BASED CIVIL | Bangladesh revised civil rules, inclusive from 16 October 2019 to 31 December 2099. The converter rejects unsupported dates in either direction. |
| PENDING | Required evidence or rights remain incomplete, or a comparison failed outside the three formal holds. No value is displayed. |
| CONFLICT | A recorded disagreement blocks the Kolkata daily record and dependent fields. The independent civil calendar still works. |
| UNSUPPORTED | No local protocol for this location and method, or invalid selection. No fallback Kolkata timings. |

The stored workflow states remain unchanged. A generated candidate is always pending. `dailyEvidence` joins an approved record to the Kolkata observer, location, region, civil date, convention, method and engine versions, folio or reference ID, links, review date, tolerance and correction history. The policy module records the prior day/method assignments without source tables. The public coverage view on [the sources page](../../src/components/Coverage.astro) uses the same readers as individual dates. The corrections log is empty. No earlier approval was corrected.

| Kolkata month | Verified | Pending | Conflict | Verified festival dates |
| --- | ---: | ---: | ---: | ---: |
| 2026-11 | 4 | 26 | 0 | 0 |
| 2026-12 | 27 | 3 | 1 | 0 |
| 2027-01 | 23 | 7 | 1 | 0 |
| 2027-02 | 15 | 13 | 0 | 1 |
| 2027-03 | 9 | 22 | 0 | 1 |
| 2027-04 | 10 | 20 | 0 | 1 |
| 2027-08 | 0 | 30 | 1 | 0 |
| All 60 months, 2026–2030 | 88 | 1,735 | 3 | 3 |

These counts apply separately to sunrise, sunset, sunrise tithi and its end, nakshatra, yoga, karana and their ends. For the last six fields, conflict means the upstream day is held. It does not assert six separate discrepancies. The 840 matrix rows cover 60 months × 14 fields or location scopes. The 1,826 civil days are rule-based in Bangladesh. All 1,826 West Bengal daily solar conversions remain pending. `each_other_city` counts days per non-Kolkata city and `each_city` per city using the Bangladesh convention. Only Kolkata with the West Bengal selection supports local religious timings. A new city needs reviewed coordinates, elevation, IANA zone, date-specific independent horizon and sunrise comparisons, applicable regional rules and reuse review. City names and time zones alone do not meet this standard.

- **9 December 2026** · Historical PAC and computed sunrise tithis disagree near a transition. The v1 sunset minute also missed.
- **31 January 2027** · Horizon agreement did not resolve the recorded sunrise-tithi disagreement.
- **5 August 2027** · The two research engines still give different sunrise tithis. Comparing end times for different tithis cannot resolve it.

Holds apply before both approval and display. The previous daily file contains 45 v1 and 43 v2 records. Regression fingerprints compare the original 88 complete daily records and the 88 original element label/time sets with Phase B, including five inline sets. The release JSON files and comparison manifest are unchanged.

## C2 · Source review and research

Fresh read-only requests and the outside-sandbox retry on 14 December both returned proxy CONNECT 403 before any publisher response. The current cloud allowlist excludes the target hosts. The same denial blocked searches for the 1949 Saka edition and 1434 Bishuddha Siddhanta boundaries. No snippet was used. None of this establishes whether a new edition has been released.

| Reference and requested material | Publication date and scope | Rights and disposition |
| --- | --- | --- |
| [PAC English index](https://packolkata.imd.gov.in/rashtriya-panchang-english.php), [regional calendars](https://packolkata.imd.gov.in/panchang/en/regional-calendars), [horizon tables](https://packolkata.imd.gov.in/panchang/en/tables) | Publication dates unconfirmed. The prior review identified the 1948 Saka 2026–27 edition. Its 1949 Chaitra appendix supplied comparisons through 20 April 2027, including pp. 98–104 and 117. Full 1949 Saka 2027–28 coverage could not be checked. | New access blocked. No new clearance for PAC tables. The [prior source notes](../../DATA_SOURCES.md) distinguish public access from reuse. No extracts added. |
| [Vivekananda Math](https://asvarkvm.org/) and [2026–27 programme](https://asvarkvm.org/sites/default/files/Yearly%20Events%202026-2027.pdf) | Issue date unconfirmed. The previously reviewed programme explicitly pairs 1 Baishakh 1434 with 15 April 2027. No complete 1434 boundary set established. | New access blocked. Retain the existing date and attribution only. No new redistribution grant verified. |
| [RKM Panjika Reader](https://cs.rkmvu.ac.in/~tamal/jyotisha/panjika/) and prior printed-sample research | Issue date unconfirmed. Selected Bishuddha Siddhanta examples do not establish every 1434 month or tradition. | Reader access blocked. No new permission for printed tables, scans or code. |
| [Bangladesh civil explanation](https://teachers.gov.bd/blog/details/593283) and [contemporary reporting](https://bdnews24.com/lifestyle/bangladesh-reworks-bangla-calendar-to-match-national-days-with-west) | Existing reviewed rule, effective from the 2019 boundary. No new publication date claimed. | Independently implemented rules, no additional source material copied. |

The next missing consecutive comparison begins 21 April 2027. An eligible edition must cover both the local horizon and the applicable tithi folio. The 1949 appendix in the previous volume cannot be extrapolated. The current month and all remaining dates in 2026–2030 were processed locally. No gaps were filled by interpolation.

### Reproducibility and disagreements

Kolkata uses 22.5726° N, 88.3639° E, zero elevation, Asia/Kolkata. Civil-day attribution follows local midnight. The versioned generator samples the unrounded sunrise. It rounds event output to the nearest minute and retains absolute end instants across midnight. Both displayed horizon minutes must match exactly, paksha and sunrise tithi must be identical, and the same tithi end may differ by at most one minute. Existing records must reproduce exactly using their own method.

- v1 uses Astronomy Engine 2.1.19 rise/set with upper limb and standard near-horizon refraction. v2 searches solar altitude with 0.6117° refraction and distance-scaled 959.63 arcseconds at 1 AU. Changing the horizon can move sunrise across a tithi boundary. Neither method is substituted for the other in old records.
- The element probe uses Lahiri sidereal lunar longitude for nakshatra, the sidereal longitude sum for yoga and 6° elongation steps for karana. Re-running the probe on 88 approved days reproduced 264 of 264 local end minutes. Source comparison remains separate. The earlier PAC variable-ayanamsa ingress pilot supplies no general sankranti date or ritual window.
- The boundary experiment uses apparent solar longitude, 24.23329° calibration on 20 September 2026, 50.29 arcseconds per year and Kolkata mean midnight at UTC+05:53:27. Its 24 boundaries remain research candidates. The 1433 comparison differs from PAC in Srabon and Poush. A solar ingress is an instant and does not specify the convention assigning a calendar day. Drik, Surya Siddhanta, Gupta Press and Bishuddha Siddhanta must be evaluated separately.
- The existing Grahan 1.0.1 comparison uses v1. Of 393 dates from 4 December 2026 through 31 December 2027, exact sunrise agreed on 308, sunset on 298, sunrise tithi on 392 and comparable end within one minute on 392. All four matched on 235. Of 24 boundary days, 14 matched on all four. This checks astronomy on those days. It cannot confirm the month-start rule. No candidate values were added to the application.

### Observances and rites

The [festival review](../../VALIDATION_REPORT.md#step-d--festival-date-verification-2026-11-27) records Saraswati Puja in PAC entry 76 and Magha, Maha Shivaratri in entry 81 and Phalguna, and Poila Boishakh in the Math programme. The first is a Panchami observance. Shivaratri depends on the night criterion. The third follows a specified solar tradition and differs from Bangladesh's fixed 14 April. These approvals require the matching Kolkata day and the festival-specific date and source. Daytime sunrise tithi alone cannot establish night observance, a local exception or a ceremony time.

Thirteen of sixteen 2027 festival entries remain pending. No month is assigned to an undated event. The 2026 Durga page remains educational. Office closures stay separate. Marriage lacks a complete controlling rule and independent lagna verification. Annaprashan lacks matching same-tradition timing evidence. Griha Pravesh lacks an independent local benchmark. Upanayan lacks an applicable Kolkata rule and matching timed reference. No ritual window or personalized recommendation is approved.

## C3 · Public trust and checks

- Daily results identify the local day, region, status and method. The disclosure includes the reference, checked date and links to verification rules, coverage and corrections. A conflict has a distinct message in the calendar dialog and the daily view. A valid Bangladesh civil date can still be shown for that day.
- Unknown or ambiguous city, region and date inputs cannot silently publish fallback timings. Non-Kolkata selections and the civil widget do not emit Kolkata record lists. Static month pages retain an explicitly labelled separate Kolkata list. The festival widget identifies the region and links to evidence.
- The two local packages are checked immediately after their respective builds. The static audit verifies the approved observance set, social-image targets, binary fingerprints, feed, ICS, month lists, schema and unavailable routes. The brand-only share image and the civil PDF are unchanged. There is no separate calendar data API. Worker tests exercise holds, query isolation, invalid inputs, unsupported methods, local midnight and widgets. Browser tests follow the evidence and corrections links. Automated scans cannot establish full accessibility conformance.
- A public-source link identifies a comparison, with no institutional endorsement. The authority, authenticity and rights of a new reference still require human review.

## Reproduction and scheduled review

Run from the repository root with the existing Node 24 lockfile installation.

```sh
npm test
npm run check
node scripts/verify-builds.mjs
npm run test:e2e
WRITE_COVERAGE=1 npm test -- tests/coverage.test.ts
node scripts/validate-kolkata-scheduled.mjs 2027 /tmp/kolkata-2027.md
node scripts/check-kolkata-boundaries.mjs > /tmp/kolkata-boundaries.json
node scripts/cross-check-kolkata.mjs > /tmp/kolkata-cross-check.json
```

The ordinary date-scope command writes only a report. The scheduled workflow opts into `--stage`, which can append independently computed v2 records only after all checks pass for that row. It retains the monthly and October schedules. Validation runs never update either the reference manifest or lunar elements. Any failed release check blocks the job. The workflow records the separate publication outcome. No hosted action was dispatched during this phase.

Leave `validation/approved-kolkata-references.json` empty unless the exact inputs can be stored in a public repository. Never include a restricted table, private correspondence or a secret. A reviewed row requires all of the following.

1. Exact ISO date, `location=kolkata`, `region=west-bengal`, `timezone=Asia/Kolkata`, `status=REFERENCE_REVIEWED` and a valid `reviewedOn` no later than the run date.
2. Applicable PAC `source` and `horizonSource` URLs, a non-sensitive `referenceId` identifying the edition and page or folio, and `independent=true`. Only record this after reviewing an actual independent source. Candidate values and engine agreement cannot supply reference fields.
3. `reuse=comparison-only` for the reference, separate `publicStorage=cleared` and `outputReuse=cleared` attestations and a public-safe `clearanceId` identifying the rights review. No inference from a reachable URL.
4. Reviewed local sunrise and sunset in whole minutes, sunrise tithi paksha and number, and its end as a UTC minute with rollover preserved. Use only the applicable convention. A missing, invalid, duplicate, unlicensed, conflicting or mismatched row cannot approve its date.

Before packaging, the verifier checks every release row under its stored method. It checks historical rows against the original review assignments, and requires matching manifest evidence for later additions. Coverage and correction documentation must be revisited when approvals change.
