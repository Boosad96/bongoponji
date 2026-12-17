import dataset from '../data/daily.v1.json';
import { bengaliLabel, toBengali } from './bengali';
import { verifiedDaily } from './daily';
import { verifiedElements } from './verified-elements';

const tithiNames = ['প্রতিপদ','দ্বিতীয়া','তৃতীয়া','চতুর্থী','পঞ্চমী','ষষ্ঠী','সপ্তমী','অষ্টমী',
  'নবমী','দশমী','একাদশী','দ্বাদশী','ত্রয়োদশী','চতুর্দশী'];

export function tithiName(tithi: { paksha: string; number: number }) {
  return tithiNames[tithi.number - 1] ?? (tithi.paksha === 'shukla' ? 'পূর্ণিমা' : 'অমাবস্যা');
}

export function pakshaName(paksha: string) {
  return paksha === 'shukla' ? 'শুক্লপক্ষ' : 'কৃষ্ণপক্ষ';
}

export type VerifiedDay = {
  date: string;
  checked: string;
  bengaliDate: string;
  tithi: string;
  nakshatra: string;
  yoga: string;
  karana: string;
};

/** Kolkata fields that already pass the publication gate. Nothing else is returned. */
export function verifiedKolkataDay(date: string): VerifiedDay | null {
  const daily = verifiedDaily(date, 'kolkata', 'west-bengal');
  const tithi = daily?.value.tithi;
  if (!daily || !tithi) return null;
  const elements = verifiedElements(date, 'kolkata', 'west-bengal');
  const civil = toBengali(date);
  return {
    date,
    checked: daily.evidence.checked,
    bengaliDate: civil ? bengaliLabel(civil) : '',
    tithi: `${pakshaName(tithi.paksha)} ${tithiName(tithi)}`,
    nakshatra: elements?.value.nakshatra.label ?? '',
    yoga: elements?.value.yoga.label ?? '',
    karana: elements?.value.karana.label ?? '',
  };
}

export function verifiedKolkataDays(): VerifiedDay[] {
  const days: VerifiedDay[] = [];
  for (const record of dataset.records) {
    if (record.location !== 'kolkata' || record.region !== 'west-bengal') continue;
    const day = verifiedKolkataDay(record.date);
    if (day) days.push(day);
  }
  return days.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
}

export function verifiedMonths() {
  const months: { year: number; month: number }[] = [];
  const seen = new Set<string>();
  for (const day of verifiedKolkataDays()) {
    const key = day.date.slice(0, 7);
    if (seen.has(key)) continue;
    seen.add(key);
    months.push({ year: Number(key.slice(0, 4)), month: Number(key.slice(5, 7)) });
  }
  return months;
}
