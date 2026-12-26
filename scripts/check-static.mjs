import sharp from 'sharp';
import listing from '../metadata/listing.json' with { type: 'json' };
import { createHash } from 'node:crypto';
import { conflictDates } from '../src/lib/kolkata-policy.mjs';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../dist/client/',import.meta.url).pathname;
const verifiedFestivalDates = new Map([
  ['/festivals/pohela-boishakh/2027/', '2027-04-15'],
  ['/festivals/saraswati-puja/2027/', '2027-02-11'],
  ['/festivals/shivaratri/2027/', '2027-03-06'],
]);
const cards = await readdir(join(root, 'cards'));
const festivalAssets = [...verifiedFestivalDates].map(([path, date]) => `v1-${path.split('/')[2]}-${date}.jpg`);

for (const name of cards) {
  const day = name.match(/^v1-(\d{4}-\d{2}-\d{2})-v[12]\.jpg$/)?.[1];
  assert.ok(day ? !conflictDates.includes(day) : festivalAssets.includes(name), name);
  const { width, height, format } = await sharp(join(root, 'cards', name)).metadata();
  assert.deepEqual([width, height, format], [1200, 630, 'jpeg']);
  assert.ok((await readFile(join(root, 'cards', name))).length < 120000);
}
const openFestivals = new Set([
  '/festivals/', '/festivals/2026/', '/festivals/2027/',
  ...verifiedFestivalDates.keys(),
]);
const dynamicPaths = new Set(['/panjika/today/', '/panjika/tomorrow/']);
// Festival dates are calendar dates, not attendable events. No page may emit schema.org Event or an Event subtype.
const eventTypeNames = new Set(['Event','BusinessEvent','ChildrensEvent','ComedyEvent','CourseInstance','DanceEvent','DeliveryEvent','EducationEvent','EventSeries','ExhibitionEvent','Festival','FoodEvent','Hackathon','LiteraryEvent','MusicEvent','PublicationEvent','SaleEvent','ScreeningEvent','SocialEvent','SportsEvent','TheaterEvent','VisualArtsEvent']);
const hasEventType = value => {
  if (Array.isArray(value)) return value.some(hasEventType);
  if (!value || typeof value !== 'object') return false;
  const types = Array.isArray(value['@type']) ? value['@type'] : [value['@type']];
  if (types.some(type => eventTypeNames.has(type))) return true;
  return Object.values(value).some(hasEventType);
};
const schemaBlocks = html => [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
  .map(([, contents]) => JSON.parse(contents));
const guideFaqPaths = new Set([
  '/guides/tithi/', '/guides/nakshatra/',
  '/guides/bengali-calendar-systems/', '/guides/how-to-read-panjika/',
]);
const preview = process.argv.includes('--preview');
const robots = await readFile(join(root,'robots.txt'),'utf8');
const sitemap = await readFile(join(root,'sitemap.xml'),'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>new URL(match[1]));
if (preview) {
  assert.equal(locs.length,0,'Review builds must have an empty sitemap.');
  assert.equal(robots,'User-agent: *\nDisallow: /\n','Review builds must block crawling.');
} else {
  assert.equal(locs.length, 132);
  assert.ok(locs.some(url => url.pathname === '/mcp-server/'));
  assert.ok(locs.some(url => url.pathname === '/panchang-reddit/'));
  assert.ok(locs.some(url => url.pathname === '/guides/'));
  for (const guidePath of guideFaqPaths) {
    assert.ok(locs.some(url => url.pathname === guidePath), `${guidePath} missing from sitemap`);
  }
  const origin = locs[0].origin;
  if (process.env.SITE_URL) assert.equal(origin, process.env.SITE_URL, 'Wrong static build origin');
  assert.equal(robots,`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  const today = new Date().toISOString().slice(0, 10);
  const mods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(match => match[1]);
  assert.equal((sitemap.match(/<url>/g) ?? []).length, locs.length, 'Empty sitemap entry');
  assert.equal(mods.length, locs.length, 'Every sitemap URL needs a lastmod date.');
  for (const mod of mods) {
    assert.match(mod, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(mod <= today, `${mod} is after the build date`);
  }
  for (const url of locs) {
    assert.equal(url.origin,origin);
    assert.ok(url.protocol === 'https:' && url.pathname.endsWith('/') && !url.search && !url.hash, url.href);
    assert.equal(url.href, origin + url.pathname);
    assert.ok(!/^\/(?:festivals|muhurat)\//.test(url.pathname) || openFestivals.has(url.pathname),'Pending observances must stay out of the sitemap.');
  }
  assert.ok(dynamicPaths.size === 2 && locs.some(url => url.pathname === '/panjika/today/') && locs.some(url => url.pathname === '/panjika/tomorrow/'));
  assert.ok(!locs.some(url => url.pathname === '/muhurat/marriage/2027/'));
}
assert.equal(new Set(locs.map(url=>url.href)).size,locs.length);
for (const url of locs) {
  if (url.pathname === '/' || dynamicPaths.has(url.pathname)) continue;
  const html = await readFile(join(root,url.pathname,'index.html'),'utf8');
  assert.ok(html.includes('content="index,follow,max-image-preview:large"'));
  assert.ok(html.includes(`rel="canonical" href="${url.href}"`), url.href);
  if (!preview) {
    assert.ok(html.includes('property="og:image"'), `${url.pathname} needs an og:image`);
    assert.ok(html.includes('name="twitter:image"'), `${url.pathname} needs a twitter:image`);
  }
}
const files = await readdir(root,{recursive:true});
// These reviewed brand-only and civil-only binaries cannot be parsed as HTML.
for (const [asset, checksum] of [
  ['og-default.png', 'cffdfc41d23fd89332040b62d76efc02280f8b0959e871bac9cd1b32b75f1eb0'],
  ['downloads/bangladesh-calendar-2027.pdf', '3187430af96d6c5919a6fcc609f1425293db48f7bc74a39857f74fae434d666f'],
]) {
  const hash = createHash('sha256').update(await readFile(join(root,asset))).digest('hex');
  assert.equal(hash, checksum, `Review changed ${asset} for unapproved data before updating its fingerprint`);
}
for (const file of files) {
  assert.doesNotMatch(file, /approved-kolkata-references|daily\.v1\.json|verified-elements\.json/);
  if (!file.startsWith('_astro/') || !file.endsWith('.js')) continue;
  assert.doesNotMatch(await readFile(join(root,file),'utf8'), /PENDING_VERIFICATION|REFERENCE_REVIEWED|research-sidereal|drik-sunrise-tithi/);
}
const paths = new Set(files.filter(file=>file.endsWith('/index.html')).map(file=>`/${file.slice(0,-10)}`));
for (const path of ['/','/today/','/panjika/today/','/panjika/tomorrow/','/panchang/kolkata/','/widgets/']) paths.add(path);
const titles = new Set();
const descriptions = new Set();
const allowedTypes = new Set(['BreadcrumbList', 'WebPage', 'FAQPage', 'WebApplication', 'ItemList']);
const converter = await readFile(join(root,'tools/date-converter/index.html'),'utf8');
assert.ok(!converter.includes('2026-04-15'), 'Uncleared PAC data must stay out of the converter bundle.');
for (const file of files.filter(file=>file.endsWith('/index.html'))) {
  const html = await readFile(join(root,file),'utf8');
  for (const [,href] of html.matchAll(/href="(\/[^?#"]+\/)"/g)) assert.ok(paths.has(href),`${file} links to missing ${href}`);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title),`Missing or duplicate title in ${file}`);
  titles.add(title);
  const path = `/${file.slice(0,-10)}`;
  const mcp = path === '/mcp-server/';
  const privateTool = ['/tools/age-calculator/', '/tools/bengali-birthday/', '/tools/date-converter/'].includes(path);
  assert.equal((html.match(/data-ga4="G-WYKF4P7K3L"/g) ?? []).length, preview || privateTool ? 0 : 1, path);
  assert.equal(html.includes('name="bongoponji-measurement"'), !preview, path);
  assert.doesNotMatch(html, /googletagmanager\.com|adsbygoogle|doubleclick\.net|data-ad-placement/i, path);
  const publisher = '<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>';
  assert.equal(html.split(publisher).length, 2, path);
  assert.ok(html.indexOf(publisher) < html.indexOf('</head>'), path);
  assert.match(html, /<div google-favorites-btn data-label="source"><\/div>\s*<a href="mailto:/, path);
  if (privateTool) {
    assert.doesNotMatch(html.replace(publisher, ''), /googletagmanager|google-analytics|dataLayer|<script[^>]+src="https?:/i, path);
    assert.ok(html.includes('name="referrer" content="no-referrer"'), path);
    assert.doesNotMatch(html, /<form(?![^>]*method="dialog")/i, path);
  }
  assert.match(html, /<html lang="bn"/);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, path);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description?.trim() && !descriptions.has(description), 'Empty or duplicate description ' + path);
  descriptions.add(description);
  const listed = locs.some(url => url.pathname === path);
  assert.equal(html.includes('content="index,follow,max-image-preview:large"'), listed, path);
  assert.equal((html.match(/rel="canonical"/g) ?? []).length, preview ? 0 : 1, path);
  assert.equal((html.match(/hreflang="/g) ?? []).length, listed ? (mcp ? 3 : 2) : 0, path);
  if (!preview) {
    const canonical = new URL(path, locs[0]).href;
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`), path);
    assert.ok(html.includes(`property="og:url" content="${canonical}"`), path);
    for (const locale of mcp ? ['bn','en','x-default'] : ['bn','x-default']) {
      assert.equal(html.includes(`hreflang="${locale}" href="${canonical}"`), listed, path);
    }
    for (const tag of ['property="og:image:alt"', 'name="twitter:image:alt"']) {
      assert.ok(html.includes(tag + ' content="'), path);
    }
  }
  const structuredData = schemaBlocks(html);
  assert.equal(structuredData.length, (html.match(/application\/ld\+json/g) ?? []).length);
  assert.ok(structuredData.every(block => allowedTypes.has(block['@type']) || (mcp && block['@type'] === 'SoftwareApplication')), path);
  assert.equal(structuredData.filter(block => block['@type'] === 'FAQPage').length, Number(mcp || path === '/methodology/' || path === '/panchang-reddit/' || guideFaqPaths.has(path)));
  const app = structuredData.find(block => block['@type'] === 'WebApplication');
  assert.equal(!!app, !preview && path === '/tools/date-converter/');
  if (app) {
    assert.equal(app.url, locs[0].origin + path);
    assert.equal(app.description, description);
    assert.ok(!app.offers && !app.aggregateRating && !app.review);
  }
  const list = structuredData.find(block => block['@type'] === 'ItemList');
  assert.equal(!!list, path === '/holidays/2027/');
  if (list) {
    assert.deepEqual(list.itemListElement.map(item => new URL(item.url).pathname).sort(), [...verifiedFestivalDates.keys()].sort());
    list.itemListElement.forEach((item, i) => {
      assert.equal(item.position, i + 1);
      assert.ok(html.includes(`href="${new URL(item.url).pathname}"`));
    });
  }
  assert.ok(!structuredData.some(hasEventType), `${file} must not emit Event markup`);
  assert.ok(structuredData.every(block => block['@context'] === 'https://schema.org'));
  for (const [,image] of html.matchAll(/(?:property="og:image"|name="twitter:image") content="([^"]+)"/g)) {
    const date = verifiedFestivalDates.get(path);
    const expected = date ? `/cards/v1-${path.split('/')[2]}-${date}.jpg` : '/og-default.png';
    assert.equal(image, new URL(expected, locs[0]?.origin).href);
  }
  for (const held of conflictDates) {
    assert.ok(!html.includes(`data-date="${held}"`) && !html.includes(`datetime="${held}T`), file);
    assert.ok(!JSON.stringify(structuredData).includes(held), file);
  }
  const date = verifiedFestivalDates.get(path);
  if (!openFestivals.has(path) && /^(festivals|muhurat)\//.test(file)) {
    assert.doesNotMatch(html, /id="share-festival"|data-festival-countdown|<time datetime=/, path);
  }
  if (date) {
    const pageSchema = structuredData.find(block => block['@type'] === 'WebPage');
    assert.equal(pageSchema?.temporalCoverage, date);
    assert.ok(pageSchema.citation.startsWith('https://') && html.includes(`href="${pageSchema.citation}"`));
    assert.equal(pageSchema.spatialCoverage.name, 'পশ্চিমবঙ্গ');
    assert.equal(pageSchema?.url, new URL(path, preview ? 'https://bongoponji.com' : locs[0].origin).href);
    assert.ok(html.includes(`datetime="${date}"`));
  } else if (path === '/festivals/durga-puja/2026/') {
    assert.ok(html.includes('content="noindex,follow"'));
    assert.ok(!html.includes('2026-10-17') && !html.includes('2026-10-21'));
    assert.ok(structuredData.every(block => block['@type'] !== 'Event' && !('temporalCoverage' in block)));
  } else {
    assert.ok(structuredData.every(block => !('temporalCoverage' in block) && block['@type'] !== 'Event'));
  }
  if (mcp) {
    assert.equal(listed, !preview);
    const software = structuredData.filter(block => block['@type'] === 'SoftwareApplication');
    assert.equal(software.length, 1);
    assert.deepEqual(software[0].inLanguage, ['bn', 'en']);
    assert.equal(software[0].name, listing.serverInfo.title);
    assert.equal(description, listing.oneLiner);
    assert.equal(software[0].description, description);
    assert.deepEqual(software[0].keywords, Object.values(listing.keywords).flat());
    assert.ok(html.includes('gemini mcp add --transport http bongoponji https://bongoponji.com/mcp'));
  }
  if (mcp || path === '/methodology/' || guideFaqPaths.has(path)) {
    const faq = structuredData.find(block => block['@type'] === 'FAQPage');
    assert.ok(faq?.mainEntity?.length >= (guideFaqPaths.has(path) ? 3 : 4), path + ' needs a visible FAQ');
    const content = html.replace(/ data-astro-cid-[a-z0-9]+/g, '');
    for (const question of faq.mainEntity) {
      assert.equal(question['@type'], 'Question');
      assert.equal(question.acceptedAnswer['@type'], 'Answer');
      assert.ok(content.includes(`<h3>${question.name}</h3>`));
      assert.ok(question.acceptedAnswer.text && content.includes(`<p>${question.acceptedAnswer.text}</p>`));
    }
  }
  for (const block of structuredData) {
    if (block['@type'] !== 'BreadcrumbList') continue;
    assert.ok(block.itemListElement?.length >= 2);
    assert.equal(new URL(block.itemListElement.at(-1).item.url).pathname, path);
    for (const [index, item] of block.itemListElement.entries()) {
      assert.equal(item.position, index + 1);
      assert.ok(paths.has(new URL(item.item.url).pathname));
      assert.equal(typeof item.name, 'string');
      assert.ok(item.name.trim(), `${path} has an unnamed breadcrumb`);
      assert.ok(item.item?.name?.trim(), `${path} has an unnamed breadcrumb target`);
    }
  }
  assert.ok(!html.includes('gmail.com'), `${file} still publishes the old mailbox`);
  if (verifiedFestivalDates.has(path)) {
    assert.ok(html.includes('যাচাইয়ের তারিখ'));
    assert.equal(locs.some(url => url.pathname === path), !preview);
  }
  if (preview || ((file.startsWith('festivals/') || file.startsWith('muhurat/')) && !openFestivals.has(path))) {
    assert.ok(html.includes('content="noindex,follow"'), `${file} must be noindexed`);
  }
  if (preview) assert.ok(!html.includes('rel="canonical"'), `${file} must omit the canonical in review builds`);
}
for (let year = 2026; year <= 2030; year++) {
  for (const month of ['', 'january/', 'february/', 'march/', 'april/', 'may/', 'june/',
    'july/', 'august/', 'september/', 'october/', 'november/', 'december/']) {
    const path = `/calendar/${year}/${month}`;
    assert.ok(paths.has(path), `Missing civil calendar page ${path}`);
    assert.equal(locs.some(url => url.pathname === path), !preview);
  }
}
const notFoundPath = files.includes('404.html') ? '404.html' : '404/index.html';
const notFound = await readFile(join(root, notFoundPath), 'utf8');
assert.ok(notFound.includes('content="noindex,follow"'), '404 must be noindex');
assert.ok(!notFound.includes('rel="canonical"'), '404 must not canonicalize');
assert.ok(!notFound.includes('gmail.com'));
const logo = await sharp(join(root, 'logo.png')).metadata();
assert.deepEqual([logo.width, logo.height], [512, 512]);
for (const asset of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'og-default.png']) {
  await readFile(join(root, asset));
}
const contact = await readFile(join(root, 'contact/index.html'), 'utf8');
assert.ok(contact.includes('hello@bongoponji.com'));
assert.equal(contact.includes('rel="manifest"'), !preview);
assert.equal(contact.includes('serviceWorker.register'), !preview);
const manifest = JSON.parse(await readFile(join(root, 'manifest.webmanifest'), 'utf8'));
assert.deepEqual([manifest.start_url, manifest.scope, manifest.display], ['/', '/', 'standalone']);
assert.ok(manifest.icons.some(icon => icon.purpose === 'maskable' && icon.sizes === '512x512'));
for (const icon of manifest.icons) {
  const {width, height, format, hasAlpha} = await sharp(join(root, icon.src)).metadata();
  assert.equal(icon.sizes, width + 'x' + height);
  assert.equal(icon.type, 'image/' + format);
  if (icon.purpose === 'maskable') assert.equal(hasAlpha, false);
}
assert.ok((await readFile(join(root, 'sw.js'), 'utf8')).includes('bongoponji-offline-'));
const ics = await readFile(join(root, 'holidays/west-bengal.ics'), 'utf8');
for (const date of ['20270211', '20270306', '20270415']) assert.ok(ics.includes(`DTSTART;VALUE=DATE:${date}`), date);
assert.equal(ics.split('BEGIN:VEVENT').length - 1, 3);
assert.ok(!ics.includes('20261017') && !/DTSTART:\d{8}T/.test(ics));
assert.ok(!sitemap.includes('.ics') && !sitemap.includes('feed.xml'));
const panjika = await readFile(join(root, 'panjika/kolkata.ics'), 'utf8');
assert.ok(panjika.startsWith('BEGIN:VCALENDAR\r\n') && panjika.endsWith('END:VCALENDAR\r\n'));
const routes = JSON.parse(await readFile(join(root, '_routes.json'), 'utf8'));
assert.ok(routes.exclude.includes('/panjika/kolkata.ics'), 'Serve the static feed outside the daily Worker');
const feed = await readFile(join(root, 'feed.xml'), 'utf8');
assert.ok(feed.includes('<feed xmlns="http://www.w3.org/2005/Atom">'));
assert.ok(feed.includes('সরস্বতী পূজা') && feed.includes('মহাশিবরাত্রি') && feed.includes('পয়লা বৈশাখ'));
assert.ok(!feed.includes('durga-puja'));
const feedLinks = [...feed.matchAll(/<entry>.*?<link href="([^"]+)"/g)]
  .map(([,link]) => new URL(link, 'https://bongoponji.com').pathname);
assert.deepEqual(feedLinks.sort(), [...verifiedFestivalDates.keys(), ...(preview ? [] : ['/holidays/2027/'])].sort());
for (const date of conflictDates) {
  assert.ok(!feed.includes(date) && !ics.includes(date) && !ics.includes(date.replaceAll('-', '')));
}
const holidayPage = await readFile(join(root, 'holidays/2027/index.html'), 'utf8');
assert.ok(holidayPage.includes('পূর্ণ ছুটির তালিকা নয়'));
if (!preview) assert.ok(holidayPage.includes('hreflang="bn"'));
assert.ok(!holidayPage.includes('2026-10-17'));
const disclaimer = await readFile(join(root, 'disclaimer/index.html'), 'utf8');
assert.ok(disclaimer.includes('দাবিত্যাগ') && disclaimer.includes('content="index,follow,max-image-preview:large"') !== preview);
function dayCell(html, iso) {
  const match = html.match(new RegExp(`<td>\\s*<time datetime="${iso}"[^>]*>[\\s\\S]*?</td>`));
  assert.ok(match, `Missing day cell for ${iso}`);
  // The compact grid and the accessible list share the same civil date.
  const record = html.match(new RegExp(`<li class="day-verified" data-date="${iso}">[\\s\\S]*?</li>`));
  return match[0] + (record?.[0] ?? '');
}
const count = (html, word) => html.split(word).length - 1;
const november = await readFile(join(root, 'calendar/2026/november/index.html'), 'utf8');
const december = await readFile(join(root, 'calendar/2026/december/index.html'), 'utf8');
const september = await readFile(join(root, 'calendar/2026/september/index.html'), 'utf8');
const year2027 = await readFile(join(root, 'calendar/2027/index.html'), 'utf8');
const hub = await readFile(join(root, 'calendar/index.html'), 'utf8');
// Every approved Kolkata date must survive in the readable, server-rendered list.
const daily = JSON.parse(await readFile(new URL('../src/data/daily.v1.json', import.meta.url), 'utf8'));
const approvedDays = daily.records.filter(row => row.status === 'VERIFIED' && row.location === 'kolkata'
  && row.region === 'west-bengal' && row.value?.tithi).map(row => row.date).sort();
const listedDays = html => [...html.matchAll(/<li class="day-verified" data-date="([^"]+)">/g)].map(match => match[1]).sort();
assert.deepEqual(listedDays(hub), approvedDays);
const discovery = await readFile(join(root, 'festivals/index.html'), 'utf8');
assert.deepEqual([...discovery.matchAll(/data-iso="([^"]+)"/g)].map(m => m[1]), approvedDays);
const discovered = [...discovery.matchAll(/<li data-iso="([^"]+)"[^>]*>(.*?)<\/li>/gs)]
  .flatMap(([, date, row]) => [...row.matchAll(/data-event="([^"]+)"/g)].map(([,slug]) => [`/festivals/${slug}/2027/`, date]));
assert.deepEqual(discovered.sort(), [...verifiedFestivalDates].sort());
const dayAssets = daily.records.filter(row => approvedDays.includes(row.date) && row.location === 'kolkata')
  .map(row => `v1-${row.date}-${row.method.split('-').at(-1)}.jpg`);
assert.deepEqual(cards.sort(), [...dayAssets, ...festivalAssets].sort());
assert.deepEqual(listedDays(year2027), approvedDays.filter(date => date.startsWith('2027-')));
for (const date of conflictDates) {
  assert.ok(!listedDays(hub).includes(date), `Conflict date ${date} must stay withheld`);
}
const april = await readFile(join(root, 'calendar/2027/april/index.html'), 'utf8');
assert.ok(dayCell(november, '2026-11-29').includes('তিথি') && dayCell(november, '2026-11-29').includes('নক্ষত্র') && dayCell(november, '2026-11-29').includes('পুষ্যা') && dayCell(november, '2026-11-29').includes('ষষ্ঠী'), '29 November must render its verified panchang');
assert.ok(!dayCell(november, '2026-11-26').includes('তিথি'), '26 November stays outside the gate');
assert.ok(dayCell(december, '2026-12-02').includes('পূর্বফাল্গুনী') && dayCell(december, '2026-12-02').includes('তিথি'));
assert.ok(!dayCell(december, '2026-12-09').includes('নক্ষত্র') && !dayCell(december, '2026-12-04').includes('তিথি'), 'withheld December dates stay blank');
assert.equal(count(september, 'তিথি'), 0);
assert.equal(count(september, 'নক্ষত্র'), 0);
assert.ok(!september.includes('class="day-verified"'));
assert.ok(count(year2027, 'তিথি') > 0 && count(year2027, 'নক্ষত্র') > 0 && year2027.includes('পুষ্যা'));
assert.ok(count(hub, 'তিথি') > 0 && count(hub, 'নক্ষত্র') > 0);
assert.ok(dayCell(april, '2027-04-15').includes('পুষ্যা') && !dayCell(april, '2027-04-21').includes('তিথি'));
const saraswati = await readFile(join(root, 'festivals/saraswati-puja/2027/index.html'), 'utf8');
const shivaratri = await readFile(join(root, 'festivals/shivaratri/2027/index.html'), 'utf8');
const pohela = await readFile(join(root, 'festivals/pohela-boishakh/2027/index.html'), 'utf8');
assert.ok(saraswati.includes('২৮ মাঘ ১৪৩৩') && saraswati.includes('পূজার মুহূর্ত বা শুভ ঘড়ি নেই'));
assert.ok(shivaratri.includes('২১ ফাল্গুন ১৪৩৩') && shivaratri.includes('রাতজাগরণের ঘড়ি বা মুহূর্ত দেওয়া হয়নি'));
assert.ok(pohela.includes('১ বৈশাখ ১৪৩৪') && pohela.includes('অনুষ্ঠানের ঘড়ি নেই'));
const converterPage = await readFile(join(root, 'tools/date-converter/index.html'), 'utf8');
assert.ok(converterPage.includes('গ্রেগরিয়ান তারিখকে বাংলা তারিখে'));
const headers = await readFile(join(root, '_headers'), 'utf8');
assert.match(headers, /Strict-Transport-Security:\s*max-age=31536000;\s*includeSubDomains/);
const llms = await readFile(join(root, 'llms.txt'), 'utf8');
assert.ok(llms.includes('https://bongoponji.com/tools/bengali-birthday/'));
assert.ok(llms.includes('https://bongoponji.com/festivals/shivaratri/2027/'));
assert.ok(llms.includes('https://bongoponji.com/festivals/pohela-boishakh/2027/'));
assert.ok(!llms.includes('/tools/birthday/') && !llms.includes('maha-shivaratri') && !llms.includes('poila-boishakh'));
if (!preview) {
  const full = await readFile(join(root, 'llms-full.txt'), 'utf8');
  const llmsPaths = [...full.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => new URL(match[1]).pathname).sort();
  assert.deepEqual(llmsPaths, locs.map(url => url.pathname).sort());
  const calendarPage = await readFile(join(root, 'calendar/2027/january/index.html'), 'utf8');
  assert.ok(calendarPage.includes('property="og:image"') && calendarPage.includes('/og-default.png'));
  assert.ok(calendarPage.includes('name="twitter:image"'));
}
console.log(`Checked ${locs.length} sitemap entries and ${titles.size} static HTML pages.`);
