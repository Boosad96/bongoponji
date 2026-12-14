import { bengaliLabel, methods, toBengali, type Region } from './bengali';
import { gregorianLabel } from './dates';
import { dailyEvidence } from './coverage';
import { tithiName, pakshaName } from './verified-day';
import type { verifiedFestivals } from './verified-festivals';

export interface Card {
  date: string;
  key?: string;
  region: string;
  title: string;
  subtitle: string;
  note: string;
}

// Only approved, reproducible records have a public asset key. Other cards
// contain civil dates only and are rendered entirely on the reader's device.
export function dailyCard(date: string, city: string, name: string, region: Region): Card {
  const gregorian = gregorianLabel(date);
  const { daily } = dailyEvidence(date, city, region);
  const tithi = daily?.value.tithi;
  if (daily && tithi) return {
    date, key: `v1-${date}-${daily.method.split('-').at(-1)}`,
    region: 'কলকাতা · পশ্চিমবঙ্গ', title: gregorian,
    subtitle: pakshaName(tithi.paksha) + ' ' + tithiName(tithi),
    note: 'দৃক্‌ পঞ্জিকা · সূর্যোদয়ের তিথি · যাচাইকৃত',
  };
  const civil = region === 'bangladesh' && toBengali(date);
  return civil ? {
    date, region: name + ' · বাংলাদেশের নাগরিক তারিখ',
    title: bengaliLabel(civil), subtitle: gregorian, note: methods.bangladesh + ' · নিয়মভিত্তিক',
  } : {
    date, region: name, title: gregorian, subtitle: 'গ্রেগরিয়ান বর্ষপঞ্জি',
    note: 'শুধু স্থানীয় নাগরিক তারিখ',
  };
}

export function festivalCard(event: typeof verifiedFestivals[number]): Card {
  return {
    date: event.date, key: `v1-${event.slug}-${event.date}`,
    region: 'পশ্চিমবঙ্গ · যাচাইকৃত উৎসব', title: event.title,
    subtitle: gregorianLabel(event.date) + ' · ' + event.bengaliDate, note: event.calendar,
  };
}
