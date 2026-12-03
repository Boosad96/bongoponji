import { indexablePaths, pages } from './routes';

const dailyPages: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'আজকের পঞ্জিকা ও বাংলা ক্যালেন্ডার',
    description: 'কলকাতার আজকের পঞ্জিকা। যাচাই হলে সূর্যোদয়, সূর্যাস্ত ও তিথি দেখা যায়। পশ্চিমবঙ্গের সৌর বাংলা তারিখ এখনও প্রকাশিত হয়নি।',
  },
  '/panjika/today/': {
    title: 'আজকের পঞ্জিকা',
    description: 'আজকের পঞ্জিকা, কলকাতা। যাচাই হলে সূর্যোদয়, সূর্যাস্ত ও তিথি দেখা যায়। পশ্চিমবঙ্গের সৌর বাংলা তারিখ এখনও প্রকাশিত হয়নি।',
  },
  '/panjika/tomorrow/': {
    title: 'আগামীকালের পঞ্জিকা',
    description: 'আগামীকালের পঞ্জিকা, কলকাতা। যাচাই হলে সূর্যোদয়, সূর্যাস্ত ও তিথি দেখা যায়।',
  },
};

export function llmsFull(origin = 'https://bongoponji.com') {
  const lines = indexablePaths.map(path => {
    const slug = path.replace(/^\/|\/$/g, '');
    const page = pages.find(item => item.slug === slug);
    const extra = dailyPages[path];
    const title = page?.title ?? extra?.title ?? path;
    const description = page?.description ?? extra?.description ?? '';
    return `- [${title}](${origin}${path}): ${description}`;
  });
  return [
    '# Bongoponji (বঙ্গপঞ্জি)',
    '> Indexable URLs from the production sitemap. Noindex routes, including unverified festivals and muhurat pages, are omitted.',
    '',
    ...lines,
    '',
  ].join('\n');
}
