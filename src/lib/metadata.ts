import { eligiblePath, type Page } from './routes';
import { gregorianLabel } from './dates';
import { bengaliBounds } from './calendar-copy';
import type { Card } from './cards';
import type { CoverageStatus } from './coverage';
import type { Region } from './bengali';

export type Copy = { title: string; description: string };
export const dailyCopy = {
  '/': {
    title: 'আজকের পঞ্জিকা ও বাংলা ক্যালেন্ডার',
    description: 'কলকাতার আজকের পঞ্জিকা। যাচাইকৃত দিনেই সূর্যোদয়, সূর্যাস্ত ও তিথি দেখানো হয়। বাংলাদেশের নাগরিক তারিখ আলাদা।',
  },
  '/panjika/today/': {
    title: 'আজকের পঞ্জিকা',
    description: 'কলকাতায় আজকের স্থানীয় তারিখ ও পঞ্জিকার যাচাইয়ের অবস্থা। তিথি নির্ধারণের ভিত্তি সূর্যোদয়।',
  },
  '/panjika/tomorrow/': {
    title: 'আগামীকালের পঞ্জিকা',
    description: 'কলকাতায় আগামীকালের স্থানীয় তারিখ ও পঞ্জিকার যাচাইয়ের অবস্থা। যাচাই হলে সূর্যোদয়, সূর্যাস্ত ও তিথি দেখা যায়।',
  },
} satisfies Record<string, Copy>;

export function dailyMetadata(input: {
  home?: boolean; tomorrow?: boolean; civilOnly?: boolean; fixedCity?: string;
  dated: boolean; date: string; city: string; zone: string; region: Region;
  status: CoverageStatus; invalid: boolean;
}): Copy {
  const base = dailyCopy[input.home ? '/' : input.tomorrow ? '/panjika/tomorrow/' : '/panjika/today/'];
  const title = input.civilOnly ? 'আজকের বাংলা তারিখ' : input.fixedCity ? input.city + ' · পঞ্জিকা'
    : input.dated ? 'দিনের পঞ্জিকা' : base.title;
  const scope = input.invalid ? 'শহর, তারিখ বা বর্ষপঞ্জির নির্বাচন সঠিক নয়।'
    : input.region === 'bangladesh' ? 'বাংলাদেশের সংশোধিত নাগরিক তারিখ। স্থানীয় পঞ্জিকার তথ্য নেই।'
    : input.status === 'VERIFIED' ? 'সূর্যোদয়, সূর্যাস্ত ও সূর্যোদয়ের তিথি যাচাইকৃত।'
    : input.status === 'CONFLICT' ? 'তথ্যে অমিল থাকায় পঞ্জিকার মান প্রকাশ করা হয়নি।'
    : input.status === 'PENDING' ? 'এই দিনের পঞ্জিকার যাচাই চলছে।' : 'স্থানীয় পঞ্জিকার তথ্য নেই।';
  return { title, description: `${title} · ${input.city} (${input.zone}) · ${gregorianLabel(input.date)}। ${scope}` };
}

export function pageMetadata(page: Page): Copy {
  const { title, festival } = page;
  let description = page.description;
  if (festival) description = `পশ্চিমবঙ্গে ${festival.title} · ${gregorianLabel(festival.date)} (${festival.bengaliDate})। ${festival.calendar}। শুধু উৎসবের দিন যাচাই করা হয়েছে।`;
  else if (page.kind === 'bengali' && page.year) {
    const { start, end } = bengaliBounds(page.year, page.month);
    description = `${title} · বাংলাদেশের সংশোধিত নাগরিক বর্ষপঞ্জিতে ${gregorianLabel(start)} থেকে ${gregorianLabel(end)}।`;
  } else if (page.kind === 'pending') description = title + ' · তারিখ ও সময়ের যাচাই বাকি। ' + description;
  return { title, description };
}

export function publicationMeta(site: URL | undefined, url: URL, page: Copy & {
  noindex?: boolean; noCanonical?: boolean; card?: Card;
}) {
  const canonical = site && !page.noCanonical ? new URL(url.pathname, site) : undefined;
  const indexable = Boolean(canonical && !page.noindex && !url.search && eligiblePath(url.pathname));
  const card = indexable && page.card?.key ? page.card : undefined;
  const image = canonical && new URL(card ? `/cards/${card.key}.jpg` : '/og-default.png', canonical);
  const imageAlt = card ? [card.region, card.title, card.subtitle, card.note].join(' · ') : 'বঙ্গপঞ্জি · বাংলা ক্যালেন্ডার ও পঞ্জিকা';
  return { canonical, indexable, image, imageAlt, fullTitle: page.title + ' | বঙ্গপঞ্জি', language: 'bn' };
}
