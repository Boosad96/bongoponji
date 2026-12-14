import worker from './index.js';

function check(condition, message) {
  if (!condition) throw new Error(message);
}

export default {
  async test(_controller, env, ctx) {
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
    check(todayHtml.includes('Asia/Dhaka') && todayHtml.includes('প্রকাশ অপেক্ষমাণ'), 'daily SSR should render timezone and verification state');
    check(!todayHtml.includes('<dt>সূর্যোদয়</dt>'), 'unreviewed horizon results must remain unavailable');
    const timestamp = html => Date.parse(/<time datetime="([^"]+)">/.exec(html)?.[1]);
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
    instant = '2026-12-04T00:00:00Z';
    const expiredSample = await request('/panjika/today/?city=kolkata');
    check((await expiredSample.text()).includes('প্রকাশ অপেক্ষমাণ'), 'expired sample must never be carried forward');
    const widget = await request('/widgets/embed/?mode=festival&festival=pohela-boishakh');
    check(widget.status === 200 && widget.headers.get('X-Robots-Tag') === 'noindex', 'widget must be noindexed');
    check(!widget.headers.has('X-Frame-Options'), 'widget must be embeddable');
    check((await widget.text()).includes('পয়লা বৈশাখ'), 'widget must show verified observance');
    const cleanToday = await request('/panjika/today/');
    const cleanTodayHtml = await cleanToday.text();
    check(cleanTodayHtml.includes('content="index,follow"'), 'clean today page should be indexable');
    check(cleanTodayHtml.includes('property="og:image"') && cleanTodayHtml.includes('name="twitter:image"'), 'clean today page should share an image');
    check(cleanTodayHtml.includes('hello@bongoponji.com') && !cleanTodayHtml.includes('gmail.com'), 'today page should show the domain mailbox');
    check(todayHtml.includes('content="noindex,follow"'), 'query variants of today stay noindexed');
    const cleanTomorrow = await request('/panjika/tomorrow/');
    check((await cleanTomorrow.text()).includes('content="index,follow"'), 'clean tomorrow page should be indexable');
    const unavailableWidget = await request('/widgets/embed/?mode=festival&festival=kali-puja');
    check((await unavailableWidget.text()).includes('যাচাইকৃত তারিখ পাওয়া যায়নি'), 'widget must withhold unverified observances');
    globalThis.Date = RealDate;
  },
};
