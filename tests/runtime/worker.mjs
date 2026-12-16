import { checkMcp } from './check-mcp.mjs';
import mode from './build-mode.mjs';
import worker from './index.js';

function check(condition, message) {
  if (!condition) throw new Error(message);
}

export default {
  async test(_controller, env, ctx) {
    await checkMcp(worker, ctx, check);
    const origin = 'https://bongoponji.example';
    const request = path => worker.fetch(new Request(origin + path), env, ctx);
    const RealDate = Date;
    let instant = '2026-11-27T18:15:00Z';
    globalThis.Date = class extends RealDate {
      constructor(...args) { super(...(args.length ? args : [instant])); }
      static now() { return RealDate.parse(instant); }
    };
    const today = await request('/panjika/today/?city=dhaka');
    const tomorrow = await request('/panjika/tomorrow/?city=dhaka');
    const todayHtml = await today.text();
    const tomorrowHtml = await tomorrow.text();
    for (const response of [today,tomorrow]) {
      check(response.status === 200, 'daily route should return 200');
      check(response.headers.get('Cache-Control')?.includes('no-store'), 'dynamic dates must never be cached');
      check(response.headers.get('X-Content-Type-Options') === 'nosniff', 'dynamic headers should be present');
    }
    check(todayHtml.includes('Asia/Dhaka') && todayHtml.includes('স্থানীয় তথ্য নেই'), 'daily SSR should render timezone and verification state');
    check(!todayHtml.includes('<dt>সূর্যোদয়</dt>'), 'unreviewed horizon results must remain unavailable');
    const timestamp = html => Date.parse(/<time datetime="([^"]+)">/.exec(html)?.[1]);
    for (const path of ['/', '/panjika/today/', '/panjika/tomorrow/']) {
      const response = await request(path);
      const html = await response.text();
      check(response.status === 200 && html.includes('<html lang="bn"'), 'Missing Bengali HTML ' + path);
      check(html.includes('content="index,follow,max-image-preview:large"') === !mode.preview, 'Unexpected indexability ' + path);
      if (!mode.preview) {
        check(html.includes('rel="canonical" href="' + mode.origin + path + '"'), 'Wrong daily canonical ' + path);
        check(html.includes('property="og:url" content="' + mode.origin + path + '"'), 'Wrong OG URL ' + path);
      }
      check(html.includes('Asia/Kolkata') && html.includes('সূর্যোদয়ভিত্তিক দৃক্‌ গণনা'), 'Missing local context ' + path);
    }
    check(!todayHtml.includes('hreflang='), 'Filtered daily pages must not offer locale alternatives');
    check(todayHtml.match(/<meta name="description" content="([^"]+)"/)?.[1].includes('ঢাকা (Asia/Dhaka)'), 'Daily metadata must follow the selected city');
    const publicDay = await (await request('/panjika/today/')).text();
    if (!mode.preview) {
      check(publicDay.includes('property="og:image" content="' + mode.origin + '/cards/v1-2026-11-27-v1.jpg"'), 'approved day needs a versioned public image');
      check(todayHtml.includes('property="og:image" content="' + mode.origin + '/og-default.png"'), 'query variant must use the generic image');
    }
    const kolkata = await request('/panjika/today/?city=kolkata');
    const kolkataHtml = await kolkata.text();
    check(kolkataHtml.includes('সূর্যোদয়ের তিথি যাচাইকৃত') && kolkataHtml.includes('তৃতীয়া'), 'Kolkata sample should render with its provenance state');
    check(kolkataHtml.includes('সূর্যোদয়ের নক্ষত্র') && kolkataHtml.includes('আর্দ্রা') &&
      kolkataHtml.includes('সূর্যোদয়ের যোগ') && kolkataHtml.includes('সূর্যোদয়ের করণ'),
      'approved Kolkata elements should render on their exact date');
    check(!todayHtml.includes('সূর্যোদয়ের নক্ষত্র'), 'approved Kolkata elements must not leak into other regions');
    check(timestamp(kolkataHtml) === Date.parse('2026-11-27'), 'Kolkata date must stay on its local day');
    check(timestamp(todayHtml) === Date.parse('2026-11-28'), 'Dhaka date must roll over at local midnight');
    check(timestamp(tomorrowHtml) - timestamp(todayHtml) === 86400000, 'tomorrow must be the following local civil day');
    check((await request('/panchang/not-a-city/')).status === 404, 'unknown city must return 404');
    const home = await request('/?city=dhaka&month=2027-01');
    const homeHtml = await home.text();
    check(homeHtml.includes('জানুয়ারি ২০২৭'), 'homepage month navigation should work without JavaScript');
    const kolkataHomeHtml = await (await request('/')).text();
    check(kolkataHomeHtml.includes('পশ্চিমবঙ্গের বাংলা তারিখ প্রকাশের অনুমোদন অপেক্ষমাণ'), 'West Bengal date notice stays on the Kolkata homepage');
    check(kolkataHomeHtml.includes('কলকাতার তিথি') && kolkataHomeHtml.includes('নক্ষত্র'), 'Kolkata homepage should include verified panchang text');
    const schema = [...homeHtml.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
      .map(([, block]) => JSON.parse(block));
    const website = schema.find(block => block['@type'] === 'WebSite');
    check(website?.inLanguage === 'bn' && URL.canParse(website.url), 'homepage should serve valid WebSite markup');
    const publisher = schema.find(block => block['@type'] === 'Organization');
    check(publisher?.['@id'] === website.publisher['@id'], 'homepage schema should resolve its publisher');
    check(publisher?.email === 'hello@bongoponji.com' && publisher?.contactPoint?.email === 'hello@bongoponji.com', 'public contact should be the domain mailbox');
    check(publisher?.name === 'Bongoponji' && publisher?.alternateName === 'বঙ্গপঞ্জি', 'organization should keep both names');
    check(publisher?.sameAs?.length === 3 && !publisher.sameAs.some(url => /x\.com|twitter\.com/.test(url)), 'organization should not add an X profile');
    check(publisher.logo === new URL('/logo.png', website.url).href, 'organization should reference the packaged logo');
    check(homeHtml.includes('বাংলাদেশের সংশোধিত নাগরিক বর্ষপঞ্জি অনুসরণ করে'), 'homepage should answer with the published civil tradition');
    check(!homeHtml.includes('gmail.com'), 'homepage should not publish the old mailbox');
    const dated = await request('/panjika/today/?city=kolkata&date=2026-12-02');
    const datedHtml = await dated.text();
    check(datedHtml.includes('পূর্বফাল্গুনী'), 'expanded element data must appear on the checked date');
    const withheld = await request('/panjika/today/?city=kolkata&date=2026-12-04');
    check(!(await withheld.text()).includes('সূর্যোদয়ের নক্ষত্র'), 'withheld dates must omit sunrise elements');
    check(timestamp(datedHtml) === Date.parse('2026-12-02'), 'dated links must select the requested day');
    const invalid = await request('/panjika/today/?city=kolkata&date=2026-02-29');
    check(timestamp(await invalid.text()) === Date.parse('2026-11-27'), 'invalid dates must fall back to the local day');
    const withholdsTimings = html => !/<dl class="(?:solar|lunar|elements)"|<time datetime="[^"]+T|temporalCoverage|data-festival-countdown/.test(html);
    check(withholdsTimings(await (await request('/panjika/today/?date=2026-02-29')).text()), 'invalid query must not expose the fallback day timings');
    for (const date of ['2026-12-09','2027-01-31','2027-08-05']) {
      const held = await (await request('/panjika/today/?date=' + date)).text();
      check(held.includes('data-status="CONFLICT"') && held.includes('অমিল') && withholdsTimings(held), 'conflict leaked on ' + date);
    }
    for (const query of ['city=unknown','region=invalid','city=siliguri','city=dhaka','region=bangladesh','city=kolkata&city=dhaka']) {
      const html = await (await request('/panjika/today/?date=2027-01-01&' + query)).text();
      check(html.includes('data-status="UNSUPPORTED"') && withholdsTimings(html), 'unexpected local timings for ' + query);
    }
    for (const html of [homeHtml, await (await request('/widgets/embed/?mode=month')).text()]) {
      check(!html.includes('class="day-verified"'), 'civil-only view leaked Kolkata fields');
    }
    instant = '2026-12-04T00:00:00Z';
    const expiredSample = await request('/panjika/today/?city=kolkata');
    check((await expiredSample.text()).includes('প্রকাশ অপেক্ষমাণ'), 'expired sample must never be carried forward');
    const widget = await request('/widgets/embed/?mode=festival&festival=pohela-boishakh');
    check(widget.status === 200 && widget.headers.get('X-Robots-Tag') === 'noindex', 'widget must be noindexed');
    check(!widget.headers.has('X-Frame-Options'), 'widget must be embeddable');
    const embed = await widget.text();
    check(embed.includes('পয়লা বৈশাখ'), 'widget must show verified observance');
    check(!/googletagmanager|serviceWorker|localStorage/.test(embed), 'embeds must remain private');
    check(widget.headers.get('Cache-Control') === 'no-store', 'countdowns must never be cached');
    check(widget.headers.get('Referrer-Policy') === 'no-referrer', 'embeds must suppress referrers');
    const cleanToday = await request('/panjika/today/');
    const cleanTodayHtml = await cleanToday.text();
    check(!cleanTodayHtml.includes('/cards/'), 'pending dates must have no public day image');
    const robots = mode.preview ? 'content="noindex,follow"' : 'content="index,follow,max-image-preview:large"';
    check(cleanTodayHtml.includes(robots), 'today robots must match the build mode');
    check(cleanTodayHtml.includes('rel="canonical"') === !mode.preview, 'wrong canonical policy');
    if (mode.origin) check(website.url === mode.origin + '/', 'wrong Worker origin');
    if (mode.preview) check(!cleanTodayHtml.includes('googletagmanager.com'), 'preview must omit analytics');
    for (const tag of ['property="og:image"', 'name="twitter:image"']) {
      check(cleanTodayHtml.includes(tag) === !mode.preview, 'wrong social image policy');
    }
    check(cleanTodayHtml.includes('hello@bongoponji.com') && !cleanTodayHtml.includes('gmail.com'), 'today page should show the domain mailbox');
    check(todayHtml.includes('content="noindex,follow"'), 'query variants of today stay noindexed');
    const cleanTomorrow = await request('/panjika/tomorrow/');
    check((await cleanTomorrow.text()).includes(robots), 'tomorrow robots must match build mode');
    const unavailableWidget = await request('/widgets/embed/?mode=festival&festival=kali-puja');
    check((await unavailableWidget.text()).includes('যাচাইকৃত তারিখ পাওয়া যায়নি'), 'widget must withhold unverified observances');
    globalThis.Date = RealDate;
  },
};
