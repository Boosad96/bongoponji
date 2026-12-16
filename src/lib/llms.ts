import listing from '../../metadata/listing.json';
import { discoveryText } from './mcp-listing';
import { indexablePaths, pages } from './routes';
import { dailyCopy, pageMetadata, type Copy } from './metadata';
import { verifiedFestivals } from './verified-festivals';

const descriptions = new Map<string, Copy>(Object.entries(dailyCopy));
descriptions.set(listing.urls.documentation, { title: listing.serverInfo.title, description: listing.oneLiner });
for (const page of pages) descriptions.set('/' + page.slug + '/', pageMetadata(page));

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
    '', '## Methods and publisher', ...links(['/methodology/', '/sources/', '/about/', '/contact/', '/privacy/', '/terms/']),
    '',
  ].join('\n');
}
