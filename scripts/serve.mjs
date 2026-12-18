import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { pageMetadata } from '../src/data/pageMetadata.js';
import { createInquiryHandler } from '../server/inquiries.mjs';

const root = fileURLToPath(new URL('../dist', import.meta.url));
const handleInquiry = createInquiryHandler();
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
};

async function serveFile(request, response, filename, status = 200) {
  const file = await stat(filename);
  if (!file.isFile()) throw Object.assign(new Error('Not a file'), { code: 'ENOENT' });

  const contentType = types[extname(filename)] ?? 'application/octet-stream';
  const compressible = /^(text\/|application\/xml)/u.test(contentType);
  const gzip = compressible && (request.headers['accept-encoding'] ?? '').split(',').some((entry) => /^(gzip|\*)(?:\s*;\s*q=(?!0(?:\.0*)?$)[\d.]+)?$/iu.test(entry.trim()));
  const etag = `W/"${file.size.toString(16)}-${Math.trunc(file.mtimeMs).toString(16)}${gzip ? '-gzip' : ''}"`;
  const cache = status === 404 || filename.endsWith('.html') ? 'no-cache'
    : filename.startsWith(resolve(root, 'assets') + sep) ? 'public, max-age=31536000, immutable'
      : 'public, max-age=3600';

  response.setHeader('Content-Type', contentType);
  response.setHeader('Cache-Control', cache);
  response.setHeader('ETag', etag);
  if (compressible) response.setHeader('Vary', 'Accept-Encoding');
  if (gzip) response.setHeader('Content-Encoding', 'gzip');
  if (status === 200 && request.headers['if-none-match'] === etag) {
    response.writeHead(304).end();
    return;
  }
  if (!gzip) response.setHeader('Content-Length', file.size);
  response.writeHead(status);
  if (request.method === 'HEAD') {
    response.end();
    return;
  }

  const stream = createReadStream(filename);
  await (gzip ? pipeline(stream, createGzip(), response) : pipeline(stream, response));
}

const server = createServer({ requestTimeout: 15_000, headersTimeout: 10_000 }, (request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  async function route() {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    if (pathname === '/api/inquiries') return handleInquiry(request, response);
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    const { path } = pageMetadata(pathname);
    if (path) return serveFile(request, response, resolve(root, '.' + path, 'index.html'));

    const file = resolve(root, '.' + decodeURIComponent(pathname));
    if (file.startsWith(root + sep) && types[extname(file)] && !file.endsWith('.html')) {
      try {
        await serveFile(request, response, file);
        return;
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
    }
    return serveFile(request, response, resolve(root, '404.html'), 404);
  }

  route().catch((error) => {
    if (response.headersSent) response.destroy();
    else response.writeHead(error instanceof URIError ? 400 : 500).end();
  });
});

await stat(resolve(root, 'index.html'));
const port = Number(process.env.PORT ?? 4173);
server.listen(port, process.env.HOST ?? '127.0.0.1', () => {
  console.log(`KGT Ventures listening on port ${server.address().port}`);
});
