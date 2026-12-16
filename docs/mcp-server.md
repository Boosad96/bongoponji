# Bongoponji MCP · Phase B review

Branch `bongoponji-mcp` follows the [approved Phase A audit](mcp-audit.md) at `fa43302b2b4020e2cfda81e48a251cf7e9a566d7`. This checkpoint covers the local Pages package. Owner and Muse review comes before Phase C.

## Server and routing

Use the official MCP TypeScript SDK 1.32.2 with its Web Standard Streamable HTTP transport. It runs under the site's existing workerd compatibility settings and passed a loopback SDK client check. [Pages packaging](../scripts/package-pages.mjs) bundles the server separately with esbuild. Only a valid method and origin on `/mcp` trigger the import. The [entry wrapper](../src/mcp/routes.mjs) handles three exact paths ahead of Astro's trailing-slash policy and delegates every other route unchanged. These endpoints require the Pages build. Astro's development server alone does not serve them.

- `POST /mcp` is public, stateless JSON-RPC with JSON responses. No accounts, OAuth, sessions or standalone SSE stream. Clients advertise both `application/json` and `text/event-stream`. GET returns 405. A supplied Origin must match the request origin. The SDK enforces a 64 KiB request limit.
- `GET /.well-known/google-connected-apps` returns HTTP 200 with a single JSON field `token` from the runtime string `GOOGLE_CONNECTED_APPS_TOKEN`.
- `GET /.well-known/openai-apps-challenge` returns HTTP 200 with the plain text of `OPENAI_APPS_CHALLENGE_TOKEN`.
- Both bindings are optional. Missing, empty and whitespace-only values return 404. No redirects. All three responses use `no-store` and `noindex`. Only deterministic public projections are reused, never request IDs, verification responses or user input. Verification values are public when configured. Keep the real values out of version control.
- [Shared metadata](../metadata/listing.json) supplies the server identity, icon and Bengali-first instructions. OpenAI, Claude and Google Gemini are listing targets. No listing or submission is part of this checkpoint.

## Data boundary

All tools advertise `readOnlyHint: true`, `destructiveHint: false` and `openWorldHint: false`. Each reads only the following local sources. No network lookup or persistent write occurs.

| Tool | Closed data source and limit |
| --- | --- |
| `get_panjika_for_date` | Site daily evidence and separately approved elements. Kolkata only. Original end timestamps retain offsets. Bangladesh civil companion dates have their own status. |
| `get_sunrise_sunset` | Two solar fields from the same approved Kolkata record with a dated page citation. |
| `convert_to_bengali_date` | Bounded Bangladesh civil converter by default. Successful conversions report `rule_based_civil` and `verified: false`. West Bengal solar stays unavailable. |
| `get_festival_date` | Approved event and eligible page, or the site's sunrise tithi index for a named phase. Held events return the site's pending and traditional-belief notice without dates or times. |
| `get_upcoming_observances` | Same two public sets, separated and sorted, over 1–31 days inclusive. Coverage counts verified sunrise days. Gaps prevent claims of completeness. |

The three prompts route to these tools. The festival resource shares the same eligible projection. The month resource uses the site's ordered names and slugs. [Transliterations](../src/mcp/names.ts) carry no event dates. Check their spellings during owner review. The [tests](../tests/mcp.test.ts) compare the publications with the site readers, exercise the three conflict holds and separate the Bangladesh civil new year on 14 April 2027 from the West Bengal festival on 15 April. No wedding tool, worship times or inferred fasting dates.

## Local verification

Run `npm ci`, `npm run check`, `npm test`, `node scripts/verify-builds.mjs`, `npm audit --omit=dev --audit-level=high` and `npm run test:e2e` with Chromium installed. The two-build script checks the unset-origin preview before the HTTPS apex build. Each runs static checks and [workerd tests](../tests/runtime/check-mcp.mjs) with randomly generated test bindings and unset cases.

After building, start `npm run preview:pages -- --port 8832 --ip 127.0.0.1 --local`. In a second terminal run `node scripts/test-mcp-client.mjs`. This uses the official SDK client on loopback with redirects rejected. No external service or real token is required.

Local results are recorded in [PROGRESS.md](../PROGRESS.md). Hosted verification, directory acceptance and production rate limits remain untested. No Cloudflare settings change is required for local review.
