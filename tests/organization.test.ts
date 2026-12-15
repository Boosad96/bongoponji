import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { organizationLd, organizationSameAs } from '../src/lib/organization';
import { indexablePaths } from '../src/lib/routes';
import { llmsFull, llmsShort } from '../src/lib/llms';

it('uses the local organization logo and omits an X profile', () => {
  const organization = organizationLd('https://bongoponji.com');
  expect(organization['@id']).toBe('https://bongoponji.com/#organization');
  expect(organization.name).toBe('Bongoponji');
  expect(organization.alternateName).toBe('বঙ্গপঞ্জি');
  expect(organization.url).toBe('https://bongoponji.com/');
  expect(organization.foundingDate).toBe('2026-11-27');
  expect(organization.founder).toEqual({
    '@type': 'Person',
    '@id': 'https://bongoponji.com/about/#founder',
    name: 'Abhishek Debsharma',
    url: 'https://bongoponji.com/about/',
  });
  expect(organization.knowsLanguage).toBe('bn');
  expect(organization.sameAs).toEqual([...organizationSameAs]);
  expect(organization.sameAs.join(' ')).not.toMatch(/x\.com|twitter\.com/);
  expect(organization.logo).toBe('https://bongoponji.com/logo.png');
  expect(organization.email).toBe('hello@bongoponji.com');
  expect(existsSync(new URL('../public/logo.png', import.meta.url))).toBe(true);
});

it('keeps llms files inside the sitemap URL set', () => {
  const paths = (text: string) => [...text.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => new URL(match[1]).pathname);
  const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
  const full = readFileSync(new URL('../public/llms-full.txt', import.meta.url), 'utf8');
  for (const path of paths(llms)) expect(indexablePaths).toContain(path);
  expect(llms).not.toContain('/tools/birthday/');
  expect(llms).not.toContain('maha-shivaratri');
  expect(llms).not.toContain('poila-boishakh');
  expect(paths(full).sort()).toEqual([...indexablePaths].sort());
  expect(llms).toBe(llmsShort());
  expect(full).toBe(llmsFull());
});
