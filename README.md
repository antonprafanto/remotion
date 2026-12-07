# Remotion AI Video Kit — Bikin Video Edukasi 9:16 Cukup Pakai Prompt AI

Template siap pakai untuk memproduksi video edukasi pendek **TikTok / Instagram Reels / YouTube Shorts / Facebook Reels** — **cukup ngobrol dengan AI coding agent kamu** (Antigravity, Claude Code, Cursor, Windsurf, Codex).

Kamu **tidak perlu** jago coding atau setting terminal manual satu per satu. Seluruh alur produksi, standar anti-"AI slop", audit independen 2-gerbang, QA audio/video, hingga guardrail upload HP sudah tertanam di `AGENTS.md` & `CLAUDE.md` agar AI langsung mengeksekusinya.

- **Landing Page & Prompt Builder:** https://antonprafanto.github.io/remotion/
- **Panduan Autopilot AI:** [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md)
- **Referensi Teknis Lengkap:** [docs/referensi-teknis.md](docs/referensi-teknis.md)

---

## Yang Bisa Dikerjakan AI di Proyek Ini
1. **Riset tren & sumber primer** (data resmi lembaga, standar baku, jurnal ilmiah) lengkap dengan tag kekuatan bukti editorial (`DATA RESMI`, `KONSENSUS ILMIAH`, `IMBAUAN RESMI`).
2. **Cari footage bebas komersial & adab visual** (Pexels / Wikimedia Commons) atau membuat ilustrasi editorial benda mati/diagram/3D WebGL tanpa makhluk bernyawa.
3. **Menyusun naskah HTPC (Hook DNA #6)** yang padat, sinkron per kata, dengan markup `{tampil|ucap}` & dukungan **font mushaf Arab lokal `Amiri-Bold.ttf`** (`KartuDalil`).
4. **Motion graphics 2D & 3D WebGL** otomatis (Remotion + Three.js + GLSL) dengan standar **anti-"AI slop"** (hard cut on beat, teks `>= 26 px`, anti frame beku).
5. **Narasi ElevenLabs + simulasi gratis (`--estimate`)** lengkap dengan uji pelafalan (`npm run ucapan`), tambal per kata (`voice:kata`), dan 11 SFX sintesis bebas royalti.
6. **QA otomatis & Audit Independen 2-Gerbang** (`lint`, `cek-caption`, `stills --debug`, `beku.py`, `audit.sh`, Whisper lokal, audio `-14 LUFS`, dan audit multi-agent hingga 0 temuan BERAT/SEDANG).
7. **Paket sosmed, carousel turunan, upload HP (ADB) & loop performa 72 jam** — termasuk generator foto profil/banner (`npm run sosmed`), kerangka carousel IG 4:5 + TikTok Photo Mode, guardrail anti-salah-upload ADB (`scripts/hp.mjs`), dan template evaluasi retensi (`templates/performa/`).

---

## Cara Pakai (Tinggal Copy-Paste Prompt!)

### Langkah 1 — Buka Proyek di AI Editor
1. Download / `git clone https://github.com/antonprafanto/remotion.git` ke laptopmu.
2. Buka foldernya di AI editor pilihanmu (**Antigravity**, **Claude Code**, **Cursor**, **Windsurf**, atau **Codex**).

### Langkah 2 — Minta AI Setup Laptopmu Otomatis
Copy-paste prompt ini ke chat AI:

```text
Tolong setup proyek ini di laptop saya sampai siap pakai sesuai AGENTS.md.
Cek dan pasang kebutuhan yang kurang (Node.js, ffmpeg lengkap, npm install, npm run setup).
Kalau nanti saya mau pakai suara ElevenLabs, jelaskan cara pasang API key ke file .env dengan aman.
```

> **Belum punya API key ElevenLabs?** Tenang! Proyek ini tetap bisa jalan dan merender video penuh dalam **mode simulasi gratis** (`npm run estimate <slug>`), baru isi API key kalau sudah mau pakai suara AI sungguhan.

### Langkah 3 — Minta AI Bikin Video Pertama Kamu
Copy-paste prompt ini ke chat AI:

```text
Buatkan 1 video edukasi pendek tentang [TULIS TOPIK KAMU, atau ketik: "carikan 3 topik menarik yang lagi ramai di Indonesia"].

Tolong ikuti seluruh alur di AGENTS.md:
1. Riset data & sumber primer yang valid + pasang tag kekuatan bukti yang tepat.
2. Susun draf naskah HTPC (hook kuat di detik 0), lakukan audit naskah dulu, lalu minta persetujuan saya sebelum membuat suara ElevenLabs.
3. Buat visual 2D atau 3D anti-"AI slop" tanpa makhluk bernyawa, cek pemenggalan caption (`npm run cek-caption`), QA stills/beku/audit, lalu lakukan audit independen sebelum render final `-14 LUFS` dan cover 3:4.
4. Siapkan judul SEO YouTube, caption 4 sosmed (IG <= 2.200 karakter, maks 5 hashtag), dan ide komentar sematan yang aman.
```

---

## Kumpulan Prompt Praktis Lainnya

| Mau Ngapain? | Prompt ke AI |
|---|---|
| **Audit independen naskah / video** | *"Jalankan audit independen (pakai agent terpisah) untuk video/naskah `[slug]` sebagai ahli animasi, content creator, motion designer, dan pengamat sosmed. Cek fakta, AI slop, Safe Zone, caption, dan klasifikasikan BERAT/SEDANG/RINGAN sampai 0 BERAT & 0 SEDANG."* |
| **Ganti branding & buat aset profil sosmed** | *"Ganti branding channel di `src/brand/theme.ts` menjadi `@namachannelku`, lalu jalankan `npm run sosmed` untuk membuat foto profil, banner YouTube, sampul Facebook, dan watermark, plus cek `npm run lint`."* |
| **Bikin carousel IG 4:5 & TikTok Photo Mode** | *"Dari bahan video `[slug]`, buatkan carousel 6–8 slide memakai `src/sosmed/carousel.tsx` (format IG 4:5 dan TikTok Photo Mode 9:16), render ke `out/carousel/`, dan siapkan caption-nya."* |
| **Perbaiki 1 kata / singkatan salah ucap** | *"Kata `[X]` di segmen `[Y]` kurang pas pelafalannya. Tolong tes variasi ejaan dulu (`npm run ucapan`) biar saya dengar, lalu tambal kata itu saja (`npm run voice:kata`) tanpa mengulang seluruh audio."* |
| **Upload & jadwalkan via HP Android (ADB)** | *"HP Android sudah tersambung USB Debugging. Kunci rotasi (`rotlock`), push MP4 ke `sdcard/Movies/remotion-kit/` dan cover ke `sdcard/Pictures/remotion-kit-cover/` lewat `scripts/hp.mjs`, siapkan caption ASCII (maks 5 hashtag), dan ikuti aturan anti-salah-upload di `AGENTS.md` (jangan pilih dari Recents!)."* |
| **Evaluasi performa 48–72 jam** | *"Salin template `templates/performa/` ke `out/performa/`, bantu saya catat angka retensi 3 detik & % ditonton video terbaru, lalu bandingkan 3 teratas vs 3 terbawah untuk perbaikan topik & hook minggu depan."* |

---

## Isi Folder Utama

- `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/remotion-kit.mdc` — Instruksi autopilot tersinkronisasi untuk semua AI editor
- `docs/index.html` — Landing page interaktif + Prompt Builder (GitHub Pages)
- `docs/referensi-teknis.md` — Rangkuman arsitektur, perintah CLI, QA, & troubleshooting
- `src/videos/kertas-a4/` — Contoh jadi #1: animasi **Editorial 2D + SVG**
- `src/videos/cahaya-matahari/` — Contoh jadi #2: animasi **3D WebGL Three.js**
- `src/kit/` — Komponen editorial anti-AI-slop (`SolidTag`, `TagBukti`, `KartuDalil`, `EndCard`, `Sfx`)
- `src/sosmed/` — Generator profil channel (`npm run sosmed`) & kerangka carousel IG 4:5 / TikTok Photo Mode
- `src/brand/` — Identitas channel, palet warna, Safe Zone + pita cover 3:4, & font lokal (`Plus Jakarta Sans`, `IBM Plex Mono`, `Amiri Bold`)
- `scripts/` — Otomasi suara ElevenLabs, `sfx-kit`, render `-14 LUFS`, QA (`audit.sh`, `beku.py`, `cek-caption.mts`, `transkrip.py`), `lacak-layar-hp.py`, dan kontrol HP ADB (`hp.mjs`)
- `templates/performa/` — Template CSV pelacak retensi & hipotesis DNA #6

---

## Prinsip Visual & Adab (Larangan Meng-generate Makhluk Bernyawa)

Dalam proyek ini, seluruh visual ilustrasi/animasi (SVG, 3D, maupun gambar AI) **dibatasi hanya pada benda mati, diagram, peta, grafik data, teks, tumbuhan, dan fenomena alam** — **jangan meng-generate gambar atau ilustrasi makhluk bernyawa** (manusia, karakter kartun, wajah, maupun hewan). Jika topik membutuhkan gambaran situasi nyata, gunakan rekaman/foto nyata yang sah atau ilustrasi objek tak bernyawa (alat, denah, grafik, molekul, bangunan, tumbuhan).

Dasar larangannya dari hadits shahih:

1. **Shahih al-Bukhari No. 5950 & Shahih Muslim No. 2109** (dari Abdullah bin Mas'ud *radhiyallahu 'anhu*), Rasulullah ﷺ bersabda:
   > إِنَّ أَشَدَّ النَّاسِ عَذَابًا عِنْدَ اللَّهِ يَوْمَ الْقِيَامَةِ الْمُصَوِّرُونَ
   > *"Sesungguhnya manusia yang paling berat siksanya di sisi Allah pada hari Kiamat adalah orang-orang yang membuat gambar (makhluk bernyawa)."*

2. **Shahih al-Bukhari No. 2225** (dari jalur Ibnu Abbas *radhiyallahu 'anhuma*), Rasulullah ﷺ bersabda:
   > مَنْ صَوَّرَ صُورَةً فَإِنَّ اللَّهَ مُعَذِّبُهُ، حَتَّى يَنْفُخَ فِيهَا الرُّوحَ، وَلَيْسَ بِنَافِخٍ فِيهَا أَبَدًا
   > *"Barang siapa membuat suatu gambar (makhluk bernyawa), sesungguhnya Allah akan menyiksanya hingga ia meniupkan ruh ke dalamnya, padahal ia tidak akan pernah bisa meniupkannya selamanya."*

   Lalu Ibnu Abbas *radhiyallahu 'anhuma* memberikan jalan keluar:
   > وَيْحَكَ إِنْ أَبَيْتَ إِلَّا أَنْ تَصْنَعَ، فَعَلَيْكَ بِهَذَا الشَّجَرِ، كُلِّ شَيْءٍ لَيْسَ فِيهِ رُوحٌ
   > *"Jika engkau tetap harus membuat gambar, maka buatlah gambar pohon ini — segala sesuatu yang tidak memiliki ruh."*

---

## Lisensi & Keamanan
- Kode starter kit berlisensi **MIT** (lihat [LICENSE](LICENSE)).
- **Jangan pernah** menulis atau menempel API key ElevenLabs di chat publik/GitHub. Simpan hanya di file `.env` lokal (`.env` dan `out/` otomatis diabaikan `.gitignore`).
