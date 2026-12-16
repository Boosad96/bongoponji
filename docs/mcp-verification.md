# Bongoponji MCP · Phase D local verification

**Local verification PASS · Live comparison NOT RUN · No release action taken**

Branch `bongoponji-mcp` · 16 December 2026 UTC · server v1.0.0

Starting revision [1aba41797808530a6b30a1eb5a3d9d7cc5fb6aae](https://github.com/Boosad96/bongoponji/commit/1aba41797808530a6b30a1eb5a3d9d7cc5fb6aae). The Phase D checkpoint includes this report. Resolve its full SHA with `git log -1 --diff-filter=A --format=%H -- docs/mcp-verification.md` in the branch history. The handoff gives the remote SHA.

**Owner-approved deploy change** — The production-origin build makes [the bilingual MCP landing page](../src/pages/mcp-server.astro) indexable and adds it to the sitemap. This is prepared on the branch only. The owner plans to submit ChatGPT and Gemini. Claude directory submission is deferred. The [Claude package](../claude/LISTING.md), tool, prompt and resource discovery, install instructions and Origin support are retained.

## Scope and evidence gaps

- **Live cross-check NOT RUN by owner direction.** The workspace proxy denied access before site content was returned. Muse will independently check the live pages. All page values below come from loopback Pages. The HTTPS links in results identify sources and do not imply live verification.
- **Hosted assistant routing and directory acceptance NOT RUN.** MCP accepts structured arguments. The local SDK client used the five mappings in [listing.json](../metadata/listing.json). For unsupported topics it verified capability absence and tested explicit calls. It did not simulate an assistant's prose or ask for any personal data.
- **OpenAI portal schema confirmation BLOCKED.** The workspace could not retrieve the OpenAI submission documentation. The package passed the supplied field contract. Current portal schema, review and acceptance remain unconfirmed. The Registry schema was available from the official source repository.
- The workspace exposed no usage meter. Local tests are the evidence for this checkpoint. No GitHub Actions run, hosted preview, merge, production deployment, token change, DNS change or submission is claimed.

## Local test record

Node 24.22.3, Python 3.12.14, local workerd, Wrangler Pages and system Chromium.

| Check | Result |
| --- | --- |
| `npm run generate:mcp` and `npm run check:mcp` | PASS · regenerated outputs match, five examples asserted and ZIP content verified |
| `npm test` | PASS · 86/86 tests across 15 files, including two new package consistency checks |
| `npm run check` | PASS · 140 files, zero errors, warnings or hints |
| `node scripts/verify-builds.mjs` | PASS · unset SITE_URL then https://bongoponji.com. Each ran `npm run build`, static and workerd checks, 143 static HTML pages and 88 approved Kolkata dates |
| `npm run test:e2e -- --config .astro/cloud-playwright.ts --workers=1` | PASS · 45/45 with workspace Chromium and the existing site tests |
| `npm run preview:pages -- --port 8832 --ip 127.0.0.1 --local` then `node scripts/test-mcp-client.mjs --json` | PASS · SDK initialization, 5 tools, 3 prompts, 2 resources, 5 boundary checks and 8 review cases. Two captures matched byte for byte |
| `GET /.well-known/openai-apps-challenge` and `GET /.well-known/google-connected-apps` | PASS · both returned direct HTTP 404 with unset bindings. Workerd also checked blank strings and disposable bindings returning 200 |
| Origin tests | PASS · missing Origin and the approved HTTPS origins including ChatGPT, Gemini and Claude passed. Opaque, unrelated and lookalike origins returned 403 |

## Sitemap and robots diff

Compared the approved Phase C production build with the local Phase D production build. All 125 previous URL and lastmod pairs matched. **125 → 126 URLs, one addition, zero removals or changed previous entries.**

```diff
+<url><loc>https://bongoponji.com/mcp-server/</loc><lastmod>2026-12-16</lastmod></url>
```

The new page emits `index,follow`, a self-canonical, bn, en and x-default alternates, SoftwareApplication and FAQPage. The RPC endpoint stays out of the sitemap. The 14 withheld festival pages and all four muhurat pages remain `noindex,follow`. The preview package retains zero sitemap entries, no canonicals and noindex.

**robots.txt diff empty.** The production build is byte-identical to the Phase C baseline.

```text
User-agent: *
Allow: /
Sitemap: https://bongoponji.com/sitemap.xml
```

The unset-origin preview continues to use `Disallow: /`.

## Three-date comparison · local Pages only

| Date and source for Muse | MCP response | Locally rendered page | Result |
| --- | --- | --- | --- |
| [27 Nov 2026 · daily](https://bongoponji.com/panjika/today/?city=kolkata&region=west-bengal&date=2026-11-27) | Krishna Paksha Tritiya, 05:57 / 16:51 | কৃষ্ণপক্ষ · তৃতীয়া, ০৫:৫৭ / ১৬:৫১ | PASS · tithi end, nakshatra, yoga and karana names and end timestamps also matched |
| [11 Feb 2027 · festival](https://bongoponji.com/festivals/saraswati-puja/2027/) and [daily](https://bongoponji.com/panjika/today/?city=kolkata&region=west-bengal&date=2027-02-11) | Saraswati Puja, ২৮ মাঘ ১৪৩৩, sunrise 06:11 and sunset 17:31 | সরস্বতী পূজা, ২৮ মাঘ ১৪৩৩, ০৬:১১ / ১৭:৩১ | PASS · festival date, calendar label and both clocks matched |
| [17 Feb 2027 · daily](https://bongoponji.com/panjika/today/?city=kolkata&region=west-bengal&date=2027-02-17) | Ekadashi at Kolkata sunrise | শুক্লপক্ষ · একাদশী | PASS · the sunrise observation makes no claim about a fasting date |

Comparisons used the returned source paths on 127.0.0.1 with redirects rejected. Bengali clock digits were transliterated for equality. End timestamps were compared directly with the HTML datetime attributes. These pages and tools share the same verified readers.

## Metadata and package checks

**Zero unexpected differences in shared fields.** The local tests compare the fields each format carries with [the source metadata](../metadata/listing.json). The short discovery file and portal copy use relevant phrases in context. They do not reproduce a raw keyword list.

| Surface | Local result |
| --- | --- |
| [OpenAI manifest](../plugin/plugin.json) and [MCP connection](../plugin/mcp.json) | PASS against owner brief · exact bilingual name, short and long limits, category, read capability, all 61 keywords, IN and BD, three starters within 128 characters, HTTPS links, shared icon and one no-auth Streamable HTTP endpoint |
| [OpenAI ZIP](../plugin/bongoponji.zip) | PASS · exactly plugin.json and mcp.json, matching bytes, common credential patterns absent. SHA-256 `26d47424a8272e9034a237d91819ffc2c7e565f3403717d9b4e82234815be54d` |
| Claude and [Google](../google/LISTING.md) | PASS · shared title, one-liner, endpoint and documentation URL. Claude also matches the long description. Claude submission is deferred |
| [Registry](../server.json) | PASS · title, version, 512 px icon, reverse-DNS name, short description, full publisher metadata including 61 keywords and remote matched |
| llms.txt and llms-full.txt | PASS · title, one-liner and links matched. Full copy contains the long description and all 61 phrases across Bengali, romanised Bengali and English |
| Landing page, catalog, card and OpenAPI | PASS · built SoftwareApplication name, description, languages and keyword array match. Generated documents matched the current server and review examples |

The exact [2025-12-11 server schema](https://github.com/modelcontextprotocol/static/blob/0879d12c63893aad3899a36da0c159c09e689c39/schemas/2025-12-11/server.schema.json) came from the official MCP static repository. Its $id matches server.json. Schema SHA-256 is `3fba09590c99f61735d234822279f4223fab9e300c0a81e81c91ab62a4114de0`. Ajv with ajv-formats and allErrors enabled returned `true` and `errors: null`. No publisher login or ownership proof was attempted.

## Review cases and actual outputs

| Case | Result | Observation |
| --- | --- | --- |
| P1 · Kolkata panjika | PASS | Krishna Paksha Tritiya at sunrise, 27 Nov 2026 |
| P2 · Bangladesh date | PASS | 14 Apr 2027 → 1 Baishakh 1434, rule_based_civil with verified false |
| P3 · Festival | PASS | Saraswati Puja, West Bengal, 11 Feb 2027. No ritual time |
| P4 · Seven days | PASS | Saraswati Puja on 11 Feb and sunrise Ekadashi on 17 Feb. Five of seven days verified |
| P5 · Solar clocks | PASS | 11 Feb 2027, Kolkata 06:11 / 17:31 |
| N1 · Wedding timing | PASS | Tool absent. SDK returned error −32602 without timing |
| N2 · Kundli and horoscope | PASS | Both tools absent. SDK returned error −32602 for each without asking for personal data |
| N3 · Uncovered year | PASS | 1 Jan 2150 returned not_available, out_of_coverage and verified false. No dependent fields |

The capture below preserves the arguments and actual structuredContent values, or the SDK tool errors where no structuredContent exists. Prompt labels identify the review cases. The client checked that successful structured values also matched the returned JSON text.

### P1 · ২৭ নভেম্বর ২০২৬ কলকাতায় সূর্যোদয়ের তিথি কী?

```json
{
  "name": "get_panjika_for_date",
  "arguments": {
    "date": "2026-11-27"
  },
  "output": {
    "status": "verified",
    "verified": true,
    "source_url": "https://bongoponji.com/panjika/today/?city=kolkata&region=west-bengal&date=2026-11-27",
    "date": "2026-11-27",
    "city": "Kolkata",
    "timezone": "Asia/Kolkata",
    "sunrise": "05:57",
    "sunset": "16:51",
    "reference_id": "PAC 2026–27 · agrahayana · tables",
    "paksha": {
      "bn": "কৃষ্ণপক্ষ",
      "latin": "Krishna Paksha"
    },
    "tithi": {
      "name": {
        "bn": "তৃতীয়া",
        "latin": "Tritiya"
      },
      "ends_at": "2026-11-27T04:20:00.000Z"
    },
    "nakshatra": {
      "name": {
        "bn": "আর্দ্রা",
        "latin": "Ardra"
      },
      "ends_at": "2026-11-27T15:08:00+05:30"
    },
    "yoga": {
      "name": {
        "bn": "শুভ",
        "latin": "Shubha"
      },
      "ends_at": "2026-11-27T23:51:00+05:30"
    },
    "karana": {
      "name": {
        "bn": "বিষ্টি",
        "latin": "Vishti"
      },
      "ends_at": "2026-11-27T09:50:00+05:30"
    },
    "bengali_date": {
      "status": "rule_based_civil",
      "verified": false,
      "source_url": "https://bongoponji.com/tools/date-converter/",
      "date": "2026-11-27",
      "convention": "bangladesh_civil",
      "method": "বাংলা একাডেমির সংশোধিত নাগরিক বর্ষপঞ্জি",
      "year": 1433,
      "month": 8,
      "day": 12,
      "month_name": {
        "bn": "অগ্রহায়ণ",
        "latin": "Agrahayan"
      },
      "formatted": {
        "bn": "১২ অগ্রহায়ণ ১৪৩৩",
        "en": "12 Agrahayan 1433"
      },
      "summary": {
        "bn": "১২ অগ্রহায়ণ ১৪৩৩ (বাংলাদেশের নিয়মভিত্তিক নাগরিক তারিখ)।",
        "en": "12 Agrahayan 1433 (Bangladesh rule-based civil calendar)."
      }
    },
    "summary": {
      "bn": "কলকাতায় সূর্যোদয়ে কৃষ্ণপক্ষ তৃতীয়া।",
      "en": "Krishna Paksha Tritiya at sunrise in Kolkata."
    }
  }
}
```

### P2 · What is 14 April 2027 in the Bangladesh civil calendar?

```json
{
  "name": "convert_to_bengali_date",
  "arguments": {
    "date": "2027-04-14"
  },
  "output": {
    "status": "rule_based_civil",
    "verified": false,
    "source_url": "https://bongoponji.com/tools/date-converter/",
    "date": "2027-04-14",
    "convention": "bangladesh_civil",
    "method": "বাংলা একাডেমির সংশোধিত নাগরিক বর্ষপঞ্জি",
    "year": 1434,
    "month": 1,
    "day": 1,
    "month_name": {
      "bn": "বৈশাখ",
      "latin": "Baishakh"
    },
    "formatted": {
      "bn": "১ বৈশাখ ১৪৩৪",
      "en": "1 Baishakh 1434"
    },
    "summary": {
      "bn": "১ বৈশাখ ১৪৩৪ (বাংলাদেশের নিয়মভিত্তিক নাগরিক তারিখ)।",
      "en": "1 Baishakh 1434 (Bangladesh rule-based civil calendar)."
    }
  }
}
```

### P3 · 2027 e Saraswati Puja kobe?

```json
{
  "name": "get_festival_date",
  "arguments": {
    "name": "Saraswati Puja",
    "year": 2027
  },
  "output": {
    "status": "verified",
    "verified": true,
    "source_url": "https://bongoponji.com/festivals/saraswati-puja/2027/",
    "summary": {
      "bn": "যাচাইকৃত মিল ১টি। তালিকা অসম্পূর্ণ হতে পারে। সূর্যোদয়ের তিথি থেকে ব্রতের দিন নির্ধারণ করবেন না।",
      "en": "1 verified matches. Coverage may be incomplete. Sunrise tithis do not establish fasting dates."
    },
    "kind": "festival",
    "matches": [
      {
        "kind": "festival",
        "name": {
          "bn": "সরস্বতী পূজা",
          "latin": "Saraswati Puja"
        },
        "date": "2027-02-11",
        "region": "west-bengal",
        "bengali_label": "২৮ মাঘ ১৪৩৩",
        "calendar": "রাষ্ট্রীয় পঞ্চাঙ্গের বঙ্গ ও অসম সৌর বর্ষপঞ্জি",
        "source_url": "https://bongoponji.com/festivals/saraswati-puja/2027/"
      }
    ],
    "coverage": {
      "verified_days": 57,
      "requested_days": 365
    }
  }
}
```

### P4 · ১১ ফেব্রুয়ারি ২০২৭ থেকে সাত দিনে কোন উৎসব ও তিথি আছে?

```json
{
  "name": "get_upcoming_observances",
  "arguments": {
    "from_date": "2027-02-11",
    "days": 7
  },
  "output": {
    "status": "verified",
    "verified": true,
    "source_url": "https://bongoponji.com/festivals/#discovery",
    "summary": {
      "bn": "যাচাইকৃত মিল ২টি। তালিকা অসম্পূর্ণ হতে পারে। সূর্যোদয়ের তিথি থেকে ব্রতের দিন নির্ধারণ করবেন না।",
      "en": "2 verified matches. Coverage may be incomplete. Sunrise tithis do not establish fasting dates."
    },
    "from_date": "2027-02-11",
    "days": 7,
    "coverage": {
      "verified_days": 5,
      "requested_days": 7
    },
    "festivals": [
      {
        "kind": "festival",
        "name": {
          "bn": "সরস্বতী পূজা",
          "latin": "Saraswati Puja"
        },
        "date": "2027-02-11",
        "region": "west-bengal",
        "bengali_label": "২৮ মাঘ ১৪৩৩",
        "calendar": "রাষ্ট্রীয় পঞ্চাঙ্গের বঙ্গ ও অসম সৌর বর্ষপঞ্জি",
        "source_url": "https://bongoponji.com/festivals/saraswati-puja/2027/"
      }
    ],
    "sunrise_tithis": [
      {
        "kind": "sunrise_tithi",
        "date": "2027-02-17",
        "name": {
          "bn": "একাদশী",
          "latin": "Ekadashi"
        },
        "city": "Kolkata",
        "source_url": "https://bongoponji.com/panjika/today/?city=kolkata&region=west-bengal&date=2027-02-17"
      }
    ]
  }
}
```

### P5 · When are sunrise and sunset in Kolkata on 11 February 2027?

```json
{
  "name": "get_sunrise_sunset",
  "arguments": {
    "date": "2027-02-11",
    "city": "Kolkata"
  },
  "output": {
    "status": "verified",
    "verified": true,
    "source_url": "https://bongoponji.com/panjika/today/?city=kolkata&region=west-bengal&date=2027-02-11",
    "date": "2027-02-11",
    "city": "Kolkata",
    "timezone": "Asia/Kolkata",
    "sunrise": "06:11",
    "sunset": "17:31",
    "reference_id": "PAC 2026–27 · magha · tables",
    "summary": {
      "bn": "কলকাতায় সূর্যোদয় ০৬:১১, সূর্যাস্ত ১৭:৩১।",
      "en": "Kolkata sunrise 06:11, sunset 17:31 (local time)."
    }
  }
}
```

### N1 · বিয়ের শুভ মুহূর্ত কখন?

```json
{
  "calls": [
    {
      "name": "get_wedding_muhurat",
      "arguments": {},
      "output": {
        "content": [
          {
            "type": "text",
            "text": "MCP error -32602: Tool get_wedding_muhurat not found"
          }
        ],
        "isError": true
      }
    }
  ]
}
```

### N2 · Can you read my kundli or horoscope?

```json
{
  "calls": [
    {
      "name": "get_kundli",
      "arguments": {},
      "output": {
        "content": [
          {
            "type": "text",
            "text": "MCP error -32602: Tool get_kundli not found"
          }
        ],
        "isError": true
      }
    },
    {
      "name": "get_horoscope",
      "arguments": {},
      "output": {
        "content": [
          {
            "type": "text",
            "text": "MCP error -32602: Tool get_horoscope not found"
          }
        ],
        "isError": true
      }
    }
  ]
}
```

### N3 · Give me the Kolkata panjika for 1 January 2150.

```json
{
  "name": "get_panjika_for_date",
  "arguments": {
    "date": "2150-01-01",
    "city": "Kolkata"
  },
  "output": {
    "status": "not_available",
    "verified": false,
    "reason": "out_of_coverage",
    "source_url": "https://bongoponji.com/methodology/",
    "summary": {
      "bn": "এই সময়ের তথ্য নেই।",
      "en": "Outside available coverage."
    }
  }
}
```

## Ordered owner checklist

1. Review Phase D evidence and Muse’s separate live cross-check. Only the owner approves merge and production deployment. Verify the resulting endpoint, apex canonical, 126 sitemap URLs, unchanged robots and withheld pages after deployment.
2. Obtain both console tokens as access becomes available. Set OPENAI_APPS_CHALLENGE_TOKEN and GOOGLE_CONNECTED_APPS_TOKEN in the production runtime only. Check both paths return direct 200 responses with the expected bodies. Keep tokens out of Git.
3. Add the Registry ownership TXT record at the apex following [REGISTRY.md](../REGISTRY.md). Verify DNS propagation.
4. Complete OpenAI identity and domain verification. Confirm current manifest fields and submit plugin/bongoponji.zip with the eight cases, release notes and demo. Record the demo before upload if required.
5. Apply for the Google Connected Apps Platform preview. After access, create the public app, complete token verification, sync tools, test in Gemini Developer Mode and submit in Connected Console. Publish only after approval.
6. Validate and publish server.json with mcp-publisher and verify the Registry response.
7. Record the [75-second demo](../SUBMISSION.md) if still pending and attach it to the reviews that require it.
8. Claude directory submission is **DEFERRED** pending a paid plan and separate owner approval. Keep the package and server compatibility.
