import { expect, it } from 'vitest';
import { converterAnswer, festivalAnswer, homeAnswer } from '../src/lib/answer-copy';
import { verifiedFestivals } from '../src/lib/verified-festivals';

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean);

it('keeps the answer paragraphs inside 40 to 60 words and on verified facts', () => {
  const home = homeAnswer('কলকাতা', '১২ অগ্রহায়ণ ১৪৩৩');
  const dhaka = homeAnswer('ঢাকা', '১ বৈশাখ ১৪৩৩');
  for (const text of [home, dhaka, converterAnswer()]) {
    expect(words(text).length).toBeGreaterThanOrEqual(40);
    expect(words(text).length).toBeLessThanOrEqual(60);
  }
  expect(home).toContain('১২ অগ্রহায়ণ ১৪৩৩');
  expect(home).toContain('বাংলাদেশের সংশোধিত নাগরিক বর্ষপঞ্জি');
  expect(home).not.toContain('প্রকাশের অনুমোদন অপেক্ষমাণ');
  expect(converterAnswer()).toContain('১৬ অক্টোবর ২০১৯');
  expect(converterAnswer()).toContain('৩১ ডিসেম্বর ২০৯৯');

  const slugs = ['saraswati-puja', 'shivaratri', 'pohela-boishakh'];
  expect(verifiedFestivals.map(festival => festival.slug)).toEqual(slugs);
  for (const festival of verifiedFestivals) {
    const text = festivalAnswer(festival);
    expect(text).toBeTruthy();
    expect(words(text!).length).toBeGreaterThanOrEqual(40);
    expect(words(text!).length).toBeLessThanOrEqual(60);
    expect(text).toContain(festival.bengaliDate);
    expect(text).not.toMatch(/\d{1,2}:\d{2}/);
  }
  expect(festivalAnswer({ slug: 'durga-puja', date: '2026-10-17', bengaliDate: '১ আশ্বিন ১৪৩৩' })).toBeNull();
});
