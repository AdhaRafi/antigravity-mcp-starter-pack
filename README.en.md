<div align="center">

<img src="./assets/banner.jpg" alt="Google Antigravity MCP & Skills Starter Pack" width="760" />

# Antigravity MCP & Skills Starter Pack

**33 curated MCP servers, 6 targeted bundles, and recommended Plugins/Skills for Google Antigravity — with a zero-dependency CLI installer.**

Install only the MCP servers your project actually needs by name or bundle so RAM usage and your AI context window stay lean.

**English** · [Bahasa Indonesia](README.md)

[![Release](https://img.shields.io/github/v/release/AdhaRafi/antigravity-mcp-starter-pack?style=flat-square&color=EA4335)](https://github.com/AdhaRafi/antigravity-mcp-starter-pack/releases)
[![MCP Servers](https://img.shields.io/badge/MCP%20Servers-33-4285F4?style=flat-square)](CATALOG.md)
[![Curated Bundles](https://img.shields.io/badge/Bundles-6-34A853?style=flat-square)](#curated-bundles)
[![Node.js >= 20](https://img.shields.io/badge/node-%E2%89%A5%2020-brightgreen?style=flat-square)](package.json)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue?style=flat-square)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-FBBC05?style=flat-square)](LICENSE)

[Quick Start](#quick-start) · [Bundles & Catalog](#bundles--catalog) · [CLI Reference](#cli-reference) · [Config Locations](#mcp-config-locations) · [Plugins & Skills](#recommended-plugins--skills) · [Repo Structure](#repository-structure) · [Security](SECURITY.md)

</div>

---

> **Install strategically:** Every active MCP server registers its tool schemas with your agent at session start. Loading dozens at once bloats RAM and baseline token usage. Start with **one bundle (3–7 servers)** or pick only the exact servers your current project needs.

> **Security:** [`mcp_config.example.json`](./mcp_config.example.json) in this repository is **100% free of API keys, tokens, and personal paths**. Never commit your real `mcp_config.json` to GitHub. See [`SECURITY.md`](./SECURITY.md).

## Overview

**Antigravity MCP & Skills Starter Pack** is a curated collection of **33 MCP servers** and **31+ Plugins/Skills** used in day-to-day workflows with **Google Antigravity** (also compatible with Claude Code, Cursor, Codex, and other standard MCP clients).

What is included:
- **Structured catalog (`CATALOG.md` & `catalog.json`)** — clear descriptions, transport modes, API key requirements, and install commands for every server.
- **6 Curated Bundles (`bundles.json`)** — ready-to-use packs by workflow (*core coding, UI/Figma design, 3D/WebGL, video/documents, web debugging, and databases*).
- **Zero-Dependency CLI (`bin/cli.js`)** — search servers, run environment diagnostics (`doctor`), and safely merge selected servers into `mcp_config.json` with automatic `.bak` backups.

Example workflows once configured:
- *"Inspect this Figma frame, build matching React components, and check WCAG contrast"* → uses `figma`, `21st`, and `antislop`
- *"Generate a character + video clips in Google Flow and assemble them into one video"* → uses `flow`
- *"Check for memory leaks and run a Lighthouse audit on this local page"* → uses `chrome-devtools` and `playwright`
- *"Explore a local SQLite schema and push changes to GitHub"* → uses `sqlite`, `git`, and `github`

## Quick Start

Requires **Node.js 20+** (no `npm install`, zero external dependencies):

```bash
# Option A: Run directly via npx from GitHub
npx github:AdhaRafi/antigravity-mcp-starter-pack bundles
npx github:AdhaRafi/antigravity-mcp-starter-pack search figma
npx github:AdhaRafi/antigravity-mcp-starter-pack install --bundle core-dev --dry-run

# Option B: Clone and run locally
git clone https://github.com/AdhaRafi/antigravity-mcp-starter-pack.git
cd antigravity-mcp-starter-pack
node bin/cli.js doctor
node bin/cli.js install --bundle core-dev
```

After running `install`:
1. If the CLI prints any placeholders (such as `<YOUR_GITHUB_PAT>` or `<PATH_TO_ALLOWED_WORKSPACE_DIR>`), open `mcp_config.json` and fill in your own values.
2. Restart Antigravity or reload servers from **Additional Options (...) → MCP Servers / Customizations**.

## Bundles & Catalog

### Curated Bundles

Each bundle includes 3–7 focused servers so you can get productive right away without overloading your agent:

| Bundle | Servers | Focus & Included Servers |
| --- | :---: | --- |
| `core-dev` | 7 | Everyday coding essentials: `git`, `github`, `filesystem`, `context7`, `fetch`, `memory`, `sequential-thinking` |
| `design-ui` | 5 | Designers & frontend dev: `figma`, `cursor-talk-to-figma`, `21st`, `antislop`, `playwright` |
| `3d-creative` | 3 | 3D & WebGL creators: `blender`, `3dsmax`, `threejs` |
| `content-video` | 5 | AI video & document tooling: `flow`, `youtube-transcript`, `docx`, `excel`, `fetch` |
| `web-debug` | 5 | Browser testing, audits & research: `playwright`, `chrome-devtools`, `browser-mcp`, `fetch`, `duckduckgo` |
| `data-db` | 5 | Databases & spreadsheets: `sqlite`, `dbhub`, `excel`, `filesystem`, `time` |

### MCP Categories (`33` Servers)

| Category | Count | Servers |
| --- | :---: | --- |
| `design-ui` — Design, UI/UX & Frontend | 5 | `21st`, `figma`, `cursor-talk-to-figma`, `figcraft`, `antislop` |
| `3d-game` — 3D, Animation & Game Dev | 3 | `blender`, `3dsmax`, `threejs` |
| `content-docs` — Content, Video & Documents | 4 | `flow`, `youtube-transcript`, `docx`, `excel` |
| `browser-research` — Browser, Scraping & Research | 9 | `playwright`, `puppeteer`, `browser-mcp`, `chrome-devtools`, `fetch`, `firecrawl`, `duckduckgo`, `arxiv`, `context7` |
| `dev-cloud` — Coding, Database, Cloud & Utilities | 12 | `git`, `github`, `filesystem`, `sqlite`, `dbhub`, `replit`, `cloudflare`, `memory`, `sequential-thinking`, `time`, `omp`, `omp-worker` |

Browse the full 33-server reference table in **[CATALOG.md](./CATALOG.md)**, or inspect the clean JSON template in **[mcp_config.example.json](./mcp_config.example.json)**.

## CLI Reference

Run via `node bin/cli.js <command>` (or `npx github:AdhaRafi/antigravity-mcp-starter-pack <command>`):

| Command | Description | Options |
| --- | --- | --- |
| `list` | List all MCP servers in the catalog | `-c, --category <id>` |
| `search <query>` | Search servers by name, summary, or tag | — |
| `bundles` | Show all curated starter bundles | — |
| `install [server...]` | Merge selected servers into `mcp_config.json` (auto `.bak` backup) | `-b, --bundle <name>`, `-f, --force`, `--dry-run`, `--config <path>` |
| `doctor` | Check `node`, `npx`, `python`, `git`, and target `mcp_config.json` status | `--config <path>` |

### Usage Examples

```bash
# Search MCP servers for 3D or Figma
node bin/cli.js search 3d
node bin/cli.js list --category design-ui

# Preview changes first without modifying your config
node bin/cli.js install --bundle design-ui --dry-run

# Install specific servers only
node bin/cli.js install context7 playwright sqlite

# Target a custom config file (e.g. Claude Desktop or Cursor)
node bin/cli.js install --bundle core-dev --config ./my-mcp-config.json
```

> **Safe by default:** `install` **skips** servers already present in your `mcp_config.json` so existing API keys are never overwritten. Pass `--force` only when you intentionally want to replace an entry.

## MCP Config Locations

| Client / Scope | Default Path |
| --- | --- |
| **Antigravity (Global — CLI default)** | `~/.gemini/config/mcp_config.json` (Windows: `C:\Users\<USER>\.gemini\config\mcp_config.json`) |
| **Environment override** | Set `AG_MCP_CONFIG=/path/to/mcp_config.json` |
| **Claude Desktop** | macOS: `~/Library/Application Support/Claude/claude_desktop_config.json` · Windows: `%APPDATA%\Claude\claude_desktop_config.json` |
| **Cursor / Codex / VS Code** | Copy the `mcpServers` entries into each client's MCP settings |

## Recommended Plugins & Skills

Alongside MCP servers, you can install these directly from the **Antigravity Marketplace**:

- **Design & Media:** `canva`, `meshy`, `ui-ux-pro-max`, `unslop`, `antislop`, `taste-skill`, `bang-motion`, `sprite-gen`, `figcraft`
- **Coding & Workflow:** `vibe-coding-workflow`, `ponytail`, `modern-web-guidance-plugin`, `chrome-devtools-plugin`, `flutter`, `android-cli-plugin`, `zapier`
- **Cloud, Backend & AI:** `vercel-plugin`, `supabase`, `firebase`, `cloudflare`, `cloudflare-security-audit`, `railway`, `gemini-api`, `google-antigravity-sdk`, `data-agent-kit-plugin`, `google_maps_platform`
- **Research & Science *(optional)*:** `scientific-literature`, `chemistry`, `genomics`, `structural-biology`, `science-overview`
- **Community Skills:** `prompt-optimizer` *(YannJY02)*, `browser-harness` *([browser-use/browser-harness](https://github.com/browser-use/browser-harness))*

## Repository Structure

```text
antigravity-mcp-starter-pack/
├─ assets/banner.jpg         # README hero banner
├─ bin/cli.js                # Zero-dependency CLI installer (`ag-mcp`)
├─ tests/cli.test.js         # Automated tests using `node:test`
├─ bundles.json              # 6 curated MCP bundles by workflow
├─ catalog.json              # Metadata index for all 33 MCP servers
├─ CATALOG.md                # Full catalog reference
├─ mcp_config.example.json   # Clean single-source-of-truth config template
├─ SECURITY.md               # API key & token safety guide
├─ package.json              # Package metadata & CLI entrypoint (`ag-mcp`)
├─ .gitignore                # Prevents committing local secret configs
├─ LICENSE                   # MIT License
├─ README.md                 # Main guide (Bahasa Indonesia)
└─ README.en.md              # Main guide (English)
```

## Credits & License

- Templates, documentation, and CLI code in this repository are licensed under **[MIT](./LICENSE)**.
- All third-party MCP servers, plugins, and skills remain subject to their respective authors' licenses and copyrights.
- *Disclaimer:* This is a community/personal starter pack and is not an official Google repository.
