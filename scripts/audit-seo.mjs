import { mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import lighthouse from 'lighthouse';
import { createStaticServer } from './static-server.mjs';
const require = createRequire(import.meta.url);
const executablePath = process.env.CHROME_PATH || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
const base = process.env.VITE_BASE_PATH || '/';
const server = createStaticServer({ base });
await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({ executablePath, headless: true });
const reports = 'reports/seo';
await mkdir(reports, { recursive: true });
const paths = ['/', '/het-huisje/', '/het-park/', '/aankomst-vertrek/', '/tarieven/', '/reserveren/', '/contact/', '/fotos/'];
const failures = [];
try {
  const page = await browser.newPage();
  page.on('pageerror', error => failures.push(error.message));
  await page.setViewport({ width: 402, height: 874, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  for (const path of paths) {
    await page.goto(`${origin}${base.replace(/\/$/, '')}${path}`, { waitUntil: 'networkidle0' });
    assert.equal(await page.$$eval('main h1', nodes => nodes.length), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `mobile overflow: ${path}`);
    assert.equal(await page.$eval('.site-nav a[aria-current="page"]', a => new URL(a.href).pathname), `${base.replace(/\/$/, '')}${path}`);
    if (['/', '/het-huisje/', '/fotos/', '/reserveren/'].includes(path)) await page.screenshot({ path: `${reports}/${path.replaceAll('/', '') || 'home'}-mobile.png`, fullPage: true });
  }
  // Actual client transitions, not just separately loaded documents.
  await page.goto(`${origin}${base}fotos/`, { waitUntil: 'networkidle0' });
  await page.click('.menu-toggle');
  await page.click('.site-nav a[href$="/tarieven/"]');
  await page.waitForFunction(() => document.title.startsWith('Tarieven'));
  assert.equal(await page.$$eval('link[rel="canonical"]', nodes => nodes.length), 1);
  assert.equal(await page.$$eval('script[data-site-schema]', nodes => nodes.length), 1);
  assert.ok(await page.$eval('script[data-site-schema]', node => node.textContent.includes('/tarieven/')));
  assert.equal(await page.evaluate(() => window.scrollY), 0);
  // Search engines and visitors without JavaScript still receive the real content.
  await page.setJavaScriptEnabled(false);
  for (const path of paths) {
    await page.goto(`${origin}${base.replace(/\/$/, '')}${path}`, { waitUntil: 'domcontentloaded' });
    assert.equal(await page.$$eval('main h1', nodes => nodes.length), 1);
    assert.ok(await page.$eval('main', node => node.innerText.trim().length > 100));
  }
  await page.close();
  assert.deepEqual(failures, []);
  console.log('Browser: all 8 routes render with/without JavaScript; mobile widths, active navigation and metadata transitions pass.');
  const results = [];
  for (const path of ['/', '/het-huisje/', '/fotos/', '/reserveren/']) {
    console.log(`Measuring mobile Lighthouse: ${path}`);
    const result = await lighthouse(`${origin}${base.replace(/\/$/, '')}${path}`, {
      port: Number(new URL(browser.wsEndpoint()).port), output: 'json', logLevel: 'error',
    }, { extends: 'lighthouse:default', settings: { onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], formFactor: 'mobile', screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 3, disabled: false } } });
    if (result.lhr.runtimeError) throw new Error(result.lhr.runtimeError.message);
    const lhr = result.lhr;
    await writeFile(`${reports}/${path.replaceAll('/', '') || 'home'}-lighthouse.json`, JSON.stringify(lhr, null, 2));
    results.push({ path, performance: Math.round(lhr.categories.performance.score * 100), accessibility: Math.round(lhr.categories.accessibility.score * 100), seo: Math.round(lhr.categories.seo.score * 100), lcp: lhr.audits['largest-contentful-paint'].numericValue, cls: lhr.audits['cumulative-layout-shift'].numericValue, tbt: lhr.audits['total-blocking-time'].numericValue, diagnostics: Object.values(lhr.audits).filter(a => a.score !== null && a.score < 1 && a.details?.type !== 'opportunity').map(a => a.title) });
  }
  const lines = [
    '# Mobiele SEO-/prestatiemeting', '',
    `Datum: ${new Date().toISOString()}. Lighthouse ${require('lighthouse/package.json').version}; ${execFileSync(executablePath, ['--version'], { encoding: 'utf8' }).trim()}; Node ${process.version}.`, '',
    'Productiebuild op de lokale statische server. Lighthouse mobile, gesimuleerde standaard mobiele netwerk-/CPU-throttling, viewport 390×844, DPR 3; één koude meting per route. Browserverificatie daarnaast op 402×874. Dit zijn labmetingen op deze machine, geen productievelddata of INP-meting.', '',
    '| Route | Performance | Accessibility | SEO | LCP (s) | CLS | TBT (ms) |', '| --- | --- | --- | --- | --- | --- | --- |',
    ...results.map(r => `| ${r.path} | ${r.performance} | ${r.accessibility} | ${r.seo} | ${(r.lcp / 1000).toFixed(2)} | ${r.cls.toFixed(3)} | ${Math.round(r.tbt)} |`), '',
    'Alle acht routes ook met en zonder JavaScript gecontroleerd; geen horizontale overloop bij de gecontroleerde mobiele viewport. Clientnavigatie, actieve pagina, scrollreset en vervanging van metadata/JSON-LD gecontroleerd. Geen onbehandelde browserfouten.', '',
    'Vervolg: controleer na publicatie echte statuscodes, canonicals en Search Console. Gebruik velddata voor LCP/INP/CLS op het 75e percentiel zodra voldoende verkeer beschikbaar is. Een lokale score is geen garantie voor de live website.', '',
    '## Aandachtspunten uit deze run', '',
    ...results.map(r => `- ${r.path}: ${r.diagnostics.join('; ') || 'geen aanvullende mislukte audits'}.`), '',
  ];
  await writeFile(`${reports}/mobile-summary.md`, lines.join('\n'));
  console.log(lines.join('\n'));
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
