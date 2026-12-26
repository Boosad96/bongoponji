import { bdYears, festivals, gregorianMonths, gregorianSlugs, muhurats, years } from './site';
import { months, monthSlugs } from './bengali';
import { bn } from './dates';
import { durgaDescription } from '../data/wb-holidays-2026';
import { verifiedFestivals } from './verified-festivals';
export type Page = {
  slug: string; title: string; description: string; kind: 'text' | 'gregorian' | 'bengali' | 'converter' | 'pending' | 'birthday' | 'age';
  festival?: typeof verifiedFestivals[number];
  noindex?: boolean; year?: number; month?: number; links?: { label: string; href: string }[]; bd?: boolean;
  updated?: string;
};
const refreshed = '2026-12-01';
const link = (slug: string, label: string) => ({ href: `/${slug}/`, label });
const text = (slug: string, title: string, description: string, kind: Page['kind'] = 'text', noindex = false): Page =>
  ({slug, title, description, kind, noindex});
function nearbyMonths(year: number, index: number, bengali = false) {
  const allowed = bengali ? bdYears : years;
  const names = bengali ? months : gregorianMonths;
  const slugs = bengali ? monthSlugs : gregorianSlugs;
  return [index - 1, index + 1].flatMap(position => {
    const adjacentYear = year + Math.floor(position / 12);
    if (!allowed.includes(adjacentYear)) return [];
    const month = (position + 12) % 12;
    const base = bengali ? 'calendar/bengali-year/' : 'calendar/';
    return [link(base + adjacentYear + '/' + slugs[month], names[month] + ' ' + bn(adjacentYear))];
  });
}
const gregorian: Page[] = years.flatMap(year => {
  const slug = `calendar/${year}`;
  const monthsList = gregorianSlugs.map((month, i): Page => ({
    ...text(`${slug}/${month}`, `${bn(year)} সালের ${gregorianMonths[i]} মাসের ক্যালেন্ডার`,
      `${bn(year)} সালের ${gregorianMonths[i]} মাস। গ্রেগরিয়ান দিন ও বাংলাদেশের নাগরিক বাংলা তারিখ।`, 'gregorian'),
    year, month: i+1, bd: true, updated: refreshed, links: [link(slug, `${bn(year)} সালের সব মাস`),
      ...nearbyMonths(year, i)],
  }));
  return [{
    ...text(slug, `বাংলা ক্যালেন্ডার ${bn(year)}`, `${bn(year)} সালের বাংলা ক্যালেন্ডার। বারো মাস ও বাংলাদেশের নাগরিক বাংলা তারিখ। যাচাই না হওয়া উৎসব এখানে নেই।`, 'gregorian'),
    year, bd: true, updated: refreshed, links: monthsList.map(page => link(page.slug, gregorianMonths[page.month!-1])),
  }, ...monthsList];
});
const bengali: Page[] = bdYears.flatMap(year => {
  const slug = `calendar/bengali-year/${year}`;
  const entries = monthSlugs.map((month, i): Page => ({
    ...text(`${slug}/${month}`, `${months[i]} ${bn(year)}`, `বাংলাদেশের নাগরিক বর্ষপঞ্জি অনুযায়ী ${months[i]} ${bn(year)} মাসের বাংলা ও গ্রেগরিয়ান দিন।`, 'bengali'),
    year, month: i+1, updated: refreshed, links: [link(slug,`বাংলা সন ${bn(year)}`), ...nearbyMonths(year, i, true)],
  }));
  return [{ ...text(slug, `বাংলা ক্যালেন্ডার ${bn(year)}`, `বাংলাদেশের সংশোধিত নাগরিক বর্ষপঞ্জি অনুযায়ী ${bn(year)} সনের সব মাস ও গ্রেগরিয়ান তারিখ।`, 'bengali'),
    year, updated: refreshed, links: entries.map((page,i) => link(page.slug, months[i])) }, ...entries];
});
const festivalPages = festivals.map(([slug,title,description]): Page => {
  const festival = verifiedFestivals.find(record => record.slug === slug);
  return festival
    ? { ...text(`festivals/${slug}/2027`, `${festival.title} ২০২৭ তারিখ`, festival.note), festival }
    : text(`festivals/${slug}/2027`, `${title} ২০২৭`, description, 'pending', true);
});
const muhuratPages = muhurats.map(([slug,title]) => text(`muhurat/${slug}/2027`, `${title} ২০২৭`, 'শুভ সময় নির্ধারণ একটি প্রথাগত বিশ্বাস। অঞ্চল ও পরিবারভেদে আচারের নিয়ম বদলাতে পারে। কলকাতার জন্য প্রযোজ্য রীতির নিয়ম ও সময় যাচাই হলে এখানে প্রকাশ করা হবে।', 'pending', true));
export const pages: Page[] = [
  {...text('calendar','বার্ষিক ও মাসিক ক্যালেন্ডার','গ্রেগরিয়ান বছর বা বাংলা সন বেছে নিয়ে বাংলাদেশের নাগরিক তারিখ ও মাস দেখুন।'), updated: refreshed, links:[
    ...years.map(year=>link(`calendar/${year}`,`${bn(year)} ক্যালেন্ডার`)),
    ...bdYears.map(year=>link(`calendar/bengali-year/${year}`,`বাংলা সন ${bn(year)}`))]},
  ...gregorian, ...bengali,
  {...text('bangladesh/calendar/2027','বাংলাদেশের নাগরিক বর্ষপঞ্জি ২০২৭','সংশোধিত নাগরিক বাংলা তারিখসহ ২০২৭ সালের ক্যালেন্ডার।','text',true),links:[link('calendar/2027','২০২৭ সালের ক্যালেন্ডার')]},
  {...text('festivals','বাংলার পূজা ও উৎসব','কলকাতার সূর্যোদয়ের তিথি ও নক্ষত্র এবং পশ্চিমবঙ্গের যাচাইকৃত উৎসব দিন, সপ্তাহ বা মাস ধরে খুঁজুন।'), updated: refreshed, links:[link('festivals/2026','২০২৬-এর উৎসব'), link('festivals/2027','২০২৭-এর উৎসব')]},
  {...text('festivals/2026','বাংলার উৎসব ২০২৬','২০২৬ সালের পূজার দিনক্ষণ এখনও প্রকাশিত হয়নি। সরকারি ছুটির তালিকা ও উৎসবের তারিখের পার্থক্য দেখুন।'), updated: refreshed, links:[link('festivals/2027','২০২৭-এর উৎসব'), link('festivals/durga-puja/2026','দুর্গাপূজা ২০২৬ · যাচাই বাকি')]},
  {...text('festivals/2027','বাংলার উৎসব ২০২৭','২০২৭ সালে যে উৎসবের দিন কলকাতার দৈনিক পঞ্জিকার সঙ্গে মিলেছে, সেগুলি এখানে। বাকি দিন এখনও প্রকাশিত হয়নি।'), updated: refreshed, links:festivalPages.map(page=>link(page.slug,page.title))},
  {...text('festivals/durga-puja/2026','দুর্গাপূজা ২০২৬', durgaDescription, 'text', true), updated: refreshed, links:[link('festivals/2026','২০২৬-এর উৎসব'), link('festivals','সব উৎসব'), link('sources','তথ্যসূত্র')]},
  ...festivalPages.map(page=>({...page,links:[link('festivals/2027','২০২৭-এর সব উৎসব'),link('sources','তথ্যসূত্র')]})),
  ...muhuratPages.map(page=>({...page,links:muhuratPages.filter(other=>other.slug!==page.slug).map(other=>link(other.slug,other.title))})),
  text('tools/date-converter','বাংলা তারিখ রূপান্তর','বাংলাদেশের সংশোধিত নাগরিক নিয়মে ১৬ অক্টোবর ২০১৯ থেকে ৩১ ডিসেম্বর ২০৯৯ পর্যন্ত বাংলা ও গ্রেগরিয়ান তারিখ রূপান্তর করুন।','converter'),
  text('tools/bengali-birthday','বাংলা জন্মদিন','বাংলাদেশের নাগরিক বর্ষপঞ্জিতে জন্মতারিখ ও পরের বাংলা জন্মদিন দেখুন।','birthday'),
  text('tools/age-calculator','বয়স গণনা','বাংলাদেশের নাগরিক বর্ষপঞ্জি অনুযায়ী পূর্ণ বয়স গণনা করুন।','age'),
  {...text('methodology','গণনাপদ্ধতি','কলকাতায় সূর্যোদয়ের তিথি কীভাবে যাচাই হয় এবং বাংলাদেশের নাগরিক তারিখ কীভাবে গণনা করা হয়, তা জানুন।'), updated: refreshed},
  {...text('sources','তথ্যসূত্র','রাষ্ট্রীয় পঞ্চাঙ্গ, বাংলাদেশের নাগরিক বর্ষপঞ্জি ও পশ্চিমবঙ্গের ছুটির বিজ্ঞপ্তি। কোন সূত্র কী কাজে লাগে।'), updated: refreshed},
  {...text('about','বঙ্গপঞ্জির পরিচয়','স্বাধীন বাংলা ক্যালেন্ডার। নাগরিক বর্ষপঞ্জি ও কলকাতার যাচাইকৃত দৃক্‌ পঞ্জিকা। সরকারি পঞ্জিকা নয়।'), updated: refreshed},
  {...text('contact','যোগাযোগ','তারিখ বা তিথির সংশোধন, মতামত ও সাধারণ প্রশ্ন ইমেলে জানান।'), updated: refreshed},
  {...text('privacy','গোপনীয়তা নীতি','বঙ্গপঞ্জিতে ব্যবহার-পরিসংখ্যান, কুকি ও ইমেল যোগাযোগের তথ্য কীভাবে ব্যবহৃত হয়।'), updated: refreshed},
  text('terms','ব্যবহারের শর্ত','বঙ্গপঞ্জির পঞ্জিকা ও বর্ষপঞ্জির তথ্য ব্যবহার ও ভাগ করার শর্ত।'),
  {...text('disclaimer','দাবিত্যাগ','তারিখ কতদূর পর্যন্ত ধরবেন, ধর্মীয় ব্যবহারে কী মিলিয়ে দেখবেন, এবং বিজ্ঞাপন তারিখের যাচাই বদলায় না।'), updated: refreshed},
  {...text('holidays/2027','২০২৭ সালের যাচাইকৃত উৎসব','২০২৭ সালে কলকাতার দৈনিক যাচাই পেরোনো উৎসব। এটি পশ্চিমবঙ্গের পূর্ণ সরকারি ছুটির তালিকা নয়।'), updated: refreshed, links:[link('festivals/2027','২০২৭-এর উৎসব পাতা'), link('sources','তথ্যসূত্র')]},
  text('corrections','সংশোধন নথি','তথ্যে গরমিল দেখলে সংশ্লিষ্ট পাতার ঠিকানা, শহর, তারিখ ও প্রামাণ্য সূত্র উল্লেখ করুন।','text',true),
];
export const dynamicIndexablePaths = ['/panjika/today/', '/panjika/tomorrow/'];

// New editorial pages require explicit review of the intent, evidence, links
// and rendered answer. A missing noindex flag is never an approval.
const reviewedEditorial = new Set([
  'calendar', 'festivals', 'festivals/2026', 'festivals/2027', 'holidays/2027',
  'methodology', 'sources', 'about', 'contact', 'privacy', 'terms', 'disclaimer',
]);
const tools = { converter: 'tools/date-converter', birthday: 'tools/bengali-birthday', age: 'tools/age-calculator' };

export function eligiblePage(page: Page): boolean {
  if (page.noindex || page.kind === 'pending' || !page.title.trim() || !page.description.trim()) return false;
  if (page.festival) {
    const record = page.festival;
    return page.slug === `festivals/${record.slug}/${record.date.slice(0,4)}` &&
      verifiedFestivals.some(approved => approved.slug === record.slug && approved.date === record.date &&
        approved.source === record.source && approved.bengaliDate === record.bengaliDate);
  }
  if (page.kind === 'text') return reviewedEditorial.has(page.slug);
  if (page.kind === 'gregorian' || page.kind === 'bengali') {
    const bengali = page.kind === 'bengali';
    const { year, month } = page;
    if (!year || !(bengali ? bdYears : years).includes(year)) return false;
    const base = (bengali ? 'calendar/bengali-year/' : 'calendar/') + year;
    if (month === undefined) return page.slug === base;
    const slug = (bengali ? monthSlugs : gregorianSlugs)[month - 1];
    return !!slug && page.slug === base + '/' + slug;
  }
  return tools[page.kind] === page.slug;
}

// Standalone static documentation route. Keep this out of the catch-all page generator.
export const mcpDocumentationPath = '/mcp-server/';
export const redditExplainerPath = '/panchang-reddit/';
// Editorial guides (AdSense content-depth fix, 26 Dec 2026): original
// explanations only, no festival dates or muhurat claims.
export const guidePages = [
  { path: '/guides/', title: 'পঞ্জিকা গাইড · তিথি, নক্ষত্র ও বাংলা বর্ষপঞ্জি বোঝার সহজ পাঠ | বঙ্গপঞ্জি', description: 'তিথি কী, নক্ষত্র কী, পশ্চিমবঙ্গ ও বাংলাদেশের বাংলা তারিখ কেন আলাদা, আর বঙ্গপঞ্জি কীভাবে IMD রাষ্ট্রীয় পঞ্চাঙ্গের সঙ্গে মিলিয়ে যাচাই করে — মূল ধারণাগুলির সহজ বাংলা ব্যাখ্যা।' },
  { path: '/guides/tithi/', title: 'তিথি কী, কীভাবে ঠিক হয় · শুক্লপক্ষ, কৃষ্ণপক্ষ ও সূর্যোদয়ের নিয়ম | বঙ্গপঞ্জি', description: 'তিথি হলো সূর্য ও চাঁদের কৌণিক দূরত্বের ১২ ডিগ্রির ধাপ। ৩০ তিথি, দুই পক্ষ, সূর্যোদয়ে তিথি ধরার নিয়ম এবং সাইটভেদে অমিলের কারণ সহজ ভাষায়।' },
  { path: '/guides/nakshatra/', title: 'নক্ষত্র কী · ২৭ নক্ষত্র, চাঁদের অবস্থান ও অয়নাংশের হিসাব | বঙ্গপঞ্জি', description: 'নক্ষত্র হলো রাশিচক্রের ২৭টি সমান ভাগের একটি, যেখানে চাঁদ অবস্থান করে। প্রতিটি নক্ষত্র ১৩ ডিগ্রি ২০ মিনিট, লাহিড়ী অয়নাংশের ভূমিকা ও দৈনিক পঞ্জিকায় নক্ষত্র পড়ার উপায়।' },
  { path: '/guides/bengali-calendar-systems/', title: 'দুই বাংলা বর্ষপঞ্জি · পশ্চিমবঙ্গের সৌর পঞ্জিকা ও বাংলাদেশের নাগরিক ক্যালেন্ডার | বঙ্গপঞ্জি', description: 'পশ্চিমবঙ্গের বাংলা তারিখ সংক্রান্তিভিত্তিক সৌর পঞ্জিকা অনুসরণ করে, বাংলাদেশের নাগরিক বর্ষপঞ্জি নির্দিষ্ট নিয়মে চলে। তাই একই দিনে দুই জায়গায় বাংলা তারিখ আলাদা হতে পারে — কারণ ও প্রযোজ্যতা ব্যাখ্যা।' },
  { path: '/guides/how-to-read-panjika/', title: 'পঞ্জিকা কীভাবে পড়বেন · দৈনিক পাতার প্রতিটি ঘরের মানে ও যাচাই পদ্ধতি | বঙ্গপঞ্জি', description: 'দৈনিক পঞ্জিকার সূর্যোদয়, তিথি, নক্ষত্র, যোগ, করণ ঘরগুলো কী বোঝায়, বঙ্গপঞ্জি কীভাবে IMD রাষ্ট্রীয় পঞ্চাঙ্গের সঙ্গে মিলিয়ে যাচাই করে, এবং যাচাই না হলে কেন প্রকাশ বন্ধ থাকে।' },
];
export const guidePaths = guidePages.map(page => page.path);
export const indexablePaths = ['/', ...dynamicIndexablePaths, mcpDocumentationPath, redditExplainerPath, ...guidePaths, ...pages.filter(eligiblePage).map(page => `/${page.slug}/`)];
const eligiblePaths = new Set(indexablePaths);
if (eligiblePaths.size !== indexablePaths.length) throw new Error('Duplicate sitemap path');
export const eligiblePath = (path: string) => eligiblePaths.has(path);

// Content revisions, never the wall clock or the date an observance occurs.
// The December 14 revisions cover the new tools, calendar, evidence and answers.
const revised = new Set([
  '/', ...dynamicIndexablePaths, '/calendar/', '/festivals/', '/festivals/2026/',
  '/festivals/2027/', '/methodology/', '/sources/', '/privacy/', '/about/', '/holidays/2027/',
]);
export function lastModified(path: string) {
  if (!eligiblePath(path)) throw new Error('No public revision for ' + path);
  if (path === mcpDocumentationPath) return '2026-12-16';
  if (path === redditExplainerPath) return '2026-12-20';
  if (guidePaths.includes(path)) return '2026-12-26';
  const page = pages.find(item => path === '/' + item.slug + '/');
  if (revised.has(path) || page?.festival || (page && page.kind !== 'text')) return '2026-12-14';
  return page?.updated ?? '2026-11-27';
}
