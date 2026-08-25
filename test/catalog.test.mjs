import test from 'node:test';
import assert from 'node:assert/strict';
import { SOURCES, selectSources } from '../plugins/investment-research/scripts/source-catalog.mjs';

test('catalog contains every supported market and primary provenance', () => {
  assert.ok(SOURCES.length >= 9);
  for (const market of ['CN', 'HK', 'US']) assert.ok(selectSources({ market }).length > 0);
  for (const source of SOURCES) assert.match(source.url, /^https?:\/\//);
});

test('market filter is exact', () => {
  assert.ok(selectSources({ market: 'HK' }).every((source) => source.market === 'HK'));
});
