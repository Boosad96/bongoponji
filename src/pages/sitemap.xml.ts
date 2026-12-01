import type { APIRoute } from 'astro';
import { indexablePaths, lastModified } from '../lib/routes';
export const GET: APIRoute = ({ site }) => {
  const built = new Date().toISOString().slice(0, 10);
  const entries = site ? indexablePaths.map(path => {
    const loc = new URL(path, site).href;
    return `<url><loc>${loc}</loc><lastmod>${lastModified(path, built)}</lastmod></url>`;
  }) : [];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`, {
    headers: {'Content-Type':'application/xml; charset=utf-8'},
  });
};
