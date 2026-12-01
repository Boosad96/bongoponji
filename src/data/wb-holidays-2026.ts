/** West Bengal government holidays for 2026 whose civil dates were read from
 * Finance (Audit) Department notification 4188-F(P2), dated 27 November 2025,
 * and checked on 1 December 2026. Moon-sighting festivals and lines whose day
 * number stayed unclear are omitted. These are office-list dates, not a
 * sunrise-tithi approval.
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
const office = 'সরকারি অফিসের অতিরিক্ত ছুটি। আলাদা তিথি নয়।';

export const wbHolidays2026: readonly WbHoliday[] = [
  { date: '2026-01-01', name: 'নববর্ষ', weekday: 'Thursday' },
  { date: '2026-01-23', name: 'নেতাজি সুভাষচন্দ্র বসুর জন্মদিন', weekday: 'Friday' },
  { date: '2026-01-23', name: 'সরস্বতী পূজা', weekday: 'Friday' },
  { date: '2026-01-26', name: 'প্রজাতন্ত্র দিবস', weekday: 'Monday' },
  { date: '2026-02-14', name: 'ঠাকুর পঞ্চানন বর্মার জন্মদিন', weekday: 'Saturday', detail: saturday },
  { date: '2026-03-03', name: 'দোলযাত্রা', weekday: 'Tuesday' },
  { date: '2026-03-04', name: 'হোলি', weekday: 'Wednesday', detail: 'দোলযাত্রার পরের দিন।' },
  { date: '2026-03-31', name: 'মহাবীর জয়ন্তী', weekday: 'Tuesday' },
  { date: '2026-04-03', name: 'গুড ফ্রাইডে', weekday: 'Friday' },
  { date: '2026-04-04', name: 'ইস্টার শনিবার', weekday: 'Saturday', detail: 'শুধু খ্রিস্টান কর্মীদের সেকশনাল ছুটি।' },
  { date: '2026-04-14', name: 'ড. বি আর আম্বেদকরের জন্মদিন', weekday: 'Tuesday' },
  { date: '2026-05-01', name: 'মে দিবস', weekday: 'Friday' },
  { date: '2026-05-09', name: 'রবীন্দ্রনাথ ঠাকুরের জন্মদিন', weekday: 'Saturday', detail: saturday },
  { date: '2026-06-30', name: 'হুল দিবস', weekday: 'Tuesday', detail: 'শুধু সাঁওতাল সম্প্রদায়ের সেকশনাল ছুটি।' },
  { date: '2026-07-13', name: 'ভানুভক্তের জন্মদিন', weekday: 'Monday', detail: 'শুধু দার্জিলিং ও কালিম্পং জেলা।' },
  { date: '2026-07-16', name: 'রথযাত্রা', weekday: 'Thursday' },
  { date: '2026-08-15', name: 'স্বাধীনতা দিবস', weekday: 'Saturday', detail: saturday },
  { date: '2026-09-04', name: 'জন্মাষ্টমী', weekday: 'Friday' },
  { date: '2026-10-02', name: 'গান্ধী জয়ন্তী', weekday: 'Friday' },
  { date: '2026-10-10', name: 'মহালয়া', weekday: 'Saturday', detail: saturday },
  { date: '2026-10-15', name: 'মহাচতুর্থী', weekday: 'Thursday', detail: 'মহাপঞ্চমীর আগের দিন।' },
  { date: '2026-10-16', name: 'মহাপঞ্চমী', weekday: 'Friday' },
  { date: '2026-10-17', name: 'মহাষষ্ঠী', weekday: 'Saturday', detail: saturday },
  { date: '2026-10-18', name: 'মহাসপ্তমী', weekday: 'Sunday', detail: 'রবিবার বলে বিজ্ঞপ্তির আলাদা তালিকায় নেই।' },
  { date: '2026-10-19', name: 'মহাঅষ্টমী', weekday: 'Monday' },
  { date: '2026-10-20', name: 'মহানবমী', weekday: 'Tuesday' },
  { date: '2026-10-21', name: 'বিজয়া দশমী', weekday: 'Wednesday' },
  { date: '2026-10-22', name: 'দুর্গাপূজার অতিরিক্ত ছুটি', weekday: 'Thursday', detail: office },
  { date: '2026-10-23', name: 'দুর্গাপূজার অতিরিক্ত ছুটি', weekday: 'Friday', detail: office },
  { date: '2026-10-24', name: 'দুর্গাপূজার অতিরিক্ত ছুটি', weekday: 'Saturday', detail: `${office} ${saturday}` },
  { date: '2026-10-25', name: 'কোজাগরী লক্ষ্মীপূজা', weekday: 'Sunday', detail: 'বিজ্ঞপ্তিতে রবিবার। পরের দিন অতিরিক্ত ছুটি।' },
  { date: '2026-10-26', name: 'লক্ষ্মীপূজার অতিরিক্ত ছুটি', weekday: 'Monday', detail: office },
  { date: '2026-11-08', name: 'কালীপূজা', weekday: 'Sunday', detail: 'বিজ্ঞপ্তিতে রবিবার। পরের দিন অতিরিক্ত ছুটি।' },
  { date: '2026-11-09', name: 'কালীপূজার অতিরিক্ত ছুটি', weekday: 'Monday', detail: office },
  { date: '2026-11-11', name: 'ভাইফোঁটা', weekday: 'Wednesday' },
  { date: '2026-11-12', name: 'ভাইফোঁটার পরের দিন', weekday: 'Thursday', detail: office },
  { date: '2026-11-15', name: 'ছট পূজা', weekday: 'Sunday', detail: 'বিজ্ঞপ্তিতে রবিবার। পরের দিন অতিরিক্ত ছুটি।' },
  { date: '2026-11-16', name: 'ছট পূজার অতিরিক্ত ছুটি', weekday: 'Monday', detail: office },
  { date: '2026-11-24', name: 'গুরু নানকের জন্মদিন', weekday: 'Tuesday' },
  { date: '2026-12-25', name: 'বড়দিন', weekday: 'Friday' },
];

export const durgaPujaDates = {
  ritual: ['2026-10-10', '2026-10-15', '2026-10-16', '2026-10-17', '2026-10-18', '2026-10-19', '2026-10-20', '2026-10-21'],
  office: ['2026-10-22', '2026-10-23', '2026-10-24'],
  related: ['2026-10-25', '2026-10-26'],
  eventStart: '2026-10-17',
  eventEnd: '2026-10-21',
} as const;

export const durgaDescription = 'মহাষষ্ঠী ১৭ অক্টোবর ২০২৬, বিজয়া দশমী ২১ অক্টোবর। দিনগুলি পশ্চিমবঙ্গ সরকারের ছুটির বিজ্ঞপ্তি থেকে। তিথির শেষ সময় ও সৌর বাংলা তারিখ প্রকাশিত হয়নি।';
