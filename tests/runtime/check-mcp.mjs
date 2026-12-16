// Exercise the actual Pages entry in workerd, including its lazy server module.
export async function checkMcp(worker, ctx, check) {
  const base = 'https://bongoponji.example';
  const fetchLocal = (path, init, env = {}) => worker.fetch(new Request(base + path, init), env, ctx);
  const sample = crypto.randomUUID();
  for (const [path, key, json] of [
    ['/.well-known/openai-apps-challenge', 'OPENAI_APPS_CHALLENGE_TOKEN', false],
    ['/.well-known/google-connected-apps', 'GOOGLE_CONNECTED_APPS_TOKEN', true],
  ]) {
    for (const value of [undefined, '', '  ']) {
      const off = await fetchLocal(path, {}, { [key]: value });
      check(off.status === 404 && !off.headers.has('Location'), 'Unset verification must return 404');
    }
    const response = await fetchLocal(path, {}, { [key]: sample });
    check(response.status === 200 && !response.headers.has('Location'), 'Direct challenge response required');
    check(response.headers.get('Cache-Control') === 'no-store', 'Verification must not be cached');
    check(response.headers.get('Content-Type').startsWith(json ? 'application/json' : 'text/plain'), 'Verification MIME');
    check((await response.text()) === (json ? JSON.stringify({ token: sample }) : sample), 'Verification payload mismatch');
    check((await fetchLocal(path, { method: 'POST' }, { [key]: sample })).status === 405, 'Read only verification');
  }
  const post = (body, headers = {}) => fetchLocal('/mcp', {
    method: 'POST', body,
    headers: { Accept: 'application/json, text/event-stream', 'Content-Type': 'application/json', ...headers },
  });
  const rpc = (method, params, id) => post(JSON.stringify({ jsonrpc: '2.0', id, method, params }));
  const get = await fetchLocal('/mcp');
  check(get.status === 405 && get.headers.get('Allow') === 'POST', 'No standalone event stream');
  const request = JSON.stringify({ jsonrpc: '2.0', id: 7, method: 'tools/call',
    params: { name: 'get_sunrise_sunset', arguments: { date: '2027-02-11' } } });
  for (const Origin of [undefined, base, 'https://chatgpt.com', 'https://claude.ai', 'https://gemini.google.com',
    'https://platform.openai.com', 'https://api.openai.com', 'https://api.anthropic.com', 'https://generativelanguage.googleapis.com']) {
    const answer = await post(request, Origin ? { Origin } : {});
    check(answer.status === 200 && (await answer.json()).result.structuredContent.verified, 'Client Origin ' + Origin);
    check(!answer.headers.has('Access-Control-Allow-Origin'), 'No browser CORS grant');
  }
  for (const Origin of ['null', '', 'https://other.example', 'https://chatgpt.com.example', 'http://claude.ai',
    'https://gemini.google.com:8443', 'https://gemini.google.com, https://other.example']) {
    check((await post(request, { Origin })).status === 403, 'Unexpected Origin ' + Origin);
  }
  check((await post('{}', { Accept: 'text/plain' })).status === 406, 'Unexpected accept type');
  check((await post('{}', { 'Content-Type': 'text/plain' })).status === 415, 'Unexpected content type');
  check((await post('{')).status === 400, 'Malformed JSON');
  check((await post(' '.repeat(65537))).status === 413, 'Bound request size');
  const init = await rpc('initialize', {
    protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'local-check', version: '1' },
  }, 1);
  check(init.status === 200 && !init.headers.has('Location') && !init.headers.has('Mcp-Session-Id'), 'Direct stateless initialization');
  check(init.headers.get('Cache-Control') === 'no-store', 'RPC envelopes must never be cached');
  const envelope = await init.json();
  check(envelope.id === 1 && envelope.result.protocolVersion === '2025-11-25', 'Negotiation failed');
  check((await rpc('notifications/initialized', {})).status === 202, 'Notification was not accepted');
  const tools = await (await rpc('tools/list', {}, 2)).json();
  check(tools.result.tools.length === 5, 'Worker tool discovery');
  const call = await rpc('tools/call', { name: 'get_panjika_for_date', arguments: { date: '2026-11-27' } }, 3);
  const result = (await call.json()).result.structuredContent;
  check(result.verified && result.tithi.name.bn === 'তৃতীয়া', 'Worker tool execution');
  const page = await (await fetchLocal(result.source_url.slice('https://bongoponji.com'.length))).text();
  check(page.includes(result.tithi.name.bn) && page.includes(result.nakshatra.name.bn), 'Source URL should show the same day');
}
