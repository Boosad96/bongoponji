import listing from '../../metadata/listing.json';
import { discoveryText } from './mcp-listing';
import { guidePages, indexablePaths, pages, redditExplainerPath } from './routes';
import { dailyCopy, pageMetadata, type Copy } from './metadata';
import { verifiedFestivals } from './verified-festivals';

const descriptions = new Map<string, Copy>(Object.entries(dailyCopy));
descriptions.set(listing.urls.documentation, { title: listing.serverInfo.title, description: listing.oneLiner });
descriptions.set(redditExplainerPath, {
  title: 'Bangla Panchang on Reddit · পঞ্জিকা কী, কীভাবে যাচাই হয়',
  description: 'For Reddit readers asking what a Bangla panchang (panjika) is: tithi, nakshatra and sunrise explained in English and Bengali, and how Bongoponji verifies each day against the IMD Rashtriya Panchang before publishing.',
});
for (const page of pages) descriptions.set('/' + page.slug + '/', pageMetadata(page));
for (const guide of guidePages) descriptions.set(guide.path, { title: guide.title, description: guide.description });

function directory(paths: string[], origin: string) {
  return paths.map(path => {
    const copy = descriptions.get(path);
    if (!copy || !indexablePaths.includes(path)) throw new Error('Ineligible discovery link ' + path);
    return `- [${copy.title}](${origin}${path}) — ${copy.description}`;
  });
}

export function llmsFull(origin = 'https://bongoponji.com') {
  return [...discoveryText(true), '', ...directory(indexablePaths, origin), ''].join('\n');
}

export function llmsShort(origin = 'https://bongoponji.com') {
  const links = (paths: string[]) => directory(paths, origin);
  return [...discoveryText(false), '', '## Daily and civil calendars',
    ...links([...Object.keys(dailyCopy), '/calendar/', '/calendar/2027/', '/calendar/bengali-year/1434/']),
    '', '## Tools', ...links(['/tools/date-converter/', '/tools/bengali-birthday/', '/tools/age-calculator/']),
    '', '## Verified observances',
    ...links(['/festivals/', ...verifiedFestivals.map(event => `/festivals/${event.slug}/${event.date.slice(0,4)}/`)]),
    '', '## Methods and publisher', ...links(['/guides/', '/guides/tithi/', '/guides/nakshatra/', '/guides/bengali-calendar-systems/', '/guides/how-to-read-panjika/', '/methodology/', '/sources/', '/about/', '/contact/', '/privacy/', '/terms/']),
    '',
  ].join('\n');
}
