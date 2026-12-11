export async function onRequestGet({ request }) {
  const input = new URL(request.url);
  const target = new URL('https://api.lolicon.app/setu/v2');
  target.search = input.search;
  target.searchParams.set('r18', '0');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  try {
    const response = await fetch(target.toString(), {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
      redirect: 'follow',
    });
    const text = await response.text();
    let body;
    try { body = JSON.parse(text); } catch {
      return new Response(JSON.stringify({ error: '上游返回的内容不是有效 JSON，请稍后重试。', code: 'UPSTREAM_NOT_JSON', upstreamStatus: response.status, upstreamType: response.headers.get('content-type'), detail: text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 800), data: [] }), { status: 502, headers });
    }
    if (Array.isArray(body.data)) body.data = body.data.filter(item => item && item.r18 === false);
    return new Response(JSON.stringify(body), { status: response.status, headers });
  } catch (error) {
    const timeout = error.name === 'AbortError';
    return new Response(JSON.stringify({ error: timeout ? '上游接口请求超时，请稍后重试。' : '无法连接上游接口，请稍后重试。', code: timeout ? 'UPSTREAM_TIMEOUT' : 'UPSTREAM_FETCH_FAILED', detail: String(error.message || error).slice(0, 240), data: [] }), { status: timeout ? 504 : 502, headers });
  } finally {
    clearTimeout(timer);
  }
}
