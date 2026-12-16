import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import listing from '../metadata/listing.json';
import plugin from '../plugin/plugin.json';
import mcp from '../plugin/mcp.json';
import registry from '../server.json';
import { url, keywords, serverInfo } from '../src/lib/mcp-listing';
import { mcpDocumentationPath } from '../src/lib/routes';

const text = (path: string) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

it('matches the OpenAI package fields and limits from the owner brief', () => {
  expect(plugin.name).toBe(serverInfo.title);
  expect(plugin.short_description).toBe(listing.short);
  expect(plugin.short_description.length).toBeLessThanOrEqual(30);
  expect(plugin.description).toBe(listing.long);
  expect(plugin.description.length).toBeLessThanOrEqual(4000);
  expect(plugin.category).toBe(listing.categories[0]);
  expect(plugin.capabilities).toEqual(['read']);
  expect(plugin.keywords).toEqual(keywords);
  expect(plugin.keywords).toHaveLength(61);
  expect(plugin.countries).toEqual(['IN', 'BD']);
  expect(plugin.availability).toBe(listing.availability);
  expect(plugin.starter_prompts).toEqual(listing.starters);
  expect(plugin.starter_prompts).toHaveLength(3);
  expect(plugin.starter_prompts.every(q => q.length <= 128)).toBe(true);
  expect(plugin.icon_url).toBe(serverInfo.icons[0].src);
  expect([plugin.website_url, plugin.support_url, plugin.privacy_policy_url, plugin.terms_of_service_url])
    .toEqual([serverInfo.websiteUrl, url('support'), url('privacy'), url('terms')]);
  expect(mcp.mcpServers).toEqual({
    [serverInfo.name]: { type: 'streamable-http', url: 'https://bongoponji.com/mcp', auth: { type: 'none' } },
  });
});

it('keeps the Registry, directory copy and discovery documents aligned by field', () => {
  const published = registry._meta['io.modelcontextprotocol.registry/publisher-provided'];
  expect(registry).toMatchObject({
    title: serverInfo.title, version: serverInfo.version, description: listing.registryDescription,
    name: listing.namespace + '/' + serverInfo.name, icons: serverInfo.icons,
    remotes: [{ type: 'streamable-http', url: url('endpoint') }],
  });
  expect(published).toEqual({ description: listing.long, keywords, documentation: url('documentation'), languages: listing.languages });
  expect(listing.urls.documentation).toBe(mcpDocumentationPath);
  for (const file of ['claude/LISTING.md', 'google/LISTING.md', 'public/llms.txt', 'public/llms-full.txt']) {
    const copy = text(file);
    for (const field of [serverInfo.title, listing.oneLiner, url('endpoint'), url('documentation')]) {
      expect(copy, file).toContain(field);
    }
    if (file === 'claude/LISTING.md' || file === 'public/llms-full.txt') expect(copy).toContain(listing.long);
  }
  const full = text('public/llms-full.txt').toLowerCase();
  expect(keywords.filter(key => !full.includes(key.toLowerCase()))).toEqual([]);
  expect(text('SUBMISSION.md')).toContain('Claude directory submission is **DEFERRED**');
  expect(text('public/llms.txt')).toContain('Claude');
});
