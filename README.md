# Investment Research for Codex

An open-source Codex plugin for primary-source research on mainland China, Hong Kong, and US stocks and ETFs. It includes a reusable Skill, a zero-dependency local MCP server, a CLI, bilingual research rules, and a public marketplace manifest.

This is research software, not investment advice. The MVP intentionally does not redistribute licensed real-time quotes.

## Install in Codex

```bash
git clone https://github.com/marisayoung310-sketch/investment-research.git
cd investment-research
codex plugin marketplace add "$PWD"
codex plugin add investment-research@personal
```

Start a new Codex task, then try:

- `Research HK:0700 using primary sources.`
- `Check official Fed and HKMA releases relevant to my portfolio.`
- `Build a bilingual market brief and separate facts from inference.`

## CLI

Node.js 20 or newer is the only runtime requirement.

```bash
node plugins/investment-research/scripts/invest.mjs sources HK
node plugins/investment-research/scripts/invest.mjs asset HK:0700
```

## Personalize

Fork the repository and edit `scripts/source-catalog.mjs`, the Skill source policy, and the starter prompts. Do not commit API keys. The MCP server performs no model calls: Codex/ChatGPT supplies the reasoning, so the user controls their own model access and limits.

## Architecture

```text
Official sources -> local MCP server -> Codex plugin -> sourced research
```

The current tools are `list_primary_sources`, `get_official_news`, and `build_research_brief`.

## Development

```bash
python3 /path/to/plugin-creator/scripts/validate_plugin.py plugins/investment-research
python3 /path/to/skill-creator/scripts/quick_validate.py plugins/investment-research/skills/investment-research
```

## License

MIT
