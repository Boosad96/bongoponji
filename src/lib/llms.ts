import { indexablePaths, pages } from './routes';
import { dailyCopy, pageMetadata, type Copy } from './metadata';
import { verifiedFestivals } from './verified-festivals';

const descriptions = new Map<string, Copy>(Object.entries(dailyCopy));
for (const page of pages) descriptions.set('/' + page.slug + '/', pageMetadata(page));

function directory(paths: string[], origin: string) {
  return paths.map(path => {
    const copy = descriptions.get(path);
    if (!copy || !indexablePaths.includes(path)) throw new Error('Ineligible discovery link ' + path);
    return `- [${copy.title}](${origin}${path}) — ${copy.description}`;
  });
}

const intro = [
  '# Bongoponji (বঙ্গপঞ্জি)',
  '> Bangladesh civil dates follow the revised calendar. Kolkata sunrise observations and West Bengal festival dates have separate verification requirements. Coverage is partial.',
];

export function llmsFull(origin = 'https://bongoponji.com') {
  return [...intro, '', ...directory(indexablePaths, origin), ''].join('\n');
}

export function llmsShort(origin = 'https://bongoponji.com') {
  const links = (paths: string[]) => directory(paths, origin);
  return [...intro, '', '## Daily and civil calendars',
    ...links([...Object.keys(dailyCopy), '/calendar/', '/calendar/2027/', '/calendar/bengali-year/1434/']),
    '', '## Tools', ...links(['/tools/date-converter/', '/tools/bengali-birthday/', '/tools/age-calculator/']),
    '', '## Verified observances',
    ...links(['/festivals/', ...verifiedFestivals.map(event => `/festivals/${event.slug}/${event.date.slice(0,4)}/`)]),
    '', '## Methods and publisher', ...links(['/methodology/', '/sources/', '/about/', '/contact/', '/privacy/', '/terms/']),
    '',
  ].join('\n');
}
