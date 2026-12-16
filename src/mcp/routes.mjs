// Run before Astro's trailing-slash routing. Never read verification bindings at build time.
// Server-to-server clients normally omit Origin. Validate any supplied value
// against exact origins only. This is not authentication or a CORS grant.
const clientOrigins = new Set([
  'https://chatgpt.com', 'https://platform.openai.com', 'https://api.openai.com',
  'https://claude.ai', 'https://api.anthropic.com', 'https://gemini.google.com',
  'https://generativelanguage.googleapis.com',
]);
const endpoint = '/mcp';
const openai = '/.well-known/openai-apps-challenge';
const google = '/.well-known/google-connected-apps';
export const mcpPaths = [endpoint, openai, google];

function challenge(path, method, env) {
  if (!['GET', 'HEAD'].includes(method)) {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const value = path === google ? env.GOOGLE_CONNECTED_APPS_TOKEN : env.OPENAI_APPS_CHALLENGE_TOKEN;
  const token = typeof value === 'string' && value.trim();
  if (!token) return new Response(null, { status: 404 });
  const response = path === google ? Response.json({ token }) : new Response(token);
  return method === 'HEAD' ? new Response(null, { headers: response.headers }) : response;
}

export function withMcp(site, loadMcp) {
  return {
    async fetch(request, env, ctx) {
      const { pathname, origin } = new URL(request.url);
      if (!mcpPaths.includes(pathname)) return site.fetch(request, env, ctx);
      const caller = request.headers.get('Origin');
      let response;
      if (pathname !== endpoint) {
        response = challenge(pathname, request.method, env);
      } else if (caller !== null && caller !== origin && !clientOrigins.has(caller)) {
        response = new Response(null, { status: 403 });
      } else if (request.method !== 'POST') {
        // Stateless Streamable HTTP has no standalone event stream or session to delete.
        response = new Response(null, { status: 405, headers: { Allow: 'POST' } });
      } else {
        const { handleMcp } = await loadMcp();
        response = await handleMcp(request);
      }
      response.headers.set('Cache-Control', 'no-store');
      response.headers.set('X-Content-Type-Options', 'nosniff');
      response.headers.set('X-Robots-Tag', 'noindex');
      return response;
    },
  };
}
