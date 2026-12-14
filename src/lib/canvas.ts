import { measure } from './measurement';
// Use the same locally bundled, shaping-capable Bengali font as the page.
const family = '"Noto Sans Bengali Variable"';
export async function sheet(width: number, height: number, background: string) {
  const fonts = await document.fonts.load('700 40px ' + family, 'বঙ্গপঞ্জি');
  if (!fonts.length) throw new Error('Bengali font unavailable');
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas unavailable');
  const ctx = context;
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);
  function label(text: string, x: number, y: number, size: number, color: string, width: number, center = false) {
    ctx.fillStyle = color;
    ctx.font = '700 ' + size + 'px ' + family;
    ctx.textAlign = center ? 'center' : 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y, width);
  }
  return { canvas, ctx, label };
}

export function encode(canvas: HTMLCanvasElement, mime = 'image/png'): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob(
    blob => blob?.type === mime ? resolve(blob) : reject(new Error('Encoding unavailable')), mime, .94));
}

export function download(file: Blob, name: string) {
  const anchor = document.createElement('a');
  anchor.download = name;
  anchor.href = URL.createObjectURL(file);
  anchor.click();
  // A browser-managed download has no observable save-completion signal.
  if (file.size) measure('download_handoff');
  setTimeout(() => URL.revokeObjectURL(anchor.href), 60000);
}
