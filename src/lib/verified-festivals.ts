import { verifiedDaily } from './daily';

const pac = 'https://packolkata.imd.gov.in/rashtriya-panchang-english.php';
const math = 'https://asvarkvm.org/sites/default/files/Yearly%20Events%202026-2027.pdf';
export const festivalChecked = '2026-11-27';

// Independent date-only approvals in VALIDATION_REPORT.md. A daily record
// does not establish a festival, its regional rule or a time for worship.
const approvals = {
  'saraswati-puja': { date: '2027-02-11', source: pac, referenceId: 'PAC 2026–27 · entry 76 + Magha' },
  'shivaratri': { date: '2027-03-06', source: pac, referenceId: 'PAC 2026–27 · entry 81 + Phalguna' },
  'pohela-boishakh': { date: '2027-04-15', source: math, referenceId: 'Vivekananda Math · Yearly Events 2026–27' },
} as const;
const records = [
  {
    slug: 'saraswati-puja', date: '2027-02-11', title: 'সরস্বতী পূজা',
    bengaliDate: '২৮ মাঘ ১৪৩৩', calendar: 'রাষ্ট্রীয় পঞ্চাঙ্গের বঙ্গ ও অসম সৌর বর্ষপঞ্জি',
    note: 'মাঘের শুক্ল পঞ্চমীতে বিদ্যা ও শিল্পকলার দেবী সরস্বতীর আরাধনা করা হয়। পশ্চিমবঙ্গে অনেক শিক্ষাপ্রতিষ্ঠান ও বাড়িতে পুষ্পাঞ্জলির আয়োজন হয়।',
    rule: 'শুক্ল পঞ্চমীর উৎসবের দিনটি রাষ্ট্রীয় পঞ্চাঙ্গের উৎসবসূচি ও মাঘের দৈনিক পৃষ্ঠা দুই জায়গাতেই মেলে।',
    source: pac,
  },
  {
    slug: 'shivaratri', date: '2027-03-06', title: 'মহাশিবরাত্রি',
    bengaliDate: '২১ ফাল্গুন ১৪৩৩', calendar: 'রাষ্ট্রীয় পঞ্চাঙ্গের বঙ্গ ও অসম সৌর বর্ষপঞ্জি',
    note: 'মহাশিবরাত্রির রাতে শিবের আরাধনা, উপবাস ও জাগরণের চল আছে। মন্দির ও পরিবারভেদে পূজার আয়োজন আলাদা হতে পারে।',
    rule: 'উৎসবটি রাতের চতুর্দশীর সঙ্গে যুক্ত। দিনটি রাষ্ট্রীয় পঞ্চাঙ্গের উৎসবসূচি ও ফাল্গুনের দৈনিক পৃষ্ঠা থেকে যাচাই করা হয়েছে।',
    source: pac,
  },
  {
    slug: 'pohela-boishakh', date: '2027-04-15', title: 'পয়লা বৈশাখ',
    bengaliDate: '১ বৈশাখ ১৪৩৪', calendar: 'বিশুদ্ধ সিদ্ধান্ত অনুসারী বিবেকানন্দ মঠের অনুষ্ঠানসূচি',
    note: 'পয়লা বৈশাখে বাংলার নতুন বছর শুরু হয়। পশ্চিমবঙ্গে শুভেচ্ছা বিনিময় ও হালখাতার রীতি আছে। বাংলাদেশের সংশোধিত নাগরিক বর্ষপঞ্জিতে নববর্ষ ১৪ এপ্রিল।',
    rule: 'সৌর বর্ষের প্রথম দিনটিই নববর্ষ। বারাকপুরের বিবেকানন্দ মঠের অনুষ্ঠানসূচিতে এই দিনের বাংলা ও গ্রেগরিয়ান তারিখ পাশাপাশি দেওয়া আছে।',
    source: math,
  },
] as const;

export function approvedObservance(record: { slug: string; date: string; source: string }) {
  if (!Object.hasOwn(approvals, record.slug)) return false;
  const approval = approvals[record.slug as keyof typeof approvals];
  return approval.date === record.date && approval.source === record.source &&
    Boolean(verifiedDaily(record.date, 'kolkata', 'west-bengal')?.value.tithi);
}

export const verifiedFestivals = records.filter(approvedObservance).map(record => ({
  ...record, referenceId: approvals[record.slug].referenceId, checked: festivalChecked,
}));
