import { months } from './bengali';
import listing from '../../metadata/listing.json';

export const { serverInfo, urls, tools, cases } = listing;
export const url = (key: keyof typeof urls) => new URL(urls[key], serverInfo.websiteUrl).href;
export const keywords = Object.values(listing.keywords).flat();
export const install = listing.install.map(item => ({
  ...item, code: item.code?.replace('{endpoint}', url('endpoint')),
}));
export const examples = Object.entries(cases).map(([name, example]) => ({
  name, title: tools[name as keyof typeof tools].title, ...example,
}));

export function discoveryText(full: boolean) {
  return [
    '# ' + serverInfo.title, '', listing.oneLiner, listing.english,
    ...(full ? ['', listing.long, '', ...listing.guide] : []),
    '', '## বাংলা পঞ্জিকা · Read-only MCP',
    listing.instructions, 'Streamable HTTP · ' + url('endpoint') + ' · no authentication',
    'Documentation · ' + url('documentation'), '',
    ...examples.map(item => `- ${item.name} — ${item.title} · ${item.query}`),
    '', ...listing.examples, '', '## সংযোগ · Installation',
    ...install.map(item => '- ' + item.client + ' — ' + item.bn + ' ' + item.en +
      (item.code ? '\n  `' + item.code + '`' : '')),
    ...(full ? ['', '## বাংলা মাস · Month names', months.join(' · '),
      '', '## সাধারণ প্রশ্ন', ...listing.faq.map(item => item.question + ' ' + item.answer),
      '', '## References', url('card'), url('catalog'), url('openapi')] : []),
  ];
}
