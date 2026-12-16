import { months, monthSlugs } from '../lib/bengali';

// Display spellings only. The public readers supply all date and time associations.
const latin = new Map(Object.entries({
  'শুক্লপক্ষ': 'Shukla Paksha', 'কৃষ্ণপক্ষ': 'Krishna Paksha',
  'প্রতিপদ': 'Pratipada', 'দ্বিতীয়া': 'Dwitiya', 'তৃতীয়া': 'Tritiya', 'চতুর্থী': 'Chaturthi',
  'পঞ্চমী': 'Panchami', 'ষষ্ঠী': 'Shashthi', 'সপ্তমী': 'Saptami', 'অষ্টমী': 'Ashtami',
  'নবমী': 'Navami', 'দশমী': 'Dashami', 'একাদশী': 'Ekadashi', 'দ্বাদশী': 'Dwadashi',
  'ত্রয়োদশী': 'Trayodashi', 'চতুর্দশী': 'Chaturdashi', 'পূর্ণিমা': 'Purnima', 'অমাবস্যা': 'Amavasya',
  'অশ্লেষা': 'Ashlesha', 'মঘা': 'Magha', 'পূর্বফাল্গুনী': 'Purva Phalguni', 'উত্তরফাল্গুনী': 'Uttara Phalguni',
  'চিত্রা': 'Chitra', 'স্বাতী': 'Swati', 'বিশাখা': 'Vishakha', 'অনুরাধা': 'Anuradha', 'মূলা': 'Mula',
  'পূর্বাষাঢ়া': 'Purva Ashadha', 'উত্তরাষাঢ়া': 'Uttara Ashadha', 'শ্রবণা': 'Shravana', 'শতভিষা': 'Shatabhisha',
  'পূর্বভাদ্রপদ': 'Purva Bhadrapada', 'উত্তরভাদ্রপদ': 'Uttara Bhadrapada', 'রেবতী': 'Revati',
  'অশ্বিনী': 'Ashwini', 'ভরণী': 'Bharani', 'কৃত্তিকা': 'Krittika', 'রোহিণী': 'Rohini', 'আর্দ্রা': 'Ardra',
  'পুনর্বসু': 'Punarvasu', 'পুষ্যা': 'Pushya', 'হস্তা': 'Hasta', 'জ্যেষ্ঠা': 'Jyeshtha',
  'ধনিষ্ঠা': 'Dhanishtha', 'মৃগশিরা': 'Mrigashira',
  'ইন্দ্র': 'Indra', 'বৈধৃতি': 'Vaidhriti', 'বিষ্কম্ভ': 'Vishkambha', 'প্রীতি': 'Priti',
  'সৌভাগ্য': 'Saubhagya', 'শোভন': 'Shobhana', 'অতিগণ্ড': 'Atiganda', 'সুকর্মা': 'Sukarma',
  'শূল': 'Shula', 'গণ্ড': 'Ganda', 'বৃদ্ধি': 'Vriddhi', 'ধ্রুব': 'Dhruva', 'ব্যাঘাত': 'Vyaghata',
  'বজ্র': 'Vajra', 'সিদ্ধি': 'Siddhi', 'ব্যতীপাত': 'Vyatipata', 'বরীয়ান': 'Variyan', 'পরিঘ': 'Parigha',
  'সিদ্ধ': 'Siddha', 'সাধ্য': 'Sadhya', 'শুভ': 'Shubha', 'শুক্ল': 'Shukla', 'ব্রহ্ম': 'Brahma',
  'আয়ুষ্মান': 'Ayushman', 'ধৃতি': 'Dhriti', 'হর্ষণ': 'Harshana', 'শিব': 'Shiva',
  'বিষ্টি': 'Vishti', 'বালব': 'Balava', 'তৈতিল': 'Taitila', 'বণিজ': 'Vanija', 'কৌলব': 'Kaulava',
  'গর': 'Gara', 'চতুষ্পদ': 'Chatushpada', 'বব': 'Bava', 'কিমস্তুঘ্ন': 'Kimstughna', 'শকুনি': 'Shakuni',
  'সরস্বতী পূজা': 'Saraswati Puja', 'মহাশিবরাত্রি': 'Maha Shivaratri', 'পয়লা বৈশাখ': 'Poila Boishakh',
}));

export function name(bn: string) {
  const spelling = latin.get(bn);
  if (!spelling) throw new Error('Missing transliteration for a public label');
  return { bn, latin: spelling };
}

export const monthNames = months.map((bn, i) => ({
  bn, latin: monthSlugs[i][0].toUpperCase() + monthSlugs[i].slice(1),
}));
