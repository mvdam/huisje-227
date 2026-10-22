// Read-only source download is separate; this utility never uploads website data.
// Usage: node scripts/update-schema-vocabulary.mjs /path/to/schemaorg-current-https.jsonld
import { readFile, writeFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
const source = JSON.parse(await readFile(process.argv[2], 'utf8'));
const short = value => value.replace(/^schema:/, '');
const nodes = new Map(source['@graph'].map(node => [short(node['@id']), node]));
const terms = {};
const ids = value => (Array.isArray(value) ? value : value ? [value] : []).map(item => short(item['@id']));
function include(name) {
  if (terms[name]) return;
  const node = nodes.get(name);
  if (!node) throw new Error(`Unknown vocabulary term: ${name}`);
  const entry = { kind: node['@type'], parents: ids(node['rdfs:subClassOf']), domains: ids(node['schema:domainIncludes']), ranges: ids(node['schema:rangeIncludes']) };
  terms[name] = entry;
  for (const related of [...entry.parents, ...entry.domains, ...entry.ranges]) include(related);
}
function visit(value) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) { value.forEach(visit); return; }
  if (value['@type']) include(value['@type']);
  for (const [key, child] of Object.entries(value)) {
    if (!key.startsWith('@')) include(key);
    if (key !== '@context') visit(child);
  }
}
const dom = new JSDOM(await readFile('dist/het-huisje/index.html', 'utf8'));
visit(JSON.parse(dom.window.document.querySelector('script[data-site-schema]').textContent));
await writeFile('scripts/data/schema-vocabulary.json', `${JSON.stringify({ source: 'https://schema.org/version/latest/schemaorg-current-https.jsonld', retrieved: new Date().toISOString().slice(0, 10), terms }, null, 2)}\n`);
dom.window.close();
console.log(`Saved ${Object.keys(terms).length} Schema.org terms for local validation.`);
