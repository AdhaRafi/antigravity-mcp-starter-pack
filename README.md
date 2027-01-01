<div align="center">

<img src="./assets/banner.jpg" alt="Google Antigravity MCP & Skills Starter Pack" width="760" />

# Antigravity MCP & Skills Starter Pack

**40 curated MCP Servers, 7 targeted bundles, dan 13 Bundled Skills untuk Google Antigravity — lengkap dengan CLI installer zero-dependency.**

Pasang hanya MCP & skill yang benar-benar dibutuhkan proyekmu per nama atau bundle, supaya RAM dan context window AI tetap ringan.

**Bahasa Indonesia** · [English](README.en.md)

[![Release](https://img.shields.io/github/v/release/AdhaRafi/antigravity-mcp-starter-pack?style=flat-square&color=EA4335)](https://github.com/AdhaRafi/antigravity-mcp-starter-pack/releases)
[![MCP Servers](https://img.shields.io/badge/MCP%20Servers-40-4285F4?style=flat-square)](CATALOG.md)
[![Curated Bundles](https://img.shields.io/badge/Bundles-7-34A853?style=flat-square)](#curated-bundles)
[![Bundled Skills](https://img.shields.io/badge/Bundled%20Skills-13-FF5A1F?style=flat-square)](#struktur-repository)
[![Node.js >= 20](https://img.shields.io/badge/node-%E2%89%A5%2020-brightgreen?style=flat-square)](package.json)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue?style=flat-square)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-FBBC05?style=flat-square)](LICENSE)

[Quick Start](#quick-start) · [Bundles & Katalog](#bundles--katalog) · [CLI Reference](#cli-reference) · [Lokasi Config](#lokasi-config-mcp) · [Plugin & Skills](#plugin--skills-rekomendasi) · [Struktur Repo](#struktur-repository) · [Keamanan](SECURITY.md)

</div>

---

> **Pasang secara strategis:** Setiap MCP server yang aktif akan mendaftarkan skema tool-nya ke agent di awal sesi. Terlalu banyak MCP sekaligus bikin penggunaan RAM dan token baseline membengkak. Pilih **1 bundle (3–7 server)** atau beberapa server spesifik sesuai kerjaanmu sekarang.

> **Keamanan:** [`mcp_config.example.json`](./mcp_config.example.json) di repo ini **100% bersih dari API key, token, maupun path pribadi**. Jangan pernah commit `mcp_config.json` asli milikmu ke GitHub. Lihat [`SECURITY.md`](./SECURITY.md).

## Overview

**Antigravity MCP & Skills Starter Pack** adalah katalog kurasi **40 MCP Server**, **7 Bundles**, **13 Bundled Skills**, dan **30+ Plugin/Skills** yang dipakai sehari-hari di **Google Antigravity** (kompatibel juga untuk Claude Code, Cursor, Codex, dan MCP client standar lainnya).

Repo ini menyediakan:
- **Katalog terstruktur (`CATALOG.md` & `catalog.json`)** — penjelasan fungsi tiap MCP dalam Bahasa Indonesia biar pemula langsung paham kegunaannya.
- **7 Curated Bundles (`bundles.json`)** — paket siap pakai per kebutuhan (*ngoding, desain UI/Figma, 3D, konten video, motion graphic viral, debugging web, dan database*).
- **13 Bundled Skills (`skills/`):**
  - **UI/UX & Frontend:** `frontend-developer`, `ui-ux-designer`, `tailwind-design-system`, `image-first-ui`, `ui-visual-validator`
  - **Coding, Git & Review:** `debugger`, `code-review-excellence`, `git-advanced-workflows`
  - **Dokumentasi & Browser CLI:** `context7-mcp`, `context7-cli`, `find-docs` *(dari `upstash/context7`)*, `playwright-cli` *(dari `microsoft/playwright-cli`)*
  - **Video & Animasi:** `motion-graphics` (`/motion-graphics`) — panduan workflow & aturan motion craft untuk video animasi, kinetic typography, caption dinamis per kata, dan infografis bento-grid tanpa After Effects/CapCut.
- **CLI Installer (`bin/cli.js`)** — cari, cek lingkungan (`doctor`), install MCP per nama/bundle ke `mcp_config.json` (backup otomatis `.bak`), serta install skill via `install-skill`.

Contoh alur kerja setelah MCP & Skill terpasang:
- *"Baca desain Figma ini dan ubah ke komponen React + cek kontras warnanya"* → memakai `figma`, `21st`, dan `antislop`
- *"Bikin UI dashboard dulu dalam bentuk gambar target lalu implementasi 1:1 dan cek screenshot"* → memakai `/image-first-ui` + `playwright` + `antislop`
- *"Bikin video animasi motion graphic 9:16 pakai `/motion-graphics` dengan caption dinamis dan infografis bento"* → memakai `motion-graphics` skill + bundle `motion-video` (`ffmpeg-studio`, `lottie-creator`, `mcp-motion`) + `remotion-dev/skills`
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
| `motion-video` | 7 | Video animasi & motion graphic tanpa After Effects: `ffmpeg-studio`, `ffmpeg`, `lottie-creator`, `mcp-motion`, `21st`, `threejs`, `playwright` |
| `web-debug` | 5 | Testing, audit, & riset web: `playwright`, `chrome-devtools`, `browser-mcp`, `fetch`, `duckduckgo` |
| `data-db` | 5 | Database & spreadsheet: `sqlite`, `dbhub`, `excel`, `filesystem`, `time` |

### Motion Graphics & Video Animasi

Khusus buat bikin video **kinetic typography, dynamic captions (TikTok/Reels/Shorts), bento-grid infographic, dan explainer 2D/3D** langsung dari Antigravity tanpa After Effects/CapCut:

```bash
# 1. Pasang bundle MCP animasi & editing video
npx github:AdhaRafi/antigravity-mcp-starter-pack install --bundle motion-video

# 2. Pasang skill /motion-graphics dari repo ini ke global skills (~/.gemini/config/skills)
npx github:AdhaRafi/antigravity-mcp-starter-pack install-skill motion-graphics
# (Atau per proyek ke .agents/skills dengan --skills-dir .agents/skills)

# 3. Opsional untuk video animasi React (Remotion):
npx skills add remotion-dev/skills

# 4. Alternatif explainer HTML/GSAP/Three.js + export MP4 (plugin Antigravity):
# Pasang `bang-motion` (https://github.com/bangtutorial/bang-motion)
```

#### Contoh Prompt Siap Pakai (Tinggal Copas)

- **Video Reels / TikTok Kinetic Typography & Bento Infographic (`9:16`):**
  > *"Pakai `/motion-graphics` (atau `bang-motion`), bikin video vertikal `1080x1920` durasi 20 detik membahas 3 tips AI coding: scene pembuka kinetic typography, bento-grid infographic dengan angka animasi, safe-zone caption TikTok, lalu export MP4 `H.264 + yuv420p`."*
- **Auto-Caption & Rapikan Klip Video (`ffmpeg-studio` + `ffmpeg`):**
  > *"Potong bagian diam di `raw.mp4`, format jadi vertikal `9:16` buat TikTok/Reels, kasih auto-caption dinamis per kata, lalu export siap upload."*
- **Figma ke Kode + Cek Aksesibilitas (`figma` + `21st` + `antislop` + `ui-ux-designer`):**
  > *"Baca frame Figma ini, buat komponen React-nya, pastikan kontras teks lolos WCAG AA, lalu verifikasi tampilannya lewat Playwright."*

### Kategori MCP (`40` Server)

| Kategori | Jumlah | Contoh Server |
| --- | :---: | --- |
| `design-ui` — Desain, UI/UX & Frontend | 5 | `21st`, `figma`, `cursor-talk-to-figma`, `figcraft`, `antislop` |
| `3d-game` — 3D, Animasi & Game | 7 | `blender`, `3dsmax`, `threejs`, `manim`, `mcp-motion`, `lottie-creator`, `lottiefiles` |
| `content-docs` — Konten, Video & Dokumen | 6 | `flow`, `ffmpeg-studio`, `ffmpeg`, `youtube-transcript`, `docx`, `excel` |
| `browser-research` — Browser, Scraping & Riset | 10 | `playwright`, `puppeteer`, `browser-mcp`, `chrome-devtools`, `fetch`, `firecrawl`, `duckduckgo`, `arxiv`, `context7`, `altworthy` |
| `dev-cloud` — Coding, Database, Cloud & Utilitas | 12 | `git`, `github`, `filesystem`, `sqlite`, `dbhub`, `replit`, `cloudflare`, `memory`, `sequential-thinking`, `time`, `omp`, `omp-worker` |

Lihat tabel lengkap penjelasan & cara install semua 40 server di **[CATALOG.md](./CATALOG.md)**, atau lihat template JSON mentahnya di **[mcp_config.example.json](./mcp_config.example.json)**.

## CLI Reference

Jalankan lewat `node bin/cli.js <command>` (atau `npx github:AdhaRafi/antigravity-mcp-starter-pack <command>`):

| Perintah | Fungsi | Opsi |
| --- | --- | --- |
| `list` | Tampilkan semua MCP server di katalog | `-c, --category <id>` |
| `search <query>` | Cari MCP berdasarkan nama, fungsi, atau tag | — |
| `bundles` | Tampilkan semua paket bundle kurasi | — |
| `skills` | Tampilkan daftar skill bawaan di repo ini | — |
| `install [server...]` | Gabungkan MCP terpilih ke `mcp_config.json` (otomatis backup `.bak`) | `-b, --bundle <name>`, `-f, --force`, `--dry-run`, `--config <path>` |
| `install-skill <name...>` | Salin skill dari repo ini ke folder skills Antigravity | `-f, --force`, `--dry-run`, `--skills-dir <path>` |
| `doctor` | Cek versi `node`, `npx`, `python`, `uvx`, `git`, `ffmpeg`, dan status config | `--config <path>` |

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

- **Desain & Media:** `canva`, `meshy`, `ui-ux-pro-max`, `unslop`, `antislop`, `taste-skill`, `bang-motion`, `sprite-gen`, `figcraft`, `remotion-dev/skills` *(video animasi via React/Remotion: `npx skills add remotion-dev/skills`)*
- **Coding & Workflow:** `vibe-coding-workflow`, `ponytail`, `ecc` *([affaan-m/ecc](https://github.com/affaan-m/ecc) — 10 skill backend, API, keamanan & verifikasi)*, `modern-web-guidance-plugin`, `chrome-devtools-plugin`, `flutter`, `android-cli-plugin`, `zapier`
- **Cloud, Docs & AI:** `context7` *(Marketplace plugin resmi Upstash Context7)*, `vercel-plugin`, `supabase`, `firebase`, `cloudflare`, `cloudflare-security-audit`, `railway`, `gemini-api`, `google-antigravity-sdk`, `data-agent-kit-plugin`, `google_maps_platform`
- **Riset & Sains *(opsional)*:** `scientific-literature`, `chemistry`, `genomics`, `structural-biology`, `science-overview`
- **Community Skills & Accelerator Plugins:**
  - `microsoft/playwright-cli` *([microsoft/playwright-cli](https://github.com/microsoft/playwright-cli))* — automasi browser hemat token berbasis CLI (`npm i -g @playwright/cli@latest`, skill sudah dibundel di `skills/playwright-cli/`)
  - `upstash/context7` *([upstash/context7](https://github.com/upstash/context7))* — lookup dokumentasi library terbaru (`context7-mcp`, `context7-cli`, `find-docs` sudah dibundel di `skills/`)
  - `agy-fast` *([INK-Q/agy-fast](https://github.com/INK-Q/agy-fast))* — plugin akselerator lokal Antigravity (MIT) untuk memangkas jumlah turn LLM, latensi, dan kuota token via batch search/outline/edits/checks (`npx -y agy-fast install`)
  - `uizze/uizze` *([uizze/uizze](https://github.com/uizze/uizze))* — skill UI/UX open-source gratis (`npx skills@latest add uizze/uizze`); server MCP host-nya berbayar, sedangkan skill dan bundled `/image-first-ui` berjalan gratis secara lokal
  - `bang-motion` *([bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion))* — motion graphic web/GSAP/Three.js & explainer export MP4
  - `remotion-dev/skills` *([remotion-dev/skills](https://github.com/remotion-dev/skills))* — skill resmi video animasi React
  - `@rmyndharis/antigravity-skills` *([rmyndharis/antigravity-skills](https://github.com/rmyndharis/antigravity-skills))* — 307 skill coding, arsitektur, UI/UX, DevOps & database *(ambil seperlunya via CLI karena tidak menyertakan skill video/motion)*:
    ```bash
    # Ambil paket coding harian atau 1 skill spesifik tanpa menggemukkan context:
    npx @rmyndharis/antigravity-skills install --bundle core-dev --global
    npx @rmyndharis/antigravity-skills install ui-ux-designer --global
    npx @rmyndharis/antigravity-skills install tailwind-design-system --global
    ```
  - `prompt-optimizer` *(YannJY02)*, `browser-harness` *([browser-use/browser-harness](https://github.com/browser-use/browser-harness))*

## Struktur Repository

```text
antigravity-mcp-starter-pack/
├─ assets/banner.jpg                  # Hero banner README
├─ bin/cli.js                         # CLI installer zero-dependency (`ag-mcp`)
├─ skills/                            # 13 bundled agent skills (UI/UX, coding, docs, browser CLI, motion)
├─ tests/cli.test.js                  # Test otomatis berbasis `node:test`
├─ bundles.json                       # 7 paket kurasi MCP per kebutuhan
├─ catalog.json                       # Indeks metadata 40 MCP server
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
