import { sheet } from './canvas';
import type { Card } from './cards';

export type CardText = Pick<Card, 'region' | 'title' | 'subtitle' | 'note'>;

export async function cardCanvas(card: CardText, portrait = false) {
  const width = portrait ? 1080 : 1200;
  const height = portrait ? 1080 : 630;
  const { canvas, ctx, label } = await sheet(width, height, '#56172b');
  const gold = '#ffcf84', white = '#fff8ed';
  ctx.save();
  ctx.translate(width - 80, 74);
  ctx.strokeStyle = gold;
  ctx.globalAlpha = .42;
  ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    ctx.rotate(Math.PI / 12);
    ctx.beginPath();
    ctx.ellipse(0, -133, 22, 123, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  const space = width - 152;
  label('বঙ্গপঞ্জি', 76, height * .14, 44, gold, space);
  label(card.region, 76, height * .30, 36, white, space);
  label(card.title, 76, height * .47, 84, white, space);
  label(card.subtitle, 76, height * .63, 46, gold, space);
  ctx.fillStyle = gold;
  ctx.fillRect(76, height * .75, space, 2);
  label(card.note, 76, height * .86, 32, white, space);
  return canvas;
}
