import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../dist/client/',import.meta.url).pathname;
const verifiedFestivalDates = new Map([
  ['/festivals/pohela-boishakh/2027/', '2027-04-15'],
  ['/festivals/saraswati-puja/2027/', '2027-02-11'],
  ['/festivals/shivaratri/2027/', '2027-03-06'],
]);
const openFestivals = new Set([
  '/festivals/', '/festivals/2026/', '/festivals/2027/',
  ...verifiedFestivalDates.keys(),
]);
const dynamicPaths = new Set(['/panjika/today/', '/panjika/tomorrow/']);
const schemaBlocks = html => [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
  .map(([, contents]) => JSON.parse(contents));
const preview = process.argv.includes('--preview');
const robots = await readFile(join(root,'robots.txt'),'utf8');
const sitemap = await readFile(join(root,'sitemap.xml'),'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>new URL(match[1]));
if (preview) {
  assert.equal(locs.length,0,'Review builds must have an empty sitemap.');
  assert.equal(robots,'User-agent: *\nDisallow: /\n','Review builds must block crawling.');
} else {
  assert.ok(locs.length > 70);
  const origin = locs[0].origin;
  assert.equal(robots,`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  const today = new Date().toISOString().slice(0, 10);
  const mods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(match => match[1]);
  assert.equal(mods.length, locs.length, 'Every sitemap URL needs a lastmod date.');
  for (const mod of mods) {
    assert.match(mod, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(mod <= today, `${mod} is after the build date`);
  }
  for (const url of locs) {
    assert.equal(url.origin,origin);
    assert.ok(!/^\/(?:festivals|muhurat)\//.test(url.pathname) || openFestivals.has(url.pathname),'Pending observances must stay out of the sitemap.');
  }
  assert.ok(dynamicPaths.size === 2 && locs.some(url => url.pathname === '/panjika/today/') && locs.some(url => url.pathname === '/panjika/tomorrow/'));
  assert.ok(!locs.some(url => url.pathname === '/muhurat/marriage/2027/'));
}
assert.equal(new Set(locs.map(url=>url.href)).size,locs.length);
for (const url of locs) {
  if (url.pathname === '/' || dynamicPaths.has(url.pathname)) continue;
  const html = await readFile(join(root,url.pathname,'index.html'),'utf8');
  assert.ok(html.includes('content="index,follow"'));
  assert.ok(html.includes(`href="${url.href}"`));
  if (!preview) {
    assert.ok(html.includes('property="og:image"'), `${url.pathname} needs an og:image`);
    assert.ok(html.includes('name="twitter:image"'), `${url.pathname} needs a twitter:image`);
  }
}
const files = await readdir(root,{recursive:true});
const paths = new Set(files.filter(file=>file.endsWith('/index.html')).map(file=>`/${file.slice(0,-10)}`));
for (const path of ['/','/today/','/panjika/today/','/panjika/tomorrow/','/panchang/kolkata/','/widgets/']) paths.add(path);
const titles = new Set();
const converter = await readFile(join(root,'tools/date-converter/index.html'),'utf8');
assert.ok(!converter.includes('2026-04-15'), 'Uncleared PAC data must stay out of the converter bundle.');
for (const file of files.filter(file=>file.endsWith('/index.html'))) {
  const html = await readFile(join(root,file),'utf8');
  for (const [,href] of html.matchAll(/href="(\/[^?#"]+\/)"/g)) assert.ok(paths.has(href),`${file} links to missing ${href}`);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title),`Missing or duplicate title in ${file}`);
  titles.add(title);
  const path = `/${file.slice(0,-10)}`;
  const structuredData = schemaBlocks(html);
  assert.ok(structuredData.every(block => block['@context'] === 'https://schema.org'));
  const date = verifiedFestivalDates.get(path);
  if (date) {
    const pageSchema = structuredData.find(block => block['@type'] === 'WebPage');
    assert.equal(pageSchema?.temporalCoverage, date);
    assert.equal(pageSchema?.url, new URL(path, preview ? 'https://bongoponji.pages.dev' : locs[0].origin).href);
    assert.ok(html.includes(`datetime="${date}"`));
  } else if (path === '/festivals/durga-puja/2026/') {
    assert.ok(html.includes('content="noindex,follow"'));
    assert.ok(!html.includes('2026-10-17') && !html.includes('2026-10-21'));
    assert.ok(structuredData.every(block => block['@type'] !== 'Event' && !('temporalCoverage' in block)));
  } else {
    assert.ok(structuredData.every(block => !('temporalCoverage' in block) && block['@type'] !== 'Event'));
  }
  if (path === '/methodology/') {
    const faq = structuredData.find(block => block['@type'] === 'FAQPage');
    assert.ok(faq?.mainEntity?.length >= 4, 'Methodology needs a visible FAQ');
    for (const question of faq.mainEntity) {
      assert.ok(question.name && html.includes(question.name));
      assert.ok(question.acceptedAnswer?.text && html.includes(question.acceptedAnswer.text));
    }
  }
  for (const block of structuredData) {
    if (block['@type'] !== 'BreadcrumbList') continue;
    assert.ok(block.itemListElement?.length >= 2);
    for (const item of block.itemListElement) {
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
for (const asset of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'og-default.png']) {
  await readFile(join(root, asset));
}
const contact = await readFile(join(root, 'contact/index.html'), 'utf8');
assert.ok(contact.includes('hello@bongoponji.com'));
const ics = await readFile(join(root, 'holidays/west-bengal.ics'), 'utf8');
for (const date of ['20270211', '20270306', '20270415']) assert.ok(ics.includes(`DTSTART;VALUE=DATE:${date}`), date);
assert.equal(ics.split('BEGIN:VEVENT').length - 1, 3);
assert.ok(!ics.includes('20261017') && !/DTSTART:\d{8}T/.test(ics));
assert.ok(!sitemap.includes('west-bengal.ics') && !sitemap.includes('feed.xml'));
const feed = await readFile(join(root, 'feed.xml'), 'utf8');
assert.ok(feed.includes('<feed xmlns="http://www.w3.org/2005/Atom">'));
assert.ok(feed.includes('সরস্বতী পূজা') && feed.includes('মহাশিবরাত্রি') && feed.includes('পয়লা বৈশাখ'));
assert.ok(!feed.includes('durga-puja'));
const holidayPage = await readFile(join(root, 'holidays/2027/index.html'), 'utf8');
assert.ok(holidayPage.includes('পূর্ণ ছুটির তালিকা নয়'));
if (!preview) assert.ok(holidayPage.includes('hreflang="bn"'));
assert.ok(!holidayPage.includes('2026-10-17'));
const disclaimer = await readFile(join(root, 'disclaimer/index.html'), 'utf8');
assert.ok(disclaimer.includes('দাবিত্যাগ') && disclaimer.includes('content="index,follow"') !== preview);
console.log(`Checked ${locs.length} sitemap entries and ${titles.size} static HTML pages.`);
