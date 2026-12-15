# A3 · Owner search and analytics evidence

**2026-12-14 · NOT RUN** for 7, 28 and 90 days in both Search Console and GA4. No authorized reports, property connection or exports were available. The [empty template](SEARCH_EVIDENCE.csv) is for aggregate analysis. Keep filled copies and raw files outside this public repository. Do not share passwords, tokens, identifiers of individual users, birth dates or sensitive queries.

## Collect comparable windows

1. In the verified bongoponji.com Search Console property open Performance → Search results. Select Web. Choose the latest complete reporting day, excluding incomplete days. Record the property scope, export time, reporting timezone, filters and last complete day.
2. For each of 7, 28 and 90 complete days compare with the immediately preceding equal-length window. Keep filters fixed. If the site lacks history, record available dates and mark the comparison unavailable. Note weekday mix, festival season and launch effects. Do not extrapolate a partial window.
3. Enable clicks, impressions, average CTR and average position. Export totals and separate Queries, Pages, Devices, Countries and Dates tables. To study a query/page pairing, filter a specific query or page first and export its counterpart. Do not join independent aggregate tabs as if they were paired observations. Record filters, row limits, omitted anonymized queries and any export truncation.
4. In the owner-authorized GA4 property use Reports → Acquisition → Traffic acquisition and Engagement → Landing page. Match date windows, note the property's timezone and filter to the production hostname and Google organic sessions when comparing to Search Console. Export aggregate landing pages, sessions, engaged sessions, users and recorded event counts where available. Keep sessions distinct from search clicks. Never infer successful ingestion from the presence of a tag.
5. Work privately from a copy of the CSV header. Use one row per source, window, dimension and segment. Record current and previous dates separately. Use a safe query category or sanitized landing path, remove private parameters and suppress sensitive small groups. Use blank values for unavailable measures. Record real zero only when observed. Never publish raw query text or exports.

## Interpret without overclaiming

- Tag brand spellings such as Bongoponji and বঙ্গপঞ্জি separately from generic queries. Classify Bengali script, Romanized Bengali, English and mixed/uncertain intent by review. Compare India and Bangladesh, mobile and desktop separately when supported.
- Review high-impression pages with low CTR relative to similar positions and devices, queries near page one, multiple landing pages for one intent and region mismatches. Check query-filtered landing pages before proposing title or navigation changes. Avoid changes based on a handful of impressions.
- Compute aggregate CTR from clicks divided by impressions, leaving zero denominators blank. Use the reported average position for each filtered set. Compare CTR in percentage points. Treat seasonality, reporting lag and privacy thresholds as limitations.
- Document only authorized, safe aggregate findings with their windows and limitations. GA4 and GSC claims remain unavailable until measured.
