import { publicEmail } from './site';

export const organizationSameAs = [
  'https://www.facebook.com/taramafollowers',
  'https://github.com/Boosad96/bongoponji',
  'https://www.quora.com/profile/Abhishek-Debsharma-1',
] as const;

export function organizationLd(origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: 'Bongoponji',
    logo: new URL('/logo.png', origin).href,
    alternateName: 'বঙ্গপঞ্জি',
    url: `${origin}/`,
    description: 'বাংলাদেশের নাগরিক বাংলা তারিখ, কলকাতার যাচাইকৃত দৈনিক পঞ্জিকা ও পশ্চিমবঙ্গের যাচাইকৃত উৎসব।',
    foundingDate: '2026-11-27',
    founder: {
      '@type': 'Person',
      '@id': `${origin}/about/#founder`,
      name: 'Abhishek Debsharma',
      url: `${origin}/about/`,
    },
    knowsAbout: ['Bengali calendar', 'Panchang', 'Tithi', 'Nakshatra', 'Bengali festivals', 'Date conversion'],
    knowsLanguage: 'bn',
    sameAs: [...organizationSameAs],
    email: publicEmail,
    contactPoint: {
      '@type': 'ContactPoint',
      email: publicEmail,
      contactType: 'customer support',
      availableLanguage: 'bn',
    },
  };
}
