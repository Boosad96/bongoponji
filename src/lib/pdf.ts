// Single A4 page. Keep the browser's Bengali shaping intact in the JPEG.
// The companion HTML calendar remains the accessible text version.
export function a4Pdf(jpeg: Blob, width: number, height: number) {
  const parts: BlobPart[] = [];
  const offsets = [0];
  let size = 0;
  const encoder = new TextEncoder();
  function write(value: string | Blob) {
    const bytes = typeof value === 'string' ? encoder.encode(value) : value;
    parts.push(bytes);
    size += bytes instanceof Blob ? bytes.size : bytes.byteLength;
  }
  function object(body: string, stream?: Blob) {
    const id = offsets.push(size) - 1;
    write(id + ' 0 obj\n<< ' + body);
    if (stream) {
      write(' /Length ' + stream.size + ' >>\nstream\n');
      write(stream);
      write('\nendstream');
    } else write(' >>');
    write('\nendobj\n');
  }
  write('%PDF-1.4\n%âãÏÓ\n');
  object('/Type /Catalog /Pages 2 0 R');
  object('/Type /Pages /Kids [3 0 R] /Count 1');
  object('/Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Sheet 4 0 R >> >> /Contents 5 0 R');
  object(`/Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`, jpeg);
  object('', new Blob(['q 595.28 0 0 841.89 0 0 cm /Sheet Do Q']));
  const xref = size;
  write('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
  for (const offset of offsets.slice(1)) write(String(offset).padStart(10, '0') + ' 00000 n \n');
  write(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}
