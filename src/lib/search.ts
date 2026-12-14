import { ascii } from './dates';

export type Destination = [path: string, title: string];
const aliases: Record<string,string> = {
  '/': 'home bongoponji পঞ্জিকা বাংলা তারিখ bangla tarikh bengali date today',
  '/panjika/today/': 'আজ আজকের তিথি সূর্যোদয় সূর্যাস্ত পঞ্চাঙ্গ aj ajker aajker tithi panjika ponjika panchang today sunrise sunset kolkata',
  '/panjika/tomorrow/': 'কাল আগামীকাল তিথি agamikal kal tomorrow tithi panjika panchang',
  '/calendar/': 'bangla bengali calendar ক্যালেন্ডার পঞ্জিকা print pdf download ডাউনলোড',
  '/festivals/': 'utsab utsav puja pujo festivals পূজা পুজো তিথি নক্ষত্র একাদশী পূর্ণিমা অমাবস্যা tithi nakshatra ekadashi purnima amavasya',
  '/festivals/pohela-boishakh/2027/': 'পহেলা পয়লা বৈশাখ নববর্ষ poila pohela boishakh baisakh baishakh noboborsho bengali new year',
  '/festivals/saraswati-puja/2027/': 'saraswati puja pujo সরস্বতী পুজো',
  '/festivals/shivaratri/2027/': 'maha shivratri shivaratri shibratri শিবরাত্রি',
  '/tools/date-converter/': 'বাংলা তারিখ বদল কনভার্টার bangla tarikh convert bengali date converter',
  '/tools/bengali-birthday/': 'bangla jonmodin janmadin bengali birthday anniversary wedding countdown বার্ষিকী বিয়ে',
  '/tools/age-calculator/': 'boyosh boyos age calculator',
  '/holidays/2027/': 'ছুটি download holidays ics',
  '/sources/': 'coverage sources প্রমাণ যাচাই',
  '/methodology/': 'method rules নিয়ম পদ্ধতি',
  '/about/': 'about', '/contact/': 'contact', '/privacy/': 'privacy',
};

export function normalizeSearch(value: string) {
  return ascii(value.normalize('NFC').toLowerCase()).replace(/[\u200b-\u200d\ufeff]/gu,'')
    .replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim();
}

export function createSearch(destinations: Destination[]) {
  const index = destinations.map(([path,title]) => {
    const name = normalizeSearch(title);
    const extra = path.startsWith('/calendar/') ? 'bangla bengali calendar pdf' : '';
    const keys = normalizeSearch([title, path, aliases[path] ?? '', extra].join(' '));
    return { path, title, name, keys };
  });
  return (input: string) => {
    const query = normalizeSearch(input);
    if (!query) return input.trim() ? [] : index.slice(0, 8);
    const words = query.split(' ');
    const score = (item: typeof index[number]) => item.name === query ? 0 :
      item.name.startsWith(query) ? 1 : item.keys.includes(query) ? 2 : 3;
    return index.filter(item => words.every(word => item.keys.includes(word)))
      .sort((a,b) => score(a) - score(b)).slice(0, 12);
  };
}
