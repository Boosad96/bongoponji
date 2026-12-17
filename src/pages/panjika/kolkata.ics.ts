import type { APIRoute } from 'astro';
import { kolkataPanjikaCalendar } from '../../lib/feeds';

export const GET: APIRoute = ({ site }) => new Response(kolkataPanjikaCalendar(site?.href), {
  headers: {
    'Content-Type': 'text/calendar; charset=utf-8',
    'Content-Disposition': 'inline; filename="panjika-kolkata.ics"',
  },
});
