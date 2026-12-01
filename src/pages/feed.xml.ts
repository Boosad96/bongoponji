import type { APIRoute } from 'astro';
import { verifiedFeed } from '../lib/feeds';
export const GET: APIRoute = ({ site }) => new Response(verifiedFeed(site?.href), {
  headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' },
});
