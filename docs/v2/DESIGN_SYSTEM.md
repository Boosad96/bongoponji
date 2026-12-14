# Phase B · Bengali calendar design and usability

14 December 2026 · [Phase A audit](BASELINE_AUDIT.md) · [Measured comparison](phase-b/viewports.csv)

## Reading the calendar

The first answer is the selected city's local date, weekday and zone. The regional calendar is a separate choice. Bangladesh civil dates follow the existing revised rules. West Bengal solar dates retain their publication warning. The badge in the daily summary describes that panel only. Kolkata timings still require approved daily and element records. Sunrise tithi and end times include the local day and month so a reader can see a rollover. Conflict days have an explicit explanation.

In the month view the first number is Gregorian. The smaller second number, when shown, is the Bangladesh civil day. A dot identifies available Kolkata details. A star identifies a verified festival, also linked below the table. Selecting a day opens a native dialog with its date, available evidence and a link to the existing daily query. Tab enters each month once. Arrow keys move by day or week, Enter opens the dialog and Escape returns to the date. The HTML table, observance links and expandable list of approved days work without JavaScript.

The homepage marker uses the selected city's zone. The published civil tables and civil month widget use Dhaka. Kolkata determines the West Bengal festival countdown. Browser tests freeze time at 18:15 UTC on 27 November 2026, when the local dates in Kolkata and Dhaka differ. The homepage offers month arrows only inside 2026–2030. Old direct month queries through 2099 remain readable with their original canonical and noindex behavior.

## Foundations and component inventory

- `src/styles/site.css` defines light and dark surface, text, field, border, accent, status and focus colors. Maroon and warm ivory anchor the light theme. Dark green surfaces use light text, peach links and gold accents. Inline links keep their underlines. Spacing, heading scale, width, radius, shadow and transition duration use shared custom properties. Movement requires the no-preference motion setting.
- The local Noto Sans Bengali Variable and Latin subsets come from the existing Fontsource package, © 2025 The Noto Project Authors, SIL OFL 1.1. See [NOTICE](../../NOTICE.md) and the package LICENSE. The converter retains its optional-display font family. All core labels are text.
- The calendar and lotus mark in `public/favicon.svg`, line icons and alpona in `public/alpona.svg` are original artwork created for this project. The mark accompanies the live Bengali wordmark. ICO, 180px Apple, 192px app and 512px Organization PNG assets derive from the same mark. No additional service, library or remote image was introduced.

| Component | Responsibilities |
| --- | --- |
| Layout, Navigation, Icon | Skip link, landmarks, breadcrumbs, Bengali wordmark, desktop links, mobile disclosure, saved theme, keyboard search dialog, footer and line icons |
| Daily | Date hero, city and method selectors, date picker, day links, status, evidence disclosure, quick tools, verified countdowns, coming civil months and correction link |
| Month, CalendarControls, CalendarNotes | Table and day buttons, day dialog, approved HTML list, current month, annual and monthly navigation, print, holidays and regional guidance |
| Shared CSS | Buttons, focus rings, pill links with current state for year navigation, notices, empty states, status badges, cards and responsive grids |
| Converter, Birthday, ToolResult | Local calculation, examples, validation, live result, copy with selection fallback and reset |
| FestivalActions and the shared page template | Regional banner, date source, context, FAQ disclosure, related festivals, Kolkata countdown, existing verified calendar feed and share dialog |
| 404 and pending templates | Bengali explanation and paths to working alternatives |

## Before and after

| View | Phase A | Phase B |
| --- | --- | --- |
| [January, 320px](screenshots/month-grid-light-320.jpg) | 2,417px high with narrow stacks of text | [397px high](phase-b/month-grid-light-320.jpg), an 84% reduction. Day buttons measure approximately 44 × 48px. |
| [Annual view, 1440px](screenshots/year-grid-dark-1440.jpg) | January took 1,640px | [400px](phase-b/year-grid-dark-1440.jpg) with the full verified list available below |
| [Home, 320px](screenshots/home-light-320.jpg) | Intro pushed daily values below the fold | [Date and available timings visible](phase-b/home-light-320.jpg) |
| [Held day, 390px](screenshots/held-dark-390.jpg) | Generic verification notice | [Explains the disagreement](phase-b/held-dark-390.jpg) without publishing timings |
| [Converter, 320px](screenshots/converter-light-320.jpg) | Repeated coverage text before input | [First form moves up](phase-b/converter-light-320.jpg), with rule details available separately |
| [Festival, 390px](screenshots/festival-dark-390.jpg) | Date in article | [Date, region and actions together](phase-b/festival-dark-390.jpg) |

The [36 saved captures](phase-b/) have matching filenames in [Phase A](screenshots/). The CSV includes all 96 combinations. Local Chromium with Playwright used bn-IN, Asia/Kolkata, reduced motion, both system themes and blocked external requests. Widths were 320, 360, 390, 768, 1024 and 1440 CSS pixels. The first three used 844px height and the others 1000px. Across all samples, checks found no document overflow, visible content clipped by hidden overflow, active animations or measured targets below 44px. Screen-reader-only text was excluded from clipping counts.

At 390px, undersized targets fell from 40/48 to 0/89 on home and from 48/50 to 0/425 on the annual view. The counts include links and form controls with nonzero layout dimensions, excluding the skip link. The new dates are buttons. A separate 320px pass over 175 titled HTML responses included disclosure summaries and found no undersized targets or page overflow.

axe-core 4.14.1 with WCAG 2.0/2.1 A and AA tags found no violations at 390 and 1440 across eight routes and both themes. Phase A had serious inline-link findings in 12 of those 32 scans. Four additional 320px scans covered open search, menu, day and share states. Local print-to-PDF produced files for the 2027 year, January and Baishakh 1433. Physical devices, assistive technology and printed paper remain untested. These local checks cannot establish full WCAG conformance.
