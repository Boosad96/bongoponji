# Bongoponji 2.0 handoff

## Phase 0 · 2026-12-14

Created `bongoponji-v2` from the verified tip of `Boosad96/bongoponji` on
`main` at `f5631ff386ce075c471a49c3d6d17dd69e80d442`. The working tree
was clean. This checkpoint changes only `HANDOFF.md`. No application tests,
builds, live audit or deployment were performed in Phase 0.

**Known baseline from the previous run** (supplied by the owner, not rechecked here)

- All 125 live sitemap URLs returned HTTP 200 with canonicals on `https://bongoponji.com`.
- The `www` redirect to the apex preserved the path and query string.
- The production alias `bongoponji.pages.dev` still served duplicate content.

Older launch notes describe earlier states. Use this baseline for Phase A and
record any differences with dated evidence. Keep the duplicate alias open for
review without changing Cloudflare settings.

## Execution plan

The phased plan v2 overrides Master Prompt §10. Work alone, one phase per
session, on `bongoponji-v2` only. Update this file, commit and push after
each phase. Report the SHA and PR link, then stop. If a push or PR fails,
stop immediately and report the exact error. Verify the remote checkpoint on
GitHub before the next phase. Never push to `main`, merge or deploy.

| Phase | Scope |
| --- | --- |
| 0 | Record the starting point and rules, push the checkpoint and open a PR against `main`. |
| A · §2 | Protect URLs and SEO, document the baseline, design, performance and search evidence. |
| B · §3 | Build the Bengali-first design system and improve the core page templates. |
| C · §4 | Review calendar evidence, regional methods, coverage and publication gates. |
| D · §5 | Improve Utility Studio, search, downloads, sharing and other growth features. |
| E · §6 | Verify technical SEO, AEO, GEO, structured data and content eligibility. |
| F · §7 | Review analytics, privacy, measurement and monetisation readiness. |
| G · §8 | Test functionality, accessibility, security and performance. Record release gate results. |
| H · §9 | Deliver the final evidence, unresolved work and owner-only release and rollback steps. |

**Next session** — Verify the Phase 0 branch and PR on GitHub. Resume Phase A
only with both prompts and this handoff. Do not repeat the baseline from scratch.

## Hard rules from Master Prompt §1

1. Before editing, inspect the working tree and history. Read `AGENTS.md`,
   `README.md`, `PROGRESS.md`, `KNOWN_LIMITATIONS.md`, `VALIDATION_REPORT.md`,
   `SEO_REPORT.md`, `LAUNCH_CHECKLIST.md`, package scripts, CI workflows and
   deployment configuration. Resolve discrepancies using current code and live
   evidence. Protect unrelated changes. Never reset or force-push.
2. Keep Astro, TypeScript, Tailwind, Cloudflare Pages/Workers, Astronomy Engine,
   Vitest and Playwright. Confirm versions and compatibility before changes.
   Preserve `package-lock.json` and use `npm ci` for reproducible installs.
3. Make small, coherent feature-branch commits. Preserve existing URLs,
   canonicals, redirects, Search Console verification and production Analytics.
   Keep previews noindexed. Changes to DNS, Cloudflare, Search Console,
   monetisation accounts or secrets require explicit owner authorisation.
4. Use free services only. Prefer static output, existing Workers, local
   processing and original or open-source assets. Avoid paid APIs, hosting,
   subscriptions, premium licences and unnecessary backends. Verify current
   official quotas and document limits, costs and a free alternative if exceeded.
5. Never invent sources, Panchang or muhurat data, festival dates, ritual times,
   astronomy, search volumes, reviews, metrics, test results or release outcomes.
   Keep VERIFIED, RULE-BASED CIVIL, PENDING, CONFLICT, UNSUPPORTED and independently
   validated calculations distinct. Preserve provenance, method versions and
   approved values. Keep civil rules, astronomy and observances separate.
   Never substitute Bangladesh civil dates for West Bengal solar dates.
   Require independent date-specific evidence and reuse clearance. Never bypass
   publication gates or relax tolerances. Keep exact Kolkata sunrise and sunset
   minutes, identical sunrise tithi and at most one minute of tithi-end difference.
   Hold 2026-12-09, 2027-01-31 and 2027-08-05.
6. Verify rights before reusing text, scans, calendars, branding, imagery or
   datasets. Public access alone confers no reuse rights. Document licences
   and attribution. Never commit keys, OAuth credentials, personal data,
   private Search Console exports or restricted source tables.
7. Proceed independently with safe, reversible work within the active phase.
   Record precise blockers for missing access, credentials, references, licences
   or owner actions. Continue independent tasks subject to the push/PR stop
   rule. Never use fake data to pass a gate or present placeholders as finished.
8. At implementation milestones update `PROGRESS.md` and `docs/v2/STATUS.md`
   with changed files, actual checks, blockers and the next command or task.
   Maintain `KNOWN_LIMITATIONS.md` per `AGENTS.md`. Run `npm test`,
   `npm run check` and `npm run build` for each releasable milestone.
