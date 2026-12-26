# AdSense low-value-content audit — 26 Dec 2026

Rejection: "Low value content" (site not ready to show ads). Do NOT request
review until the fixes below are deployed and indexed.

## Live audit (26 Dec 2026)
- Sitemap: 127 URLs. 105 (83%) are templated calendar pages
  (2026-2030 Gregorian years/months + Bengali years 1433-1435 months).
  Only ~22 URLs are editorial/tool/festival/trust pages.
- Word counts (visible text): home 1,371; today 368; tomorrow 297;
  calendar hub 2,824 (mostly tables); year page 2,757 (tables);
  month page 373-914 (tables + boilerplate); Bengali month 444;
  festivals hub 954; festivals/2027 165; festival page ~300;
  methodology 843; sources 559; about 280; contact 135; privacy 448;
  holidays/2027 198; tools ~286.
- Trust pages exist and are linked in footer: about, contact, privacy,
  terms, disclaimer, sources, methodology, corrections. Navigation is
  clear (home, panjika, calendar, festivals, converter + search).
- Unique value is real but buried: IMD/RKM verification gate, withheld
  unverified days, WB vs Bangladesh separation, coverage transparency.
  A reviewer landing on month pages sees near-identical tables.
- Traffic signals: indexed and crawled within ~1 day (search check
  26 Dec); no public traffic volume data. Site is young (~1 month of
  public history) — "consistent presence / genuine user interest" is
  part of the rejection wording, so time + traffic matter, not only text.

## Root cause hypothesis
Programmatic calendar pages dominate the indexable surface; explanatory
editorial content is thin outside methodology/sources. To a reviewer this
reads as a generated calendar with little original value, despite the
verification work behind it.

## Implemented on branch adsense-content-depth
- New /guides/ hub + 4 original Bengali guides (tithi, nakshatra,
  Bengali calendar systems, how to read/verify the panjika), each
  ~500-590 visible words with FAQ schema, no festival dates, no muhurat.
- Guides added to sitemap routes, llms.txt, primary nav and footer.
- Tests 89/89, astro check clean, build complete.

## Still needed before reapplying
1. Merge + deploy (owner call), submit guides in Search Console, wait
   for indexing.
2. Consider noindex for far-future templated months (2029-2030,
   Bengali 1435) to cut thin-page ratio — owner SEO decision, not done.
3. Add 4-6 more guides over 2-3 weeks (panchang five limbs, sankranti,
   Ekadashi/Purnima-Amavasya explainers without dates, printed panjika
   traditions, festival verification explainers).
4. Grow genuine traffic (Facebook page posts linking guides, search
   impressions trend) for at least 2-4 weeks.
5. Then request review once. Repeated immediate re-requests without
   material change risk a longer lockout.
