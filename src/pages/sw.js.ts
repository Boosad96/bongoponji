import type { APIRoute } from 'astro';
import worker from '../offline/worker.js?raw';
import fallback from '../offline/fallback.html?raw';
import { bengaliTimeLabel } from '../lib/dates';

// Each packaged build gets its own cache, shared by neither previews nor prior releases.
export const GET: APIRoute = () => {
  const built = new Date();
  const label = bengaliTimeLabel(built, 'Asia/Kolkata');
  const config = { version: built.toISOString(), html: fallback.replace('{{built}}', label) };
  return new Response(`const offline = ${JSON.stringify(config)};\n${worker}`, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' },
  });
};
