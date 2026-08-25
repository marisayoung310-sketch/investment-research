#!/usr/bin/env node
import { SOURCES, selectSources } from './source-catalog.mjs';

const [command = 'help', value] = process.argv.slice(2);
if (command === 'sources') {
  console.log(JSON.stringify({ sources: selectSources({ market: value?.toUpperCase() || 'ALL' }) }, null, 2));
} else if (command === 'asset') {
  const match = /^(CN|HK|US):([A-Z0-9.-]+)$/i.exec(value || '');
  if (!match) { console.error('Use a normalized code such as HK:0700, US:AAPL, or CN:600519.'); process.exitCode = 2; }
  else console.log(JSON.stringify({ asset: `${match[1].toUpperCase()}:${match[2].toUpperCase()}`, primarySources: SOURCES.filter((s) => s.market === match[1].toUpperCase()), note: 'Ask Codex to use the investment-research plugin for a sourced analysis.' }, null, 2));
} else {
  console.log('Usage:\n  node scripts/invest.mjs sources [CN|HK|US]\n  node scripts/invest.mjs asset HK:0700');
}
