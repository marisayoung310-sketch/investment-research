---
name: investment-research
description: Research mainland China, Hong Kong, and US stocks, ETFs, portfolios, official filings, central-bank releases, and macro events. Use when the user asks for investment research, watchlist checks, market briefs, company disclosures, Fed/HKMA/PBOC context, or bilingual financial summaries with primary-source provenance.
---

# Investment Research

Use the `investment-research` MCP tools to collect evidence before analyzing current market information.

## Workflow

1. Normalize assets as `CN:600519`, `HK:0700`, or `US:AAPL`. Ask only when an ambiguous code materially changes the answer.
2. Call `list_primary_sources` when choosing sources or explaining provenance.
3. Call `get_official_news` for current regulator, exchange, central-bank, and statistics releases.
4. Call `build_research_brief` for a compact evidence bundle about a market or asset.
5. Open the returned original URLs when exact filing details or quotations matter.
6. Separate the answer into verified facts, analysis/inference, and unknowns.

## Source policy

- Prefer issuer, exchange, regulator, central-bank, government, and official-statistics sources.
- Never describe Yahoo, Tencent, AKShare, media, blogs, or social posts as primary sources.
- Keep original publication time, publisher, language, and URL visible.
- If only a secondary source supports a claim, label it clearly and do not present it as confirmed primary evidence.
- Never fabricate missing prices, filings, translations, or publication times.

## Output policy

- Match the user's language; preserve original titles and add translations only when useful.
- Mark machine translations and AI summaries.
- State data freshness and market-data limitations.
- Avoid personalized buy/sell directives. Frame conclusions as scenarios, risks, and questions for further verification.
- Keep citations adjacent to the claims they support.

Read [references/source-policy.md](references/source-policy.md) when auditing source quality or extending the source catalog.
