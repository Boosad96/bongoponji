# Phase F · Owner checklist for advertising readiness

**Decision on 14 December 2026 — keep advertising disabled.** No application was submitted. No publisher ID, ad code, consent platform, payment integration, affiliate program or ads.txt entry was added. No new service is required to run the site. There is no evidence of account eligibility, approval or income.

## Privacy and regional review before activation

The site serves Bengali readers in India, Bangladesh and potentially the diaspora. Calendar choice, language and selected city do not establish a visitor's legal jurisdiction. Treat unknown locations conservatively. The current stack has an existing analytics tag and browser-based preferences, but no verified consent-management platform. Do Not Track and Global Privacy Control checks alone cannot resolve consent requirements. Review the [current measurement behavior](MEASUREMENT.md) independently of the advertising decision.

| Audience | Owner review needed | Decision while unresolved |
| --- | --- | --- |
| India, including West Bengal | Verify current commencement dates and applicable obligations under the Digital Personal Data Protection Act and rules. Review clear Bengali notice, lawful processing, withdrawal and grievance mechanisms, child users and restrictions on tracking and targeted ads. | Keep ads off. Do not build profiles from birthday, location, religious or calendar activity. |
| Bangladesh | Check current data protection legislation, implementing rules, notices, consent, transfers to vendors abroad, rights requests, children and consumer advertising disclosures. Verify publisher and payout eligibility for the owner's actual residence. | Keep ads off pending local review and vendor assessment. |
| EEA, UK and Switzerland | Check current Google EU User Consent Policy and certified CMP requirements for AdSense, including applicable TCF integration. Assess storage access, analytics and personalized vs non-personalized advertising separately. Offer refusal and withdrawal where required. | Block requests until applicable requirements are met. Non-personalized ads may still use storage. |
| Other locations and diaspora | Review local privacy, minors, sale or sharing opt-outs, Global Privacy Control, advertising disclosures and publisher restrictions, including applicable US state rules. | Leave unreviewed audiences disabled. |

Obtain qualified review of actual territories, vendors, retention, cross-border transfers and age-related restrictions. Where prior consent is needed for analytics, gate the existing tag and local measurement queue before collection. No legal compliance or Google approval is asserted.

## Owner checks

- [ ] Verify publisher age, identity, site control, supported language and territory, account standing, payment and tax setup privately. Only the owner may authorize an application or account change.
- [ ] Review representative landing pages on phones and desktop. Require useful original Bengali material, readable calendars, working navigation, stable URLs, accurate sources and a clear correction channel. Review content rights. Keep thin, gated, unsupported and conflict pages free of advertising.
- [ ] Check About, Contact, Sources, Methodology, Corrections, Disclaimer, Terms and Privacy against actual operation. Explain vendors, cookies, purposes, data choices and withdrawal before any integration. Record the policy versions and review date.
- [ ] Verify that date-specific gates still hold. Keep civil rules separate from verified observances. Never present an ad as a festival date, auspicious time, result, system message or Download button.
- [ ] Resolve regional consent, platform and vendor requirements. Test first visit, refusal, acceptance, withdrawal, blocked storage and unsupported browsers. Confirm no requests where serving is prohibited. Review automatic ads and sensitive-interest personalization explicitly.
- [ ] Review the two optional end-of-content placements in `src/components/AdPlacement.astro`. Both flags default to false. They are limited to verified festival articles and eligible Gregorian calendar pages in the production-origin build. When active the layout reserves at least 280 px plus a Bengali advertisement label, with spacing above and below. Printing hides it. A flag alone cannot serve an ad.
- [ ] Before any separate integration, require an exact runtime apex and top-level check, applicable consent and an approved real slot. Fit creative sizes within reserved space. Test mobile layout shift, zoom, keyboard access, scrolling and accidental taps. Keep ads away from day cells, forms, menus, share and download controls. No sticky overlays, interstitials, incentives to click or paywalls. Never click live ads for testing.
- [ ] Keep baseline tests, development, review builds, alternate hosts, embeds, personal tools and offline pages free of ad scripts. Recheck performance and usability against the disabled baseline. Disable placements if they obscure content or disturb interactions.
- [ ] After explicit authorization and actual account assignment, obtain the precise ads.txt record from the publisher account. Verify the real publisher details, root URL and platform status before publishing any entry. Never copy a sample or another publisher's line.
- [ ] Record owner approval and a rollback decision separately. Monitor policy notices and invalid traffic. Approval, traffic and revenue remain uncertain.

## Affiliate and premium decisions

Defer festival materials, wedding supplies and printed calendar referrals. No confirmed program terms, geographic or language eligibility, permitted links, disclosure text, owner enrollment or payment setup were supplied. Any later proposal needs documented acceptance, an adjacent understandable Bengali commission disclosure, appropriate sponsored-link attributes, a clear distinction from verified information and a privacy review. No affiliate links, pixels or IDs are present. Personalized premium printables remain optional future work. Ordinary calendar and panjika use stays free.

## Official references for owner verification

The environment proxy returned HTTP 403 CONNECT errors for the attempted Google, Indian and Bangladeshi policy sources on 14 December 2026. These links are review starting points. Current wording, applicability and effective dates remain unconfirmed.

- [AdSense eligibility](https://support.google.com/adsense/answer/9724?hl=en), [program policies](https://support.google.com/adsense/answer/48182?hl=en) and [ads.txt guidance](https://support.google.com/adsense/answer/7532444?hl=en)
- [Google EU User Consent Policy](https://www.google.com/about/company/user-consent-policy/) and [CMP requirements](https://support.google.com/adsense/answer/13554116?hl=en)
- [India Ministry of Electronics and Information Technology](https://www.meity.gov.in/) and [Bangladesh Laws](https://bdlaws.minlaw.gov.bd/)
