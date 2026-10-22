import { gzipSync } from "node:zlib";
// Production-equivalent static preview: directory indexes, slash redirects and real 404s.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

export function createStaticServer({ root = 'dist', base = process.env.VITE_BASE_PATH || '/' } = {}) {
  const directory = resolve(root);
  const prefix = base.replace(/\/$/, '');
  return createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://localhost');
      let path = decodeURIComponent(url.pathname);
      if (prefix && path !== prefix && !path.startsWith(`${prefix}/`)) throw new Error('Not found');
      path = path.slice(prefix.length) || '/';
      let file = resolve(directory, `.${path}`);
      if (!file.startsWith(`${directory}${sep}`) && file !== directory) throw new Error('Not found');
      if ((await stat(file)).isDirectory()) {
        if (!url.pathname.endsWith('/')) {
          response.writeHead(301, { Location: `${url.pathname}/${url.search}` }); response.end(); return;
        }
        file = resolve(file, 'index.html');
      }
      const body = await readFile(file);
      const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
      const contentType = types[extname(file)] || 'application/octet-stream';
      const compress = /text|xml|json/.test(contentType) && /gzip/.test(request.headers['accept-encoding'] || '');
      response.writeHead(200, { 'Content-Type': contentType, 'Vary': 'Accept-Encoding',
        ...(compress ? { 'Content-Encoding': 'gzip' } : {}),
      });
      response.end(compress ? gzipSync(body) : body);
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(await readFile(resolve(directory, '404.html')));
    }
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 4173);
  createStaticServer().listen(port, '127.0.0.1', () => console.log(`Static preview: http://127.0.0.1:${port}${process.env.VITE_BASE_PATH || '/'}`));
}
