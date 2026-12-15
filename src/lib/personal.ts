import { bengaliBirthday } from './birthday';
import { bengaliLabel, calendarEvidence, methods, toBengali } from './bengali';
import { ascii, bn, dayNumber, gregorianLabel, isoDay } from './dates';
import type { CardText } from './card-canvas';

export type Result = { text: string; card?: CardText; reminder?: string };

export function parseDate(value: string) {
  const date = ascii(value.trim());
  try {
    dayNumber(date);
    return date >= '0001-01-01' ? date : null;
  } catch { return null; }
}

export function distance(date: string, today: string) {
  const days = dayNumber(date) - dayNumber(today);
  if (days === 0) return 'আজ';
  return days > 0 ? `আর ${bn(days)} দিন` : `${bn(-days)} দিন আগে`;
}

// Preserve the existing Gregorian age boundary. In ordinary years the first
// day after 28 February is the anniversary of a leap-day birth.
function gregorianAnniversary(original: string, year: number) {
  const date = String(year).padStart(4, '0') + original.slice(4);
  return parseDate(date) ?? isoDay(dayNumber(date.slice(0, 5) + '02-28') + 1);
}

export function anniversaryResult(value: string, today: string, civil: boolean, anniversary: boolean): Result {
  const original = parseDate(value);
  if (!original || original > today) return { text: 'আজ বা তার আগের একটি সঠিক তারিখ দিন।' };
  const label = anniversary ? 'বার্ষিকী' : 'জন্মদিন';
  const years = anniversary ? 'পূর্ণ হয়েছে' : 'পূর্ণ বয়স';
  const calculated = civil && bengaliBirthday(original, today);
  let next: string | null;
  let method: string;
  let main: string;
  let details: string;
  if (calculated) {
    next = calculated.next;
    method = methods.bangladesh;
    main = years + ' ' + bn(calculated.age) + ' বছর';
    const future = next && toBengali(next);
    const when = next && future ? bengaliLabel(future) + ' (' + gregorianLabel(next) + ')' : 'সমর্থিত সীমার বাইরে';
    details = main + ' · বাংলা ' + (anniversary ? 'তারিখ ' : 'জন্মতারিখ ') + bengaliLabel(calculated.original)
      + ' · পরের ' + label + ' ' + when + ' · ' + method;
  } else {
    const year = Number(today.slice(0, 4));
    const current = gregorianAnniversary(original, year);
    next = current < today ? gregorianAnniversary(original, year + 1) : current;
    const age = year - Number(original.slice(0, 4)) - Number(current > today);
    method = 'গ্রেগরিয়ান বর্ষপঞ্জি';
    main = years + ' ' + bn(age) + ' বছর';
    const reason = original < calendarEvidence.bangladesh.from
      ? 'এই তারিখ বাংলা গণনার সমর্থিত সীমার আগে। ' : civil ? 'বাংলা গণনা সমর্থিত সীমার বাইরে। ' : '';
    details = reason + 'গ্রেগরিয়ান হিসাবে ' + main + ' · পরের ' + label + ' ' + gregorianLabel(next);
  }
  const remaining = next ? distance(next, today) : 'পরের তারিখ পাওয়া যায়নি';
  return {
    text: details + ' · ' + remaining,
    // Do not put the original date or its converted equivalent on a card.
    card: { region: 'ঢাকা · ' + label, title: main, subtitle: remaining, note: method },
    reminder: next && next > today ? next : undefined,
  };
}

export function weddingResult(value: string, today: string): Result {
  const date = parseDate(value);
  if (!date) return { text: 'একটি সঠিক গ্রেগরিয়ান তারিখ দিন।' };
  const title = distance(date, today);
  const subtitle = gregorianLabel(date);
  return {
    text: 'আপনার বাছাই করা বিয়ের দিন · ' + subtitle + ' · ' + title,
    card: { region: 'ঢাকা · বিয়ের দিন', title, subtitle, note: 'গ্রেগরিয়ান · নিজের বাছাই করা তারিখ' },
    reminder: date > today ? date : undefined,
  };
}
