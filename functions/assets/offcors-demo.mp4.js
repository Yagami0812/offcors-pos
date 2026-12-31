const VIDEO_PATH = '/assets/offcors-demo.mp4';

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (match[1] === '' && match[2] === '')) return null;
  let start, end;
  if (match[1] === '') {
    const suffix = Number(match[2]);
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= size) return 'invalid';
  return { start, end };
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return env.ASSETS.fetch(request);
  }

  const full = await env.ASSETS.fetch(new Request(new URL(VIDEO_PATH, request.url).toString(), { method: 'GET' }));
  if (full.status !== 200) return env.ASSETS.fetch(request);

  const body = new Uint8Array(await full.arrayBuffer());
  const size = body.byteLength;
  const headers = new Headers(full.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.delete('Content-Encoding');
  headers.delete('ETag');

  if (request.method === 'HEAD') {
    headers.set('Content-Length', String(size));
    return new Response(null, { status: 200, headers });
  }

  const rangeHeader = request.headers.get('Range');
  const range = rangeHeader ? parseRange(rangeHeader, size) : null;
  if (range === 'invalid') {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}`, 'Accept-Ranges': 'bytes' } });
  }
  if (!range) {
    headers.set('Content-Length', String(size));
    return new Response(body, { status: 200, headers });
  }

  headers.set('Content-Range', `bytes ${range.start}-${range.end}/${size}`);
  headers.set('Content-Length', String(range.end - range.start + 1));
  return new Response(body.slice(range.start, range.end + 1), { status: 206, headers });
}
