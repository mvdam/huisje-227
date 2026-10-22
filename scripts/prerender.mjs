import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { build } from 'vite';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';

const temporary = await mkdtemp('.seo-build-');
try {
  await build({ publicDir: false, build: { ssr: 'src/entry-server.tsx', outDir: temporary, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } } } });
  const { render, applyRouteMetadata, canonicalUrl, PUBLIC_ROUTES } = await import(pathToFileURL(resolve(temporary, 'entry-server.mjs')));
  const base = process.env.VITE_BASE_PATH || '/';
  const template = await readFile('dist/index.html', 'utf8');
  for (const path of [...PUBLIC_ROUTES, '/404']) {
    const dom = new JSDOM(template);
    const doc = dom.window.document;
    doc.querySelector('#root').innerHTML = render(`${base.replace(/\/$/, '')}${path}`);
    applyRouteMetadata(doc, path, base);
    const directory = path === '/' || path === '/404' ? 'dist' : `dist${path}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/${path === '/404' ? '404.html' : 'index.html'}`, dom.serialize());
    dom.window.close();
  }
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PUBLIC_ROUTES.map(path => `<url><loc>${canonicalUrl(path, base)}</loc></url>`).join('')}</urlset>\n`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${canonicalUrl('/', base)}sitemap.xml\n`);
  console.log(`Prerendered ${PUBLIC_ROUTES.length} pages, a noindex 404, sitemap.xml and robots.txt.`);
} finally { await rm(temporary, { recursive: true, force: true }); }
