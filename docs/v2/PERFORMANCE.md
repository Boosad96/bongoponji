# Mobile lab baseline · 14 December 2026

[Initial 24 observations](LIGHTHOUSE.csv) · [Repeat 24 observations](LIGHTHOUSE_REPEAT.csv)

The initial set overlapped other browser and inventory work. The repeat set used the same package after those tests ended. Use the repeat medians for comparisons and keep the initial results for context. All measurements are local production-like lab observations. Dev-server performance, live production lab and field Core Web Vitals were **NOT RUN**. These scores exclude the cost of Analytics and the public network. TBT is a blocking diagnostic, not field INP.

## Repeat medians

Three navigations per URL, median of each column separately. P, A, BP and SEO are Lighthouse performance, accessibility, best practices and search scores. Transfer sizes are first-party bytes from the network-requests audit including protocol overhead. HTML includes inline scripts. JS and CSS count separately requested resources only. Two fonts contribute roughly 134,400 bytes per page. The CSV also records decoded HTML bytes, exact route and UTC per observation.

| Sample | Initial P | Repeat P / A / BP / SEO | LCP ms | CLS | TBT ms | Total B | HTML B | JS B | CSS B |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 100 | 100 / 100 / 100 / 100 | 781 | 0 | 64 | 148606 | 6093 | 1801 | 5180 |
| Today | 100 | 100 / 100 / 100 / 100 | 782 | 0.00022 | 17 | 144312 | 3592 | 0 | 5180 |
| Year 2027 | 86 | 92 / 96 / 100 / 100 | 789 | 0.00017 | 351 | 150548 | 8019 | 1801 | 5180 |
| January 2027 | 100 | 100 / 96 / 100 / 100 | 787 | 0.00008 | 22 | 147119 | 4593 | 1801 | 5180 |
| Converter | 100 | 100 / 96 / 100 / 100 | 776 | 0 | 1 | 148147 | 3626 | 3796 | 5180 |
| Birthday | 100 | 100 / 100 / 100 / 100 | 777 | 0.05575 | 0 | 147774 | 2979 | 4067 | 5180 |
| Saraswati Puja | 100 | 100 / 100 / 100 / 100 | 776 | 0.00004 | 0 | 146271 | 3458 | 2088 | 5180 |
| Held date | 95 | 100 / 100 / 100 / 69 | 1932 | 0.00022 | 25 | 143803 | 3103 | 0 | 5180 |

The annual calendar had 70,897 decoded HTML bytes and 198–472 ms TBT in the repeat set. Prioritize profiling layout and rendering of the twelve grids before adding interaction. The birthday tool had the highest repeat CLS. Check form and font shifts before making changes. The held date's low SEO score reflects intentional noindex. Keep that protection. Its LCP varied from an initial median of 809 ms to 1,932 ms in the repeat. No code changed between runs, so these differences are not evidence of improvement or regression.

## Reproduction

1. Use the apex build and local Pages command in [STATUS](STATUS.md). Confirm the apex sitemap before timing. Use the paths from the CSV in order. Daily here is the clean today route, while the screenshot uses a fixed verified date.
2. Run Lighthouse 13.6.0 with Chromium 156.0.8078.79 headless. Use default mobile simulation (150 ms RTT, 1,638.4 Kbps throughput, 4× CPU slowdown), default storage reset and one browser per set. Run sequentially and avoid concurrent tests. Tools were installed in a temporary directory outside the repository.
3. Equivalent CLI for one observation, with Lighthouse on PATH and the browser available locally. Repeat three times per path with unique output files. Never commit the raw reports.

```sh
CHROME_PATH=/usr/bin/chromium lighthouse http://127.0.0.1:8789/ \
  --only-categories=performance,accessibility,best-practices,seo \
  --blocked-url-patterns='*googletagmanager.com*,*google-analytics.com*' \
  --chrome-flags='--headless --disable-dev-shm-usage --disable-background-networking' \
  --output=json --output-path=/tmp/home-1.json
```

The measurements used the Node API with blockedUrlPatterns set to the two separate wildcard patterns above. Check the final path, runtime errors and request list before extracting scores. For a later comparison use matching throttling, host, routes and browser version. Measure live traffic separately when authorized and accessible.
