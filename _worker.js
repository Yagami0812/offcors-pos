// Cloudflare Pages serves static assets as 200 for Range requests, so the
// browser cannot seek in the demo video. This worker answers Range requests
// for the video with 206 and the requested bytes. All other requests go to
// the static assets as before.
const VIDEO_PATH = '/assets/offcors-demo.mp4';

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (match[1] === '' && match[2] === '')) return null;
  let start;
  let end;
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isVideo = url.pathname === VIDEO_PATH && (request.method === 'GET' || request.method === 'HEAD');
    if (!isVideo) return env.ASSETS.fetch(request);

    // Always read the full asset, then slice it for the requested range.
    const full = await env.ASSETS.fetch(new Request(new URL(VIDEO_PATH, url).toString(), { method: 'GET' }));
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
      return new Response(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${size}`, 'Accept-Ranges': 'bytes' },
      });
    }
    if (!range) {
      headers.set('Content-Length', String(size));
      return new Response(body, { status: 200, headers });
    }

    headers.set('Content-Range', `bytes ${range.start}-${range.end}/${size}`);
    headers.set('Content-Length', String(range.end - range.start + 1));
    return new Response(body.slice(range.start, range.end + 1), { status: 206, headers });
  },
};
