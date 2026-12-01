/** Civil office closures for 2026 read from West Bengal Finance (Audit)
 * Department notification 4188-F(P2), dated 27 November 2025, and checked on
 * 1 December 2026. Ritual observance dates stay out of this list until they
 * pass the verified daily gate. Extra List-II days are office closures only.
 */
export const wbHolidaySource = {
  url: 'https://wb.gov.in/pdf/Holiday-2026.pdf',
  notification: '4188-F(P2)',
  issued: '2025-11-27',
  checked: '2026-12-01',
} as const;

export type WbHoliday = {
  date: string;
  name: string;
  weekday: 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  detail?: string;
};

const saturday = 'শনিবার। যে অফিসে শনিবার আগে থেকেই ছুটি, সেখানে এটি বাড়তি দিন নয়।';
const extraOffice = 'বিজ্ঞপ্তির বাড়তি অফিস-বন্ধ। পূজার দিনক্ষণ নয়।';

export const wbHolidays2026: readonly WbHoliday[] = [
  { date: '2026-01-01', name: 'ইংরেজি নববর্ষ', weekday: 'Thursday', detail: 'সরকারি অফিস বন্ধ।' },
  { date: '2026-01-23', name: 'নেতাজি সুভাষচন্দ্র বসুর জন্মদিন', weekday: 'Friday', detail: 'সরকারি অফিস বন্ধ।' },
  { date: '2026-01-26', name: 'প্রজাতন্ত্র দিবস', weekday: 'Monday', detail: 'সরকারি অফিস বন্ধ।' },
  { date: '2026-02-14', name: 'ঠাকুর পঞ্চানন বর্মার জন্মদিন', weekday: 'Saturday', detail: `সরকারি অফিস বন্ধ। ${saturday}` },
  { date: '2026-04-14', name: 'ড. বি আর আম্বেদকরের জন্মদিন', weekday: 'Tuesday', detail: 'সরকারি অফিস বন্ধ।' },
  { date: '2026-05-01', name: 'মে দিবস', weekday: 'Friday', detail: 'সরকারি অফিস বন্ধ।' },
  { date: '2026-05-09', name: 'রবীন্দ্রনাথ ঠাকুরের জন্মদিন', weekday: 'Saturday', detail: `সরকারি অফিস বন্ধ। ${saturday}` },
  { date: '2026-06-30', name: 'হুল দিবস', weekday: 'Tuesday', detail: 'শুধু সাঁওতাল সম্প্রদায়ের সেকশনাল ছুটি।' },
  { date: '2026-07-13', name: 'ভানুভক্তের জন্মদিন', weekday: 'Monday', detail: 'শুধু দার্জিলিং ও কালিম্পং জেলায় অফিস বন্ধ।' },
  { date: '2026-08-15', name: 'স্বাধীনতা দিবস', weekday: 'Saturday', detail: `সরকারি অফিস বন্ধ। ${saturday}` },
  { date: '2026-10-02', name: 'গান্ধী জয়ন্তী', weekday: 'Friday', detail: 'সরকারি অফিস বন্ধ।' },
  { date: '2026-10-22', name: 'সরকারি অফিসের বাড়তি ছুটি', weekday: 'Thursday', detail: extraOffice },
  { date: '2026-10-23', name: 'সরকারি অফিসের বাড়তি ছুটি', weekday: 'Friday', detail: extraOffice },
  { date: '2026-10-24', name: 'সরকারি অফিসের বাড়তি ছুটি', weekday: 'Saturday', detail: `${extraOffice} ${saturday}` },
  { date: '2026-10-26', name: 'সরকারি অফিসের বাড়তি ছুটি', weekday: 'Monday', detail: extraOffice },
  { date: '2026-11-09', name: 'সরকারি অফিসের বাড়তি ছুটি', weekday: 'Monday', detail: extraOffice },
  { date: '2026-11-12', name: 'সরকারি অফিসের বাড়তি ছুটি', weekday: 'Thursday', detail: extraOffice },
  { date: '2026-11-16', name: 'সরকারি অফিসের বাড়তি ছুটি', weekday: 'Monday', detail: extraOffice },
];

export const durgaDescription = 'দুর্গাপূজা ২০২৬-এর দিনক্ষণ এখনও প্রকাশিত হয়নি। কলকাতার দৈনিক যাচাই না হওয়া পর্যন্ত তারিখ দেখানো হবে না।';
