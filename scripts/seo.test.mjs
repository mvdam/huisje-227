import { validateSchema } from "./validate-schema.mjs";
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import { createStaticServer } from './static-server.mjs';

const base = process.env.VITE_BASE_PATH || '/';
const origin = 'https://www.vakantieopdebongerd.nl';
const routes = ['/', '/het-huisje/', '/het-park/', '/aankomst-vertrek/', '/tarieven/', '/reserveren/', '/contact/', '/fotos/'];
const urlFor = route => `${origin}${base.replace(/\/$/, '')}${route}`;
const fileFor = route => join('dist', route, 'index.html');
const domFor = async route => new JSDOM(await readFile(fileFor(route), 'utf8'), { url: urlFor(route) });

test('all public pages contain unique metadata, readable content, links, schema and bounded images without JS', async () => {
  const titles = new Set(); const descriptions = new Set();
  for (const route of routes) {
    const dom = await domFor(route); const doc = dom.window.document;
    assert.equal(doc.documentElement.lang, 'nl');
    assert.equal(doc.querySelectorAll('main h1').length, 1, route);
    assert.ok(doc.querySelector('main').textContent.trim().length > 100, route);
    assert.ok(doc.querySelector('nav a[href]').textContent.length);
    assert.equal(doc.querySelectorAll('title').length, 1);
    assert.ok(!titles.has(doc.title), `duplicate title: ${route}`); titles.add(doc.title);
    const description = doc.querySelector('meta[name="description"]').content;
    assert.ok(!descriptions.has(description)); descriptions.add(description);
    assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
    assert.equal(doc.querySelector('link[rel="canonical"]').href, urlFor(route));
    assert.equal(doc.querySelector('meta[name="robots"]').content, 'index,follow');
    for (const [key, content] of [['og:title', doc.title], ['og:description', description], ['og:url', urlFor(route)], ['og:image:width', '1200'], ['og:image:height', '630']]) {
      assert.equal(doc.querySelectorAll(`meta[property="${key}"]`).length, 1);
      assert.equal(doc.querySelector(`meta[property="${key}"]`).content, content);
    }
    assert.equal(doc.querySelector('meta[name="twitter:title"]').content, doc.title);
    assert.equal(doc.querySelector('meta[name="twitter:description"]').content, description);
    const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
    assert.equal(scripts.length, 1);
    const schema = JSON.parse(scripts[0].textContent);
    validateSchema(schema);
    assert.equal(schema['@context'], 'https://schema.org');
    const graph = schema['@graph'];
    assert.equal(new Set(graph.map(item => item['@id'])).size, graph.length);
    assert.ok(graph.some(item => item['@type'] === 'WebSite'));
    const accommodation = graph.find(item => item['@type'] === 'VacationRental');
    assert.equal(accommodation.address.streetAddress, 'Bongerdlaan 3, locatienr. 227');
    assert.equal(accommodation.email, 'vakantieopdebongerd@proton.me');
    assert.equal(accommodation.containsPlace.numberOfBedrooms, 2);
    for (const field of ['aggregateRating', 'offers', 'latitude', 'longitude']) assert.ok(!(field in accommodation));
    assert.equal(graph.some(item => item['@type'] === 'BreadcrumbList'), route !== '/');
    for (const a of doc.querySelectorAll('a[href]')) {
      const target = new URL(a.href, urlFor(route));
      if (target.origin !== origin) continue;
      if (!target.pathname.startsWith(base)) continue;
      const path = target.pathname.slice(base.length - 1);
      if (path === '/' || !path.split('/').at(-1)?.includes('.')) assert.ok(routes.includes(path), `broken route ${a.href}`);
      else await stat(join('dist', path));
    }
    for (const image of doc.querySelectorAll('img')) {
      assert.ok(image.hasAttribute('alt'), route);
      assert.ok(Number(image.width) > 0 && Number(image.height) > 0, `missing dimensions: ${image.src}`);
      if (image.hasAttribute('srcset')) {
        for (const candidate of image.srcset.split(',')) await stat(join('dist', candidate.trim().split(' ')[0].slice(base.length)));
      }
    }
    const preload = doc.querySelector('link[data-hero-preload]');
    if (preload) await stat(join('dist', new URL(preload.href, urlFor(route)).pathname.slice(base.length)));
    assert.ok(!/localhost|lorem ipsum|Sogo Hotel|meta name="keywords"/i.test(doc.head.outerHTML));
    dom.window.close();
  }
});

test('sitemap, robots and noindex 404 match the canonical URLs', async () => {
  const sitemap = new JSDOM(await readFile('dist/sitemap.xml', 'utf8'), { contentType: 'text/xml' });
  assert.deepEqual([...sitemap.window.document.querySelectorAll('loc')].map(node => node.textContent).sort(), routes.map(urlFor).sort());
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert.ok(robots.includes(`Sitemap: ${urlFor('/')}sitemap.xml`));
  assert.ok(!robots.includes('Disallow: /'));
  const missing = new JSDOM(await readFile('dist/404.html', 'utf8')).window.document;
  assert.equal(missing.querySelector('meta[name="robots"]').content, 'noindex,follow');
  assert.equal(missing.querySelector('link[rel="canonical"]'), null);
  assert.equal(missing.querySelector('h1').textContent, 'Pagina niet gevonden');
  assert.equal(missing.querySelector('script[type="application/ld+json"]'), null);
  sitemap.window.close();
});

test('static HTTP serves every direct route/query with 200, redirects slashless routes, and retains real 404', async () => {
  const server = createStaticServer({ base });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const host = `http://127.0.0.1:${server.address().port}`;
  try {
    for (const route of routes) {
      const response = await fetch(`${host}${base.replace(/\/$/, '')}${route}?aankomst=2027-07-17&volwassenen=2`);
      assert.equal(response.status, 200, route);
      const doc = new JSDOM(await response.text()).window.document;
      assert.equal(doc.querySelector('link[rel="canonical"]').href, urlFor(route));
      if (route !== '/') {
        const redirect = await fetch(`${host}${base.replace(/\/$/, '')}${route.slice(0, -1)}`, { redirect: 'manual' });
        assert.equal(redirect.status, 301);
        assert.equal(redirect.headers.get('location'), `${base.replace(/\/$/, '')}${route}`);
      }
    }
    const missing = await fetch(`${host}${base}does-not-exist/`);
    assert.equal(missing.status, 404);
    assert.ok((await missing.text()).includes('noindex,follow'));
  } finally { await new Promise(resolve => server.close(resolve)); }
});


test('local Schema.org validation rejects unknown types, wrong domains, ranges and broken graph references', () => {
  const website = { '@type': 'WebSite', '@id': 'https://example.test/#website', name: 'Site', url: 'https://example.test/' };
  const document = node => ({ '@context': 'https://schema.org', '@graph': [node] });
  assert.doesNotThrow(() => validateSchema(document(website)));
  assert.throws(() => validateSchema(document({ ...website, '@type': 'InventedType' })), /Unknown/);
  assert.throws(() => validateSchema(document({ ...website, numberOfBedrooms: 2 })), /not defined/);
  assert.throws(() => validateSchema(document({ ...website, name: 123 })), /Invalid literal/);
  assert.throws(() => validateSchema(document({ ...website, isPartOf: { '@id': 'https://example.test/#missing' } })), /Unresolved/);
});
