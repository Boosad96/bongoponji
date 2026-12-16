import { serverInfo } from '../../metadata/listing.json';
import { bengaliLabel, methods, toBengali } from '../lib/bengali';
import { dailyEvidence } from '../lib/coverage';
import { bn, dayNumber } from '../lib/dates';
import { kolkata } from '../lib/kolkata-policy.mjs';
import { eligiblePath, pages } from '../lib/routes';
import { festivals, years } from '../lib/site';
import { pakshaName, tithiName, verifiedKolkataDays } from '../lib/verified-day';
import { verifiedFestivals } from '../lib/verified-festivals';
import { monthNames, name } from './names';

const apex = serverInfo.websiteUrl;
const methodology = apex + '/methodology/';
const converter = apex + '/tools/date-converter/';
const discovery = apex + '/festivals/#discovery';
const dailyURL = (date: string) => apex + '/panjika/today/?city=kolkata&region=west-bengal&date=' + date;

const refusals = {
  unsupported_city: ['শুধু কলকাতার তথ্য যাচাই করা হয়েছে।', 'Only Kolkata has verified records.'],
  conflict: ['সূত্রে অমিল থাকায় তথ্য প্রকাশিত নয়।', 'Conflicting evidence. Data withheld.'],
  pending: ['যাচাই অপেক্ষমাণ।', 'No verified record available.'],
  out_of_coverage: ['এই সময়ের তথ্য নেই।', 'Outside available coverage.'],
  solar_pending: ['পশ্চিমবঙ্গের সৌর তারিখ যাচাই অপেক্ষমাণ।', 'West Bengal solar conversion is unverified.'],
  withheld: ['যাচাই অপেক্ষমাণ। পূজা, ব্রত বা বিয়ের দিন ঠিক করা একটি প্রথাগত বিশ্বাস।',
    'Verification pending. Choosing a day for worship, fasting or marriage is a traditional belief.'],
  no_verified_matches: ['যাচাইকৃত মিল নেই। তালিকাটি অসম্পূর্ণ হতে পারে।', 'No verified match. Coverage may be incomplete.'],
  unsupported_name: ['এই নামে যাচাইকৃত তথ্য নেই।', 'No verified information for this name.'],
};
function unavailable(reason: keyof typeof refusals, source_url: string) {
  const [bn, en] = refusals[reason];
  return { status: 'not_available' as const, verified: false, reason, source_url, summary: { bn, en } };
}

export function convert({ date, convention }: { date: string; convention: 'west_bengal' | 'bangladesh_civil' }) {
  if (convention === 'west_bengal') return { convention, ...unavailable('solar_pending', converter) };
  const civil = toBengali(date);
  if (!civil) return { convention, ...unavailable('out_of_coverage', converter) };
  const month_name = monthNames[civil.month - 1];
  const formatted = { bn: bengaliLabel(civil), en: `${civil.day} ${month_name.latin} ${civil.year}` };
  return {
    status: 'rule_based_civil' as const, verified: false, source_url: converter,
    date, convention, method: methods.bangladesh, ...civil, month_name, formatted,
    summary: { bn: formatted.bn + ' (বাংলাদেশের নিয়মভিত্তিক নাগরিক তারিখ)।',
      en: formatted.en + ' (Bangladesh rule-based civil calendar).' },
  };
}

function lunar(item?: { label: string; endsAt: string }) {
  return item ? { name: name(item.label), ends_at: item.endsAt } : unavailable('pending', methodology);
}

export function daily({ date, city }: { date: string; city: string }, full: boolean) {
  if (!['kolkata', 'কলকাতা'].includes(city.toLowerCase())) return unavailable('unsupported_city', methodology);
  const { daily, elements, status, provenance } = dailyEvidence(date, 'kolkata', 'west-bengal');
  if (status === 'CONFLICT') return unavailable('conflict', methodology);
  if (status !== 'VERIFIED' || !daily || !daily.value.tithi || !provenance?.referenceId) {
    return unavailable(years.includes(Number(date.slice(0, 4))) ? 'pending' : 'out_of_coverage', methodology);
  }
  const { sunrise, sunset, tithi } = daily.value;
  const solar = {
    status: 'verified' as const, verified: true, source_url: dailyURL(date), date, city: 'Kolkata',
    timezone: kolkata.timezone, sunrise, sunset, reference_id: provenance.referenceId,
  };
  if (!full) return { ...solar, summary: {
    bn: `কলকাতায় সূর্যোদয় ${bn(sunrise)}, সূর্যাস্ত ${bn(sunset)}।`,
    en: `Kolkata sunrise ${sunrise}, sunset ${sunset} (local time).`,
  } };
  const paksha = name(pakshaName(tithi.paksha));
  const phase = name(tithiName(tithi));
  return {
    ...solar, paksha, tithi: { name: phase, ends_at: tithi.endsAt },
    nakshatra: lunar(elements?.value.nakshatra), yoga: lunar(elements?.value.yoga), karana: lunar(elements?.value.karana),
    bengali_date: convert({ date, convention: 'bangladesh_civil' }),
    summary: { bn: `কলকাতায় সূর্যোদয়ে ${paksha.bn} ${phase.bn}।`,
      en: `${paksha.latin} ${phase.latin} at sunrise in Kolkata.` },
  };
}

export const publicFestivals = verifiedFestivals.flatMap(event => {
  const path = `/festivals/${event.slug}/${event.date.slice(0, 4)}/`;
  if (!eligiblePath(path)) return [];
  return [{
    kind: 'festival' as const, name: name(event.title), date: event.date, region: 'west-bengal',
    bengali_label: event.bengaliDate, calendar: event.calendar, source_url: apex + path,
  }];
}).sort((a, b) => a.date.localeCompare(b.date));

const phases = ['একাদশী', 'পূর্ণিমা', 'অমাবস্যা'].map(name);
// Cache the site's already filtered discovery projection, never raw rows or requests.
let publishedDays: ReturnType<typeof verifiedKolkataDays> | undefined;
function inRange(start: number, days: number) {
  const includes = (date: string) => {
    const offset = dayNumber(date) - start;
    return offset >= 0 && offset < days;
  };
  publishedDays ??= verifiedKolkataDays();
  const verified = publishedDays.filter(day => includes(day.date));
  const sunrise_tithis = verified.flatMap(day => {
    const phase = phases.find(item => day.tithi.endsWith(' ' + item.bn));
    return phase ? [{ kind: 'sunrise_tithi' as const, date: day.date, name: phase, city: 'Kolkata',
      source_url: dailyURL(day.date) }] : [];
  });
  return {
    coverage: { verified_days: verified.length, requested_days: days },
    festivals: publicFestivals.filter(event => includes(event.date)), sunrise_tithis,
  };
}

function finding(count: number, verifiedDays: number) {
  if (!count) return unavailable(verifiedDays ? 'no_verified_matches' : 'out_of_coverage', discovery);
  return { status: 'verified' as const, verified: true, source_url: discovery, summary: {
    bn: `যাচাইকৃত মিল ${bn(count)}টি। তালিকা অসম্পূর্ণ হতে পারে। সূর্যোদয়ের তিথি থেকে ব্রতের দিন নির্ধারণ করবেন না।`,
    en: `${count} verified matches. Coverage may be incomplete. Sunrise tithis do not establish fasting dates.`,
  } };
}

export function upcoming({ from_date, days }: { from_date: string; days: number }) {
  const range = inRange(dayNumber(from_date), days);
  const count = range.festivals.length + range.sunrise_tithis.length;
  return { ...finding(count, range.coverage.verified_days), from_date, days, ...range };
}

const key = (value: string) => value.normalize('NFC').toLowerCase().replace(/[ -]/g, '');
const aliases = new Map([
  ['sarasvatipuja', 'saraswati-puja'], ['saraswatipujo', 'saraswati-puja'], ['সরস্বতীপুজো', 'saraswati-puja'],
  ['mahashivaratri', 'shivaratri'], ['mahashivratri', 'shivaratri'], ['shivratri', 'shivaratri'],
  ['poilaboishakh', 'pohela-boishakh'], ['poilabaishakh', 'pohela-boishakh'],
  [key('পয়লা বৈশাখ'), 'pohela-boishakh'], ['দুর্গাপুজো', 'durga-puja'], ['কালীপুজো', 'kali-puja'],
]);

export function festival({ name: query, year }: { name: string; year: number }) {
  const requested = key(query);
  const phase = phases.find(item => [key(item.bn), key(item.latin)].includes(requested));
  const slug = aliases.get(requested) ?? festivals.find(([slug, title]) =>
    [key(slug), key(title)].includes(requested))?.[0];
  if (!phase && !slug) return unavailable('unsupported_name', discovery);
  if (slug) {
    const path = 'festivals/' + slug + '/' + year;
    const heldPage = pages.some(page => page.slug === path) && !eligiblePath('/' + path + '/');
    if (heldPage || !verifiedFestivals.some(event => event.slug === slug)) {
      return unavailable('withheld', apex + '/disclaimer/');
    }
  }
  const start = dayNumber(year + '-01-01');
  const range = inRange(start, dayNumber(year + '-12-31') - start + 1);
  const matches = phase ? range.sunrise_tithis.filter(item => item.name.bn === phase.bn)
    : range.festivals.filter(item => item.source_url === `${apex}/festivals/${slug}/${year}/`);
  return { ...finding(matches.length, range.coverage.verified_days), kind: phase ? 'sunrise_tithi' : 'festival',
    source_url: matches[0]?.source_url ?? discovery, matches, coverage: range.coverage };
}
