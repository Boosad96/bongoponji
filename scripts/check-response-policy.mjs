// Verify the published response contract on a local Pages package only.
import assert from 'node:assert/strict';
const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 8802);
for (const path of ['/', '/panjika/today/', '/calendar/2027/', '/widgets/embed/']) {
  const response = await fetch(origin + path, { redirect: 'error' });
  assert.equal(response.status, 200, path);
  const headers = response.headers;
  assert.equal(headers.get('x-content-type-options'), 'nosniff');
  for (const permission of ['camera', 'geolocation', 'microphone']) {
    assert(headers.get('permissions-policy')?.includes(permission + '=()'));
  }
  if (path === '/widgets/embed/') {
    assert.equal(headers.get('referrer-policy'), 'no-referrer');
    assert(!headers.has('x-frame-options'));
    const policy = headers.get('content-security-policy')?.split(';').map(rule => rule.trim());
    for (const rule of ["base-uri 'none'", "object-src 'none'", "frame-ancestors 'self' https: http:"]) {
      assert(policy?.includes(rule), rule);
    }
  } else {
    assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.equal(headers.get('x-frame-options'), 'SAMEORIGIN');
  }
  if (path !== '/calendar/2027/') assert.match(headers.get('cache-control'), /\bno-store\b/);
  await response.body.cancel();
  console.log(path, 'policy matched');
}
