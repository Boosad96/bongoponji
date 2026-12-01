import type { APIRoute } from 'astro';
import { verifiedCalendar } from '../../lib/feeds';
export const GET: APIRoute = ({ site }) => new Response(verifiedCalendar(site?.href), {
  headers: {
    'Content-Type': 'text/calendar; charset=utf-8',
    'Content-Disposition': 'inline; filename="bongoponji-verified.ics"',
  },
});
