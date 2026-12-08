<div align="center">

<img src="./assets/banner.jpg" alt="Google Antigravity MCP & Skills Starter Pack" width="760" />

# Antigravity MCP & Skills Starter Pack

**33 curated MCP Servers, 6 targeted bundles, dan panduan Plugin/Skills untuk Google Antigravity — lengkap dengan CLI installer zero-dependency.**

Pasang hanya MCP yang benar-benar dibutuhkan proyekmu per nama atau bundle, supaya RAM dan context window AI tetap ringan.

**Bahasa Indonesia** · [English](README.en.md)

[![Release](https://img.shields.io/github/v/release/AdhaRafi/antigravity-mcp-starter-pack?style=flat-square&color=EA4335)](https://github.com/AdhaRafi/antigravity-mcp-starter-pack/releases)
[![MCP Servers](https://img.shields.io/badge/MCP%20Servers-33-4285F4?style=flat-square)](CATALOG.md)
[![Curated Bundles](https://img.shields.io/badge/Bundles-6-34A853?style=flat-square)](#curated-bundles)
[![Node.js >= 20](https://img.shields.io/badge/node-%E2%89%A5%2020-brightgreen?style=flat-square)](package.json)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue?style=flat-square)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-FBBC05?style=flat-square)](LICENSE)

[Quick Start](#quick-start) · [Bundles & Katalog](#bundles--katalog) · [CLI Reference](#cli-reference) · [Lokasi Config](#lokasi-config-mcp) · [Plugin & Skills](#plugin--skills-rekomendasi) · [Struktur Repo](#struktur-repository) · [Keamanan](SECURITY.md)

</div>

---

> **Pasang secara strategis:** Setiap MCP server yang aktif akan mendaftarkan skema tool-nya ke agent di awal sesi. Terlalu banyak MCP sekaligus bikin penggunaan RAM dan token baseline membengkak. Pilih **1 bundle (3–7 server)** atau beberapa server spesifik sesuai kerjaanmu sekarang.

> **Keamanan:** [`mcp_config.example.json`](./mcp_config.example.json) di repo ini **100% bersih dari API key, token, maupun path pribadi**. Jangan pernah commit `mcp_config.json` asli milikmu ke GitHub. Lihat [`SECURITY.md`](./SECURITY.md).

## Overview

**Antigravity MCP & Skills Starter Pack** adalah katalog kurasi **33 MCP Server** dan **31+ Plugin/Skills** yang dipakai sehari-hari di **Google Antigravity** (kompatibel juga untuk Claude Code, Cursor, Codex, dan MCP client standar lainnya).

Repo ini menyediakan:
- **Katalog terstruktur (`CATALOG.md` & `catalog.json`)** — penjelasan fungsi tiap MCP dalam Bahasa Indonesia biar pemula langsung paham kegunaannya.
- **6 Curated Bundles (`bundles.json`)** — paket siap pakai per kebutuhan (*ngoding, desain UI/Figma, 3D, konten video, debugging web, dan database*).
- **CLI Installer (`bin/cli.js`)** — cari, cek lingkungan (`doctor`), dan tambahkan server terpilih ke `mcp_config.json` secara aman dengan backup otomatis `.bak` tanpa perlu meng-copy JSON manual.

Contoh alur kerja setelah MCP terpasang:
- *"Baca desain Figma ini dan ubah ke komponen React + cek kontras warnanya"* → memakai `figma`, `21st`, dan `antislop`
- *"Bikin karakter + klip video dari Google Flow lalu gabung jadi 1 film"* → memakai `flow`
- *"Cek memory leak dan Lighthouse score halaman lokal ini"* → memakai `chrome-devtools` dan `playwright`
- *"Eksplorasi skema SQLite lokal lalu commit perubahan ke GitHub"* → memakai `sqlite`, `git`, dan `github`

## Quick Start

Butuh **Node.js 20+** (tanpa `npm install`, nol dependency eksternal):

```bash
# Opsi A: Langsung jalankan lewat npx dari GitHub
npx github:AdhaRafi/antigravity-mcp-starter-pack bundles
npx github:AdhaRafi/antigravity-mcp-starter-pack search figma
npx github:AdhaRafi/antigravity-mcp-starter-pack install --bundle core-dev --dry-run

# Opsi B: Clone dulu lalu jalankan lokal
git clone https://github.com/AdhaRafi/antigravity-mcp-starter-pack.git
cd antigravity-mcp-starter-pack
node bin/cli.js doctor
node bin/cli.js install --bundle core-dev
```

Setelah menjalankan `install`:
1. Jika CLI menampilkan daftar placeholder (misalnya `<YOUR_GITHUB_PAT>` atau `<PATH_TO_ALLOWED_WORKSPACE_DIR>`), buka `mcp_config.json` dan isi nilai milikmu sendiri.
2. Restart Antigravity atau reload server dari **Additional Options (...) → MCP Servers / Customizations**.

## Bundles & Katalog

### Curated Bundles

Bundle berisi 3–7 server pilihan agar kamu langsung produktif tanpa bikin agent keberatan:

| Bundle | Server | Fokus & Isi |
| --- | :---: | --- |
| `core-dev` | 7 | Esensial ngoding harian: `git`, `github`, `filesystem`, `context7`, `fetch`, `memory`, `sequential-thinking` |
| `design-ui` | 5 | Desainer & frontend: `figma`, `cursor-talk-to-figma`, `21st`, `antislop`, `playwright` |
| `3d-creative` | 3 | Kreator 3D & WebGL: `blender`, `3dsmax`, `threejs` |
| `content-video` | 5 | Video AI & dokumen: `flow`, `youtube-transcript`, `docx`, `excel`, `fetch` |
| `web-debug` | 5 | Testing, audit, & riset web: `playwright`, `chrome-devtools`, `browser-mcp`, `fetch`, `duckduckgo` |
| `data-db` | 5 | Database & spreadsheet: `sqlite`, `dbhub`, `excel`, `filesystem`, `time` |

### Kategori MCP (`33` Server)

| Kategori | Jumlah | Contoh Server |
| --- | :---: | --- |
| `design-ui` — Desain, UI/UX & Frontend | 5 | `21st`, `figma`, `cursor-talk-to-figma`, `figcraft`, `antislop` |
| `3d-game` — 3D, Animasi & Game | 3 | `blender`, `3dsmax`, `threejs` |
| `content-docs` — Konten, Video & Dokumen | 4 | `flow`, `youtube-transcript`, `docx`, `excel` |
| `browser-research` — Browser, Scraping & Riset | 9 | `playwright`, `puppeteer`, `browser-mcp`, `chrome-devtools`, `fetch`, `firecrawl`, `duckduckgo`, `arxiv`, `context7` |
| `dev-cloud` — Coding, Database, Cloud & Utilitas | 12 | `git`, `github`, `filesystem`, `sqlite`, `dbhub`, `replit`, `cloudflare`, `memory`, `sequential-thinking`, `time`, `omp`, `omp-worker` |

Lihat tabel lengkap penjelasan & cara install semua 33 server di **[CATALOG.md](./CATALOG.md)**, atau lihat template JSON mentahnya di **[mcp_config.example.json](./mcp_config.example.json)**.

## CLI Reference

Jalankan lewat `node bin/cli.js <command>` (atau `npx github:AdhaRafi/antigravity-mcp-starter-pack <command>`):

| Perintah | Fungsi | Opsi |
| --- | --- | --- |
| `list` | Tampilkan semua MCP server di katalog | `-c, --category <id>` |
| `search <query>` | Cari MCP berdasarkan nama, fungsi, atau tag | — |
| `bundles` | Tampilkan semua paket bundle kurasi | — |
| `install [server...]` | Gabungkan MCP terpilih ke `mcp_config.json` (otomatis backup `.bak`) | `-b, --bundle <name>`, `-f, --force`, `--dry-run`, `--config <path>` |
| `doctor` | Cek versi `node`, `npx`, `python`, `git`, dan status file `mcp_config.json` | `--config <path>` |

### Contoh Pemakaian

```bash
# Cari MCP untuk 3D atau Figma
node bin/cli.js search 3d
node bin/cli.js list --category design-ui

# Cek simulasi dulu tanpa mengubah file asli
node bin/cli.js install --bundle design-ui --dry-run

# Install beberapa server spesifik saja
node bin/cli.js install context7 playwright sqlite

# Targetkan file config kustom (misalnya Claude Desktop / Cursor)
node bin/cli.js install --bundle core-dev --config ./my-mcp-config.json
```

> **Perilaku aman:** Secara default `install` **melewati (skip)** server yang sudah ada di `mcp_config.json` agar API key kamu tidak ketimpa. Pakai `--force` hanya jika ingin menimpa entry tertentu.

## Lokasi Config MCP

| Client / Scope | Lokasi Default |
| --- | --- |
| **Antigravity (Global — default CLI)** | `~/.gemini/config/mcp_config.json` (Windows: `C:\Users\<USER>\.gemini\config\mcp_config.json`) |
| **Override lewat ENV** | Set `AG_MCP_CONFIG=/path/ke/mcp_config.json` |
| **Claude Desktop** | macOS: `~/Library/Application Support/Claude/claude_desktop_config.json` · Windows: `%APPDATA%\Claude\claude_desktop_config.json` |
| **Cursor / Codex / VS Code** | Salin isi `mcpServers` ke pengaturan MCP masing-masing client |

## Plugin & Skills Rekomendasi

Selain MCP server, plugin berikut bisa langsung dicari dan dipasang lewat **Antigravity Marketplace**:

- **Desain & Media:** `canva`, `meshy`, `ui-ux-pro-max`, `unslop`, `antislop`, `taste-skill`, `bang-motion`, `sprite-gen`, `figcraft`
- **Coding & Workflow:** `vibe-coding-workflow`, `ponytail`, `modern-web-guidance-plugin`, `chrome-devtools-plugin`, `flutter`, `android-cli-plugin`, `zapier`
- **Cloud, Backend & AI:** `vercel-plugin`, `supabase`, `firebase`, `cloudflare`, `cloudflare-security-audit`, `railway`, `gemini-api`, `google-antigravity-sdk`, `data-agent-kit-plugin`, `google_maps_platform`
- **Riset & Sains *(opsional)*:** `scientific-literature`, `chemistry`, `genomics`, `structural-biology`, `science-overview`
- **Community Skills:** `prompt-optimizer` *(YannJY02)*, `browser-harness` *([browser-use/browser-harness](https://github.com/browser-use/browser-harness))*

## Struktur Repository

```text
antigravity-mcp-starter-pack/
├─ assets/banner.jpg         # Hero banner README
├─ bin/cli.js                # CLI installer zero-dependency (`ag-mcp`)
├─ tests/cli.test.js         # Test otomatis berbasis `node:test`
├─ bundles.json              # 6 paket kurasi MCP per kebutuhan
├─ catalog.json              # Indeks metadata 33 MCP server
├─ CATALOG.md                # Dokumentasi lengkap seluruh MCP server
├─ mcp_config.example.json   # Single source of truth template config bersih
├─ SECURITY.md               # Panduan keamanan API key & token
├─ package.json              # Metadata & entrypoint CLI (`ag-mcp`)
├─ .gitignore                # Proteksi agar file secret tidak pernah ter-commit
├─ LICENSE                   # Lisensi MIT
├─ README.md                 # Panduan utama (Bahasa Indonesia)
└─ README.en.md              # Panduan utama (English)
```

## Kredit & Lisensi

- Template, dokumentasi, dan CLI di repository ini berlisensi **[MIT](./LICENSE)**.
- Seluruh MCP server, plugin, dan skill pihak ketiga tetap mengikuti hak cipta dan lisensi pembuat aslinya.
- *Disclaimer:* Ini adalah starter pack komunitas/pribadi, bukan repository resmi Google.
