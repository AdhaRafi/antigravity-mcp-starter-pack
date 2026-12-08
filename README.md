<p align="center">
  <img src="./assets/banner.jpg" alt="Google Antigravity MCP & Skills Starter Pack" width="760" />
</p>

<h1 align="center">Antigravity MCP & Skills Starter Pack</h1>

<p align="center">
  <img src="https://img.shields.io/badge/MCP%20Servers-33-4285F4?style=for-the-badge" alt="33 MCP Servers" />
  <img src="https://img.shields.io/badge/Plugins%20%26%20Skills-31%2B-34A853?style=for-the-badge" alt="31+ Plugins & Skills" />
  <img src="https://img.shields.io/badge/License-MIT-FBBC05?style=for-the-badge" alt="MIT License" />
</p>

Kumpulan kurasi **MCP (Model Context Protocol) Servers**, **Plugins**, dan **Skills** yang aku pakai sehari-hari di **Antigravity** (dan kompatibel juga untuk Claude Code, Cursor, Codex, atau MCP client lainnya).

Repo ini dibuat biar kamu yang baru mulai pakai AI coding agent nggak bingung lagi mau pasang MCP/skill apa aja dan fungsinya masing-masing buat apa.

> **Keamanan:** File [`mcp_config.example.json`](./mcp_config.example.json) di repo ini **100% template bersih** (tidak berisi API key, token, atau path pribadi). Saat menyalin jadi `mcp_config.json` milikmu sendiri, **jangan pernah commit/push file asli yang sudah berisi token ke GitHub.**

---

## Cara Pakai Cepat

1. **Jangan aktifkan semua MCP sekaligus!** Pilih **5–10 MCP** yang paling sesuai kebutuhanmu sekarang supaya hemat RAM dan context window AI tetap lega.
2. Salin entry server yang kamu butuhkan dari [`mcp_config.example.json`](./mcp_config.example.json) ke konfigurasi MCP client kamu:
   - **Antigravity (Global):** `~/.gemini/config/mcp_config.json` (Windows: `C:\Users\<USER>\.gemini\config\mcp_config.json`)
   - **Claude Desktop / Cursor / Codex:** sesuaikan lokasi file config MCP masing-masing.
3. Ganti placeholder seperti `<YOUR_GITHUB_PAT>`, `<YOUR_FIGMA_API_KEY>`, atau `<PATH_TO_MCP_SERVERS>` dengan nilai milikmu.
4. *(Opsional untuk Windows)* Untuk paket npm, kamu bisa pakai `npx -y <nama-paket>` seperti di template, atau install global (`npm i -g <nama-paket>`) lalu arahkan `command: "node"` langsung ke file `.js`-nya supaya startup lebih cepat.
5. Restart aplikasi / reload MCP server dari tab **Customizations → MCP Servers**.

---

## Daftar MCP Servers & Fungsinya

### 1. Desain, UI/UX & Frontend
| Nama MCP | Buat Apa / Kegunaan | Sumber / Cara Install |
| --- | --- | --- |
| **`21st`** | Cari komponen UI modern, tema, inspirasi desain, hingga block video dari 21st.dev. | Remote HTTP (`https://21st.dev/api/mcp`) — butuh API key 21st.dev |
| **`figma`** | Membaca struktur file, layout, warna, dan download aset/gambar dari desain Figma untuk diubah ke kode. | `npx -y figma-developer-mcp` (butuh `FIGMA_API_KEY`) |
| **`cursor-talk-to-figma`** | Mengedit/membuat frame, teks, auto-layout, dan komponen Figma secara dua arah langsung dari AI. | Clone [grab/cursor-talk-to-figma-mcp](https://github.com/grab/cursor-talk-to-figma-mcp) |
| **`figcraft`** | Membuat dan mengaudit desain Figma, design tokens, serta batch edit UI via CLI/bridge FigCraft. | CLI FigCraft lokal (`figcraft-cli mcp`) |
| **`antislop`** | Mengecek kontras warna (WCAG) agar desain UI tidak terlihat generik dan tetap aksesibel. | Clone [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) |

### 2. 3D, Animasi & Game
| Nama MCP | Buat Apa / Kegunaan | Sumber / Cara Install |
| --- | --- | --- |
| **`blender`** | Kontrol Blender langsung lewat Python, inspeksi scene, import aset, hingga generate objek 3D. | `pip install mcp-for-blender` + add-on Blender |
| **`3dsmax`** | Membuat objek 3D, modifier, material, keyframe, dan export di Autodesk 3ds Max lewat MAXScript/Python. | Clone [BluntMan-420/MaxForge-MCP](https://github.com/BluntMan-420/MaxForge-MCP) |
| **`threejs`** | Debugging & inspeksi scene Three.js di web (scene tree, material, shader, kamera, screenshot, GLTF ke R3F). | `npx -y threejs-devtools-mcp` |

### 3. Konten, Video & Dokumen
| Nama MCP | Buat Apa / Kegunaan | Sumber / Cara Install |
| --- | --- | --- |
| **`flow`** | Mengoperasikan **Google Flow** lokal lewat Chrome untuk bikin karakter konsisten, gambar, klip video, narasi (Kokoro/Gemini), caption, sampai gabung video (FFmpeg). | Clone [GTAI-1/flow-mcp](https://github.com/GTAI-1/flow-mcp) (`npm install && npm run build && npm run login`) |
| **`youtube-transcript`** | Mengambil transkrip/subtitle video YouTube untuk diringkas, dianalisis, atau dijadikan catatan/artikel. | `npx -y @kimtaeyoon83/mcp-server-youtube-transcript` |
| **`docx`** | Membaca, membuat, mengedit paragraf, tabel, komentar, dan formatting dokumen Microsoft Word (`.docx`). | `npx -y @knorq/docx-mcp-server` |
| **`excel`** | Membaca, menulis, memformat range, dan membuat tabel di spreadsheet Excel (`.xlsx`). | `npx -y @negokaz/excel-mcp-server` |

### 4. Browser, Scraping & Riset
| Nama MCP | Buat Apa / Kegunaan | Sumber / Cara Install |
| --- | --- | --- |
| **`playwright`** | Otomatisasi browser modern (klik, isi form, screenshot, cek network/console) untuk testing web app. | `npx -y @playwright/mcp` |
| **`puppeteer`** | Otomatisasi browser berbasis Puppeteer untuk navigasi, screenshot, dan evaluasi script halaman. | `npx -y @modelcontextprotocol/server-puppeteer` |
| **`browser-mcp`** | Kontrol browser interaktif yang bisa berhenti untuk minta konfirmasi/login user saat melewati 2FA. | `npx -y @agent360/browser-mcp` |
| **`chrome-devtools`** | Debugging mendalam via Chrome DevTools: performa/trace, Lighthouse audit, heap snapshot (memory leak), dan network inspection. | `npx -y chrome-devtools-mcp` |
| **`fetch`** | Mengambil isi halaman web publik / dokumentasi dan merapikannya ke Markdown. | `pip install mcp-server-fetch` |
| **`firecrawl`** | Web scraping dan ekstraksi konten web terstruktur untuk riset. | Remote HTTP (`https://mcp.firecrawl.dev/v2/mcp`) |
| **`duckduckgo`** | Pencarian web cepat langsung lewat DuckDuckGo tanpa API key. | `npx -y duckduckgo-mcp-server` |
| **`arxiv`** | Mencari, mengambil metadata, dan membaca paper riset ilmiah dari arXiv. | `npx -y @cyanheads/arxiv-mcp-server` |
| **`context7`** | Mengambil dokumentasi library/framework versi terbaru agar AI tidak mengarang API lama. | Remote HTTP (`https://mcp.context7.com/mcp`) |

### 5. Coding, Database, Cloud & Utilitas
| Nama MCP | Buat Apa / Kegunaan | Sumber / Cara Install |
| --- | --- | --- |
| **`git`** | Operasional Git lengkap (status, diff, branch, commit, log, blame, worktree). | `npx -y @cyanheads/git-mcp-server` |
| **`github`** | Buat repo, manage issue, pull request, branch, dan baca/push file ke GitHub. | Remote HTTP (`https://api.githubcopilot.com/mcp/`) — butuh GitHub PAT |
| **`filesystem`** | Akses baca/tulis/pencarian file di folder workspace yang kamu izinkan. | `npx -y @modelcontextprotocol/server-filesystem` |
| **`sqlite`** | Query baca/tulis, buat tabel, dan inspeksi skema database SQLite lokal. | `pip install mcp-server-sqlite` |
| **`dbhub`** | Koneksi multi-database (PostgreSQL, MySQL, MariaDB, dll.) yang hemat token untuk eksplorasi skema & SQL. | `npx -y @bytebase/dbhub` |
| **`replit`** | Mengelola proyek Repl, baca/tulis file, jalankan app, dan deployment di Replit. | Clone [NOVA-3951/Replit-MCP](https://github.com/NOVA-3951/Replit-MCP) |
| **`cloudflare`** | Manajemen Cloudflare Workers, KV, D1, R2, dan konfigurasi edge. | Remote HTTP (`https://mcp.cloudflare.com/mcp`) |
| **`memory`** | Memori knowledge graph persisten (entitas & relasi) agar agent ingat konteks antar sesi. | `npx -y @modelcontextprotocol/server-memory` |
| **`sequential-thinking`** | Membantu agent memecah masalah kompleks langkah demi langkah secara terstruktur. | `npx -y @modelcontextprotocol/server-sequential-thinking` |
| **`time`** | Mengecek waktu lokal saat ini dan konversi zona waktu secara akurat. | `pip install mcp-server-time` |
| **`omp` / `omp-worker`** | Validasi konfigurasi Oh My Posh dan delegasi sub-task coding ke worker lokal. | HTTP (`https://ohmyposh.dev/api/mcp`) & `npx -y omp-worker-mcp` |

---

## Daftar Plugin & Skills Rekomendasi (Antigravity Marketplace & Komunitas)

Selain MCP server di atas, kamu bisa langsung cari dan pasang plugin berikut lewat **Antigravity Marketplace**:

### Desain, UI & Media
- **`canva`** — Buat, edit, resize, dan cek konsistensi brand desain Canva langsung lewat MCP.
- **`meshy`** — Generate model 3D dari teks/gambar lengkap dengan tekstur dan export `GLB`/`FBX`/`OBJ`/`USDZ`.
- **`ui-ux-pro-max`** — Panduan sistem desain, palet warna, tipografi, branding, hingga presentasi slide HTML.
- **`unslop`** & **`antislop`** — Membantu menghilangkan tampilan UI "AI generik" dan komentar kode yang berisik.
- **`taste-skill`** — Arahan *art direction* untuk landing page dan layar aplikasi yang lebih terkurasi.
- **`bang-motion`** — Skill desain motion graphic, demo produk, dan tipografi kinetik di browser.
- **`sprite-gen`** — Membantu pembuatan aset sprite untuk game 2D.

### Coding, Workflow & Produktivitas
- **`vibe-coding-workflow`** — Alur kerja terstruktur dari riset ide, PRD, technical design, build, review, hingga verifikasi end-to-end.
- **`ponytail`** — Gaya kerja *lazy senior developer*: solusi paling ringkas dan bersih tanpa over-engineering.
- **`modern-web-guidance-plugin`** — Best practice pengembangan web modern terbaru.
- **`chrome-devtools-plugin`** — Skill debugging aksesibilitas (a11y), memory leak, dan performa web.
- **`flutter`** & **`android-cli-plugin`** — Skill resmi untuk pengembangan aplikasi Dart, Flutter, dan Android.
- **`zapier`** — Hubungkan dan otomatisasi aksi ke ribuan aplikasi (Gmail, Sheets, YouTube, Slack, dll.).

### Cloud, Backend & AI
- **`vercel-plugin`** — Panduan lengkap Next.js, AI SDK, deployment CI/CD, caching, queues, dan Vercel Workflow.
- **`supabase`** — Manajemen database Postgres, migrasi, edge functions, dan best practice Supabase.
- **`firebase`** — Setup Auth, Firestore, Crashlytics, Hosting, dan Firebase AI Logic.
- **`cloudflare`** & **`cloudflare-security-audit`** — Workers, Durable Objects, R2, dan audit keamanan.
- **`railway`** — Deploy dan troubleshooting aplikasi/database di Railway.
- **`gemini-api`** & **`google-antigravity-sdk`** — Integrasi Gemini API (gambar, audio, video, live API) dan pembuatan agent dengan AGY SDK.
- **`data-agent-kit-plugin`** & **`google_maps_platform`** — Pipeline data BigQuery/Dataform/dbt dan integrasi Google Maps.

### Riset & Sains *(opsional, jika bekerja di bidang riset)*
- **`scientific-literature`**, **`chemistry`**, **`genomics`**, **`structural-biology`**, **`science-overview`** — Pencarian paper PubMed/arXiv/Europe PMC, basis data senyawa (ChEMBL/PubChem), genomik (Ensembl/ClinVar), dan struktur protein 3D (PDB/AlphaFold).

### Community Skills Tambahan
- **`prompt-optimizer`** *(oleh YannJY02)* — Menganalisis draf prompt, mendeteksi konteks yang kurang, dan merapikannya sebelum dieksekusi.
- **`browser-harness`** *([browser-use/browser-harness](https://github.com/browser-use/browser-harness))* — Kontrol browser nyata lewat CDP untuk halaman interaktif/berbasis sesi login.

---

## Kredit & Lisensi

- Template konfigurasi dan panduan di repo ini berlisensi **MIT** (bebas dipakai, dimodifikasi, dan dibagikan kembali).
- Seluruh MCP server, plugin, dan skill yang disebutkan di atas adalah hak cipta dan mengikuti lisensi masing-masing developer/organisasi pembuat aslinya.
