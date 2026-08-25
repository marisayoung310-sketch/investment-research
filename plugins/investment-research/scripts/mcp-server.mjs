#!/usr/bin/env node
import { SOURCES, selectSources } from './source-catalog.mjs';

const tools = [
  { name: 'list_primary_sources', description: 'List the official primary sources used for CN, HK, and US research.', inputSchema: { type: 'object', properties: { market: { enum: ['CN', 'HK', 'US', 'ALL'] }, kind: { type: 'string' } } } },
  { name: 'get_official_news', description: 'Fetch recent releases from supported official RSS or JSON sources.', inputSchema: { type: 'object', properties: { market: { enum: ['HK', 'US', 'ALL'], default: 'ALL' }, limit: { type: 'integer', minimum: 1, maximum: 50, default: 15 } } } },
  { name: 'build_research_brief', description: 'Build a primary-source evidence bundle for a market or normalized asset code.', inputSchema: { type: 'object', properties: { asset: { type: 'string', description: 'For example HK:0700, US:AAPL, or CN:600519' }, market: { enum: ['CN', 'HK', 'US', 'ALL'] }, limit: { type: 'integer', minimum: 1, maximum: 30, default: 10 } } } }
];

const strip = (v = '') => v.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const tag = (block, name) => strip(block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'))?.[1] || '');

async function fetchSource(source, limit) {
  const response = await fetch(source.url, { headers: { 'user-agent': 'investment-research/0.1 (+https://github.com/marisayoung310-sketch/investment-research)' }, signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  const fetchedAt = new Date().toISOString();
  const text = await response.text();
  if ((response.headers.get('content-type') || '').includes('json') || text.trim().startsWith('{')) {
    const json = JSON.parse(text);
    const rows = json?.result?.records || json?.result?.data || json?.result?.datas || [];
    return rows.slice(0, limit).map((x) => ({ title: x.title, publishedAt: x.date || null, url: x.link, publisher: source.publisher, market: source.market, sourceTier: 1, language: source.language, fetchedAt }));
  }
  const blocks = [...text.matchAll(/<(?:item|entry)\b[\s\S]*?<\/(?:item|entry)>/gi)].map((m) => m[0]);
  return blocks.slice(0, limit).map((b) => ({ title: tag(b, 'title'), publishedAt: tag(b, 'pubDate') || tag(b, 'updated') || tag(b, 'published') || null, url: tag(b, 'link') || b.match(/<link[^>]+href=["']([^"']+)/i)?.[1] || '', publisher: source.publisher, market: source.market, sourceTier: 1, language: source.language, fetchedAt }));
}

async function officialNews(args = {}) {
  const limit = Math.min(args.limit || 15, 50);
  const sources = selectSources({ market: args.market || 'ALL' }).filter((s) => /^(https:\/\/)?(www\.federalreserve\.gov|www\.sec\.gov|api\.hkma\.gov\.hk|www\.hkex\.com\.hk)/.test(s.url));
  const settled = await Promise.allSettled(sources.map((s) => fetchSource(s, limit)));
  const items = settled.flatMap((r) => r.status === 'fulfilled' ? r.value : []).sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt))).slice(0, limit);
  const errors = settled.flatMap((r, i) => r.status === 'rejected' ? [{ source: sources[i].id, error: r.reason?.message || String(r.reason) }] : []);
  return { items, errors, primarySourcesOnly: true };
}

async function callTool(name, args) {
  if (name === 'list_primary_sources') return { sources: selectSources(args) };
  if (name === 'get_official_news') return officialNews(args);
  if (name === 'build_research_brief') {
    const market = args.market || args.asset?.split(':')[0] || 'ALL';
    return { asset: args.asset || null, market, generatedAt: new Date().toISOString(), evidence: await officialNews({ market, limit: args.limit || 10 }), sources: selectSources({ market }), limitations: ['This MVP does not provide licensed real-time quotes.', 'Open original documents before relying on filing-specific details.'] };
  }
  throw new Error(`Unknown tool: ${name}`);
}

function send(message) { process.stdout.write(JSON.stringify(message) + '\n'); }
let buffer = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', async (chunk) => {
  buffer += chunk;
  for (;;) {
    const newline = buffer.indexOf('\n');
    if (newline < 0) break;
    const line = buffer.slice(0, newline).trim();
    buffer = buffer.slice(newline + 1);
    if (!line) continue;
    let req;
    try { req = JSON.parse(line); } catch { continue; }
    try {
      if (req.method === 'initialize') send({ jsonrpc: '2.0', id: req.id, result: { protocolVersion: req.params?.protocolVersion || '2025-03-26', capabilities: { tools: {} }, serverInfo: { name: 'investment-research', version: '0.1.0' } } });
      else if (req.method === 'notifications/initialized') {}
      else if (req.method === 'tools/list') send({ jsonrpc: '2.0', id: req.id, result: { tools } });
      else if (req.method === 'tools/call') {
        const data = await callTool(req.params?.name, req.params?.arguments || {});
        send({ jsonrpc: '2.0', id: req.id, result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] } });
      } else if (req.id != null) send({ jsonrpc: '2.0', id: req.id, error: { code: -32601, message: 'Method not found' } });
    } catch (error) { if (req.id != null) send({ jsonrpc: '2.0', id: req.id, error: { code: -32000, message: error.message } }); }
  }
});
