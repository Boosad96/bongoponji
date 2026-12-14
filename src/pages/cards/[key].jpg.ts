import type { APIRoute } from 'astro';
import { dailyCard, festivalCard, type Card } from '../../lib/cards';
import { verifiedKolkataDays } from '../../lib/verified-day';
import { verifiedFestivals } from '../../lib/verified-festivals';

export const prerender = true;

export function getStaticPaths() {
  const days = verifiedKolkataDays().map(day => dailyCard(day.date, 'kolkata', 'কলকাতা', 'west-bengal'));
  return [...days, ...verifiedFestivals.map(festivalCard)].map(card => ({
    params: { key: card.key }, props: { card },
  }));
}

// Pango shapes the bundled font at build time. No renderer runs in the Worker.
export const GET: APIRoute<{ card: Card }> = async ({ props: { card } }) => {
  const { default: sharp } = await import('sharp');
  const fontfile = process.cwd() + '/scripts/fonts/NotoSansBengali.ttf';
  const gold = '#ffcf84';
  const petals = Array.from({length: 24}, (_, i) =>
    `<ellipse rx="22" ry="123" cy="-133" transform="rotate(${i * 15})"/>`).join('');
  const background = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#56172b"/>
    <g stroke="${gold}" fill="none" stroke-width="2">
      <g transform="translate(1120 74)" opacity=".42">${petals}<circle r="276"/><circle r="286"/></g>
      <path d="M76 470H1124" opacity=".6"/>
    </g></svg>`);
  const line = async (text: string, top: number, size: number, color = '#fff8ed') => {
    const input = await sharp({ text: {
      text: `<span foreground="${color}">${text.replaceAll('&','&amp;').replaceAll('<','&lt;')}</span>`,
      font: 'Noto Sans Bengali Bold ' + size, fontfile, rgba: true,
    }}).png().toBuffer({ resolveWithObject: true });
    if (input.info.width > 1048 || input.info.height > 112) throw new Error('Card text exceeds bounds');
    return { input: input.data, top, left: 76 };
  };
  const layers = await Promise.all([
    line('বঙ্গপঞ্জি', 62, 42, gold), line(card.region, 168, 36),
    line(card.title, 245, 84), line(card.subtitle, 370, 46, gold), line(card.note, 518, 32),
  ]);
  const bytes = await sharp(background).composite(layers).jpeg({ quality: 88 }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/jpeg' } });
};
