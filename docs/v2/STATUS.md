# Phase B checkpoint · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · started at `2f53b8ada5955c52ff0be667db36db7ac97225f3`.

| Scope | Result |
| --- | --- |
| B1 | [Design system and inventory](DESIGN_SYSTEM.md). Shared shell, navigation, icon set, tokens, local branding and Organization logo. |
| B2 | City-local date, daily evidence, compact calendar, quick tools, verified countdowns and upcoming civil month starts in Daily and Month. |
| B3 | Daily navigation, calendar controls, festival actions, converter, birthday and age results, pending and missing pages, widget timezone. [96 viewport comparisons](phase-b/viewports.csv) and [36 screenshots](phase-b/). |

## Phase B verification

Ran the two build modes and checks listed below. Both builds passed. The production-mode static audit checked 125 sitemap entries and 142 pages. The preview checked zero entries and 142 pages. The packaged Worker passed. The static checker now compares the calendar hub list with all 88 approved days and checks the three conflict holds. Logo assertions now require the packaged asset.

`npm test` passed 37 tests. `npm run check` returned zero diagnostics on 84 files. `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs --workers=1` passed 19 tests using the local Chromium adapter and example-origin server, including eight new cases in `tests/browser/experience.spec.ts`.

Replayed the [187 entries](ROUTE_INVENTORY.csv) against both local Pages builds. The path sets matched exactly. Only content size, rendered text length and link counts changed in the comparison. All 125 eligible paths kept HTTP 200 and their apex canonicals. Missing path and unknown city probes retained 404. The existing direct `/404` resource remains noindex with no canonical. No deployment or production probe.

**Next session** — Verify the PR head with `gh pr view 7 --json headRefOid,headRefName,state`. Phase C requires separate instruction. Physical-device and assistive technology checks remain open. Phase A's public access blockers and duplicate alias are unchanged.

---

# Phase A checkpoint · 14 December 2026 UTC

Branch `bongoponji-v2` · [PR #7](https://github.com/Boosad96/bongoponji/pull/7) · Phase A started at `38e07a6a5668bd140e3ad8340b7f448e665c2d46`.

| Work | Result | Evidence |
| --- | --- | --- |
| A1 repository and local builds | PASS | [Baseline](BASELINE_AUDIT.md), [187-row inventory](ROUTE_INVENTORY.csv), [preservation decisions](SEO_PROTECTION_PLAN.md) |
| A1 public checks | BLOCKED | Proxy denied CONNECT to apex, www and Pages. Use the prior live baseline. Duplicate alias remains open. |
| A2 design and measurement | Captured, issues open | [96 viewport checks](VIEWPORTS.csv), [108 screenshots](screenshots/), [48 mobile lab runs](PERFORMANCE.md). Serious inline-link findings and very dense grids require follow-up. |
| A3 search and competitors | BLOCKED for fresh data | [Owner export guide](GSC_EXPORT_GUIDE.md), [empty CSV](SEARCH_EVIDENCE.csv), [historical review and access record](COMPETITOR_AUDIT.md). No authorized Google reports or reachable competitor pages. |

## Local verification

From the repository root with the existing lockfile installation and Astro telemetry disabled, ran the following checks. Wrangler 4.168.0 copies each build to a separate temporary directory. Keep each preview process in its own shell for comparisons.

```sh
npm test
npm run check
npm run build  # SITE_URL unset
node scripts/check-static.mjs --preview
SITE_URL=https://bongoponji.com npm run build
node scripts/check-static.mjs
node scripts/test-worker.mjs
npm run preview:pages -- --port 8789
# In another shell with SITE_URL unset
npm run build
node scripts/check-static.mjs --preview
npm run preview:pages -- --port 8790
```

37/37 unit tests, zero Astro diagnostics across 79 files, both preview audits (0 entries / 142 pages), apex audit (125 / 142) and packaged workerd test passed. The browser suite used the existing example-origin dev service on port 4321 and the cloud environment's local Playwright adapter for system Chromium. `npm run test:e2e -- --config node_modules/bongoponji-cloud.config.mjs` passed 11/11. The adapter lives outside tracked source. On a standard installation use the README's Playwright setup. These functional tests do not clear the separate axe findings.

For later review, compare the inventory against newly packaged responses before changing route policy. Store private exports separately. Only audit documentation and screenshots changed in this phase, plus the root progress, limitations and handoff entries. No release or account changes.
