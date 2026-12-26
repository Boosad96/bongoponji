import { expect, it, vi } from 'vitest';
import { eligiblePage, indexablePaths, lastModified, pages } from '../src/lib/routes';
import { pageMetadata, publicationMeta } from '../src/lib/metadata';
import { festivalAnswer } from '../src/lib/answer-copy';
import { verifiedFestivals } from '../src/lib/verified-festivals';
import { methodologyFaq } from '../src/data/faq';
import { publicEmail } from '../src/lib/site';

const site = new URL('https://bongoponji.com/');
const copy = { title: 'পঞ্জিকা', description: 'কলকাতার পঞ্জিকা' };

it('requires distinct published intents and keeps all gated pages closed', () => {
  expect(indexablePaths).toHaveLength(132);
  expect(indexablePaths).toContain('/mcp-server/');
  expect(indexablePaths).toContain('/panchang-reddit/');
  expect(lastModified('/panchang-reddit/')).toBe('2026-12-20');
  expect(indexablePaths).not.toContain('/mcp');
  expect(lastModified('/mcp-server/')).toBe('2026-12-16');
  expect(new Set(indexablePaths).size).toBe(indexablePaths.length);
  const seen = new Set<string>();
  for (const page of pages) {
    const path = '/' + page.slug + '/';
    const meta = pageMetadata(page);
    const policy = publicationMeta(site, new URL(path, site), meta);
    expect(policy.indexable).toBe(!page.noindex);
    expect(policy.indexable).toBe(indexablePaths.includes(path));
    expect(policy.canonical?.pathname).toBe(path);
    expect(seen.has(meta.description)).toBe(false);
    seen.add(meta.description);
    for (const link of page.links ?? []) {
      expect(pages.some(other => '/' + other.slug + '/' === link.href), link.href).toBe(true);
    }
    if (page.kind === 'pending') expect(eligiblePage({ ...page, noindex: false })).toBe(false);
  }
  expect(eligiblePage({ ...copy, kind: 'text', slug: 'unreviewed' })).toBe(false);
  expect(eligiblePage({ ...copy, kind: 'gregorian', slug: 'calendar/2031', year: 2031 })).toBe(false);
  expect(eligiblePage({ ...copy, kind: 'text', slug: 'calendar', description: ' ' })).toBe(false);
});

it('does not promote a changed observance or generate an answer from its slug alone', () => {
  const event = verifiedFestivals[0];
  const page = pages.find(item => item.festival === event)!;
  const changed = { ...event, date: verifiedFestivals[1].date } as typeof event;
  expect(eligiblePage({ ...page, festival: changed })).toBe(false);
  expect(festivalAnswer(changed)).toBeNull();
  expect(festivalAnswer({ ...event, bengaliDate: '' })).toBeNull();
});

it('keeps the canonical path on query variants and suppresses review and error canonicals', () => {
  const url = new URL('/panjika/today/?city=dhaka', site);
  const filtered = publicationMeta(site, url, copy);
  expect(filtered.indexable).toBe(false);
  expect(filtered.canonical?.href).toBe(site.origin + '/panjika/today/');
  expect(publicationMeta(undefined, url, copy).canonical).toBeUndefined();
  expect(publicationMeta(site, url, { ...copy, noCanonical: true }).canonical).toBeUndefined();
  expect(publicationMeta(site, new URL('/tools/search/', site), copy).indexable).toBe(false);
});

it('uses content revisions independent of the build date', () => {
  const revisions = indexablePaths.map(lastModified);
  try {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2030-09-09'));
    expect(indexablePaths.map(lastModified)).toEqual(revisions);
  } finally { vi.useRealTimers(); }
  expect(() => lastModified('/corrections/')).toThrow();
});

it('keeps the visible verification FAQ tied to the site policy and contact address', () => {
  expect(methodologyFaq.map(item => item.answer).join(' ')).toContain(publicEmail);
  const sunrise = methodologyFaq.find(item => item.question === 'তিথি কখন ধরা হয়?')!;
  expect(sunrise.answer).toContain('সূর্যোদয়');
  expect(sunrise.answer).toContain('এক মিনিট');
});
