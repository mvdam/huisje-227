import vocabulary from './data/schema-vocabulary.json' with { type: 'json' };
import assert from 'node:assert/strict';
const terms = vocabulary.terms;
function ancestors(type, seen = new Set()) {
  if (seen.has(type)) return seen;
  seen.add(type);
  assert.ok(terms[type], `Unknown Schema.org type: ${type}`);
  for (const parent of terms[type].parents) ancestors(parent, seen);
  return seen;
}
export function validateSchema(data) {
  assert.equal(data['@context'], 'https://schema.org');
  const graph = new Map(data['@graph'].map(node => [node['@id'], node]));
  function visit(node) {
    if (node['@id'] && !node['@type']) {
      assert.ok(graph.has(node['@id']), `Unresolved graph reference: ${node['@id']}`);
      return;
    }
    const types = ancestors(node['@type']);
    for (const [property, raw] of Object.entries(node)) {
      if (property.startsWith('@')) continue;
      const definition = terms[property];
      assert.ok(definition, `Unknown Schema.org property: ${property}`);
      assert.equal(definition.kind, 'rdf:Property');
      assert.ok(definition.domains.some(domain => types.has(domain)), `${property} is not defined for ${node['@type']}`);
      for (const value of Array.isArray(raw) ? raw : [raw]) {
        if (value && typeof value === 'object') {
          const resolved = value['@type'] ? value : graph.get(value['@id']);
          assert.ok(resolved, `Unresolved reference: ${value['@id']}`);
          const valueTypes = ancestors(resolved['@type']);
          assert.ok(definition.ranges.some(range => valueTypes.has(range)), `Invalid range for ${property}`);
          visit(value);
        } else {
          const number = typeof value === 'number';
          const valid = number ? definition.ranges.some(range => range === 'Number' || (range === 'Integer' && Number.isInteger(value)))
            : typeof value === 'boolean' ? definition.ranges.includes('Boolean')
            : typeof value === 'string' && (definition.ranges.some(range => ['Text', 'URL', 'Date', 'Time', 'DateTime'].includes(range))
              || (definition.ranges.includes('Thing') && URL.canParse(value) && new URL(value).protocol.startsWith('http')));
          assert.ok(valid, `Invalid literal for ${property}`);
          if (definition.ranges.length === 1 && definition.ranges[0] === 'URL') assert.ok(new URL(value).protocol.startsWith('http'));
        }
      }
    }
  }
  data['@graph'].forEach(visit);
}
