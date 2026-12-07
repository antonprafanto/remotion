# Referensi Teknis Proyek (Untuk AI Agent & Developer)

Ringkasan arsitektur, perintah CLI, QA, dan aturan teknis inti di `remotion-ai-video-kit`. Panduan alur produksi autopilot ada di [AGENTS.md](../AGENTS.md) / [CLAUDE.md](../CLAUDE.md).

---

## 1. Struktur Kode Inti
- **`src/brand/theme.ts`**: Pengaturan identitas `channel` (`name`, `handle`, `highlightPrefix`, `tagline`, `topics`, `copyrightYear`), palet `colors`, resolusi `1080×1920` `30 fps`, Safe Zone video (`safeTop: 170`, `safeBottom: 1520`, `safeRight: 960`), dan pita potong cover 3:4 (`coverSafeTop: 240`, `coverSafeBottom: 1680`).
- **`src/brand/fonts.ts`**: Memuat font lokal `Plus Jakarta Sans`, `IBM Plex Mono`, dan font mushaf Arab **`Amiri`** (`Amiri-Bold.ttf`, SIL OFL 1.1) dari `public/fonts/` agar render 100% deterministik offline.
- **`src/lib/narration.ts`**: Parser markup `{tampil|ucap}` dan pembuang audio tag `[...]` untuk forced alignment.
- **`src/lib/timeline.ts` & `src/lib/beats.ts`**: `buildTimeline`, `estimateSpokenTimes`, `mapSpokenTimes` (edit distance), serta `makeBeat()` / `beat()` / `beatEnd()`.
- **`src/components/`**: `Background`, `Captions` (DP pagination `<= 3` kata / `<= 18` huruf, anti kata sambung yatim, opsi `outline`), `Watermark`, `Logo`, `SafeZones` (opsi `cover={true}` untuk pita 3:4), `SceneShell`.
- **`src/kit/`**:
  - `Editorial.tsx`: `SolidTag` (default `>= 26 px`), `TagBukti` (`DATA RESMI`, `KONSENSUS ILMIAH`, `SATU STUDI`, `IMBAUAN RESMI`, `MASIH DIPERDEBATKAN`), `KartuDalil` (teks Arab `Amiri` RTL + terjemahan + rujukan), `Sorot`, `Label`, `Kepala`, `Baris`, `KetFoto`, `Coret`, `Panah`, `DriftGrid`, `LatarDiagram`, `SubpixelImg`, `Foto`, `Rekaman`, `Shot`, `clipAt`, `pingpong`, `offsetAman`, `ramp`, `riseIn`, `breathe`.
  - `EndCard.tsx`: Penutup retensi di atas visual terakhir + wajib `sources` dan `credit` (tanpa SFX di atas kalimat penutup).
  - `Sfx.tsx`: Pemutar efek suara lokal (`public/sfx/*.wav`, terkalibrasi 4–11 dB di bawah ucapan, energi > 150 Hz untuk speaker HP).
- **`src/sosmed/`**:
  - `Sosmed.tsx`, `Root.tsx`, `index.ts`: Paket aset profil sosmed otomatis mengikuti `channel` di `theme.ts` (`npm run sosmed`).
  - `carousel.tsx`: Kerangka slide carousel turunan video (`CarouselFrame`, `NavyGrid`, `Header`, `Footer`, `SlideTag`) — satu desain menghasilkan **IG 4:5 (`1080×1350`)** & **TikTok Photo Mode (`1080×1920`)**.
- **`src/three/`**: `Stage` (`alpha: false`), `PostFX` (composer sinkron + `SanitizeEffect` anti-NaN GPU Intel + `AgX`/`ACES`), `CameraRig`, `camPath` (interpolasi bola + `projector()`), `Sun3D`, `Planet3D` (prosedural), `Earth3D` (opsional tekstur NASA), `StarField`, `Streaks3D`, `Trail`, `Dust`, `FootagePlane` (frame blending).
- **`src/videos/`**:
  - `kertas-a4/` — Contoh referensi #1 (Editorial 2D + SVG + SFX + `Cover`).
  - `cahaya-matahari/` — Contoh referensi #2 (3D WebGL + multi-segmen `SceneShell` + `camPath` + `projector()` + `Cover`).
- **`templates/performa/`**: Template CSV loop evaluasi 48–72 jam (`kartu.csv`, `metrik.csv`, `retensi.csv`).

---

## 2. Perintah CLI Lengkap

### Setup, Branding & Pratinjau
- `npm run setup` — Membuat 11 SFX `.wav` bebas hak cipta (`sfx-kit`) lalu cek seluruh prasyarat (`cek-setup`).
- `npm run dev` — Membuka Remotion Studio.
- `npm run lint` — `tsc --noEmit` (`noUnusedLocals: true`).
- `npm run sosmed` — Render paket profil channel (foto profil 1080×1080, banner YouTube 2560×1440 + JPG, sampul FB 1640×720, watermark YT 150×150, logotype transparan + pratinjau area aman di `out/sosmed/cek/`).
- `npm run demo-footage` — Membuat klip MP4 demo 1080×1920 30fps ke `public/footage/demo/latar-demo.mp4` untuk latihan `<Rekaman>`.

### Suara & Timeline
- `npm run estimate <slug>` — Bangun `timeline.generated.json` estimasi tanpa API key (juga `npm run voice -- <slug> --estimate`).
- `npm run voices -- --json` — Cek kuota & simpan kandidat suara Indonesia ke `out/voices.json`.
- `npm run voice -- <slug> --sample Nama` — Uji 3 segmen pertama ke `out/sampel-suara/`.
- `npm run voice -- <slug>` — Generate narasi MP3 penuh (`public/voice/<slug>/voice.mp3`), `words.json`, & `timeline.generated.json`.
- `npm run timeline -- <slug> --tulis` — Perbarui teks tampilan `{tampil|ucap}` tanpa panggil API ulang.
- `npm run ucapan -- <slug> "kalimat {X}" "v1" "v2"` — Uji pelafalan kata/singkatan (wajib didengar telinga untuk akronim).
- `npm run voice:ganti -- <slug> <segId>` — Regenerasi 1 segmen lalu sambung di titik sunyi (`< -45 dBFS`).
- `npm run voice:kata -- <slug> <kata> <donor.mp3> --donor=a,b --target=c,d` — Tambal 1 kata dengan normalisasi RMS & crossfade 15 ms.

### QA, Render & Cleanup
- `npm run cek-caption -- <slug>` — Cetak semua halaman caption (`buildPages`) + peringatkan angka-satuan atau frasa yang terpotong canggung sebelum render.
- `npm run stills -- <Id> <detik...> [--debug] [--scale=0.5]` — Render frame PNG (`--gl=angle` aktif otomatis). Di PowerShell, jika `--flag` termakan npm, jalankan langsung `npx tsx scripts/stills.mts ...`.
- `npm run final -- <slug> [--frames=a-b] [--concurrency=1] [--cache=1024]` — Render H.264 `CRF 15` PNG-intermediate (satu render dalam satu waktu lewat kunci `%TEMP%/remotion-kit-render.lock`), lalu normalisasi audio dua-pass ke `-14 LUFS` (`AAC 320 kbps`) + tanam metadata sumber/hak cipta ke `out/<slug>.mp4`.
- `npx remotion still <CoverId> out/<slug>-cover.jpg --image-format=jpeg --jpeg-quality=92` — Render thumbnail cover (otomatis memakai `angle` dari `remotion.config.ts`).
- `bash scripts/qa/audit.sh <slug>` — Cek stream, `blackdetect`, lembar kontak 1 fps, kata/detik.
- `python scripts/qa/beku.py out/<slug>.mp4` — Cek rentang diam `>= 0,5 dtk` & frame dobel (`tblend`).
- `out/probe/stt-venv/Scripts/python.exe scripts/qa/transkrip.py public/voice/<slug>/voice.mp3` — Audit pelafalan lokal via `faster-whisper`. **Catatan:** Whisper selalu menulis singkatan kapital (`BMKG`), sehingga singkatan wajib *ear-check*; kata janggal pada audio panjang wajib dicek ulang pada potongan `±3 dtk` via ffmpeg sebelum render ulang.
- `python -P scripts/lacak-layar-hp.py <footage-1080x1920.mp4> <out.json>` — Lacak 4 sudut layar HP putih polos (butuh `opencv-python` + `numpy`) untuk menempel UI rekaan di atas footage HP asli.
- `npm run bersih-temp` — Hapus sisa bundle Remotion di `%TEMP%`.

---

## 3. Aturan Teknis Video, Stabilitas Render & ADB

1. **Kecepatan putar footage:** `kecepatan × fps_klip / 30` harus bilangan bulat (`30 fps -> 1×`, `60 fps -> 0,5×/1×`, `24 fps -> 1,25×`, `25 fps -> 1,2×`), atau interpolasi dulu:
   - `ffmpeg -i src.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920,minterpolate=fps=60:mi_mode=mci" -an out-60.mp4`
   - Untuk klip VFR / frame duplikat: `mpdecimate,framerate=fps=75` (diputar `0,4×`).
   - Atau pasang `fps={fpsKlip}` pada `FootagePlane` untuk *frame blending*.
2. **Gerakan foto & stabilitas WebGL/Chromium:**
   - Selalu gunakan `Foto` / `SubpixelImg` (`transform: translate3d(...) scale(...)`), jangan animasikan CSS `left/top`.
   - Hindari CSS `filter: blur()` di atas kanvas WebGL dan SVG turbulence live di area besar (rawan bikin headless Chrome hang) — pre-blur dengan `ffmpeg (gblur)` dan pakai PNG grain statis.
3. **Stabilitas RAM & Memory Reaper (Windows):**
   - Satu render butuh ±3–4 GB RAM (Chrome headless bisa melonjak sesaat ±6–7 GB pada shared GPU memory). Gunakan `--concurrency=1` dan `--cache=1024`.
   - Jika render latar dimatikan *memory reaper* AI editor saat sesi diam, proses yatim `node`/`chrome`/`ffmpeg` akan gagal di ±90% (`FFmpeg exit 3221225794 / 0xC0000142`). Hentikan pohon proses yatim, pastikan `%TEMP%\remotion-kit-render.lock` sudah terhapus, lalu pantau render secara aktif atau jalankan `npm run final` di PowerShell terpisah.
4. **Upload via HP (ADB `scripts/hp.mjs`):**
   - Pisahkan folder: `node scripts/hp.mjs push out/<slug>.mp4 sdcard/Movies/remotion-kit/<slug>.mp4` dan cover `node scripts/hp.mjs push out/<slug>-cover.jpg sdcard/Pictures/remotion-kit-cover/<slug>-cover.jpg` (otomatis memicu *media scanner* galeri Android dan memberi peringatan bila `.jpg` masuk ke `Movies/`).
   - Kunci rotasi sebelum upload: `node scripts/hp.mjs rotlock`, lalu kembalikan sesudah selesai: `node scripts/hp.mjs rotfree`.
   - Perintah UI: `node scripts/hp.mjs ui [regex]`, `tapt "<teks>"`, `tap x y`, `typef <caption-ascii.txt>`, `shot <nama>` (disimpan ke `%TEMP%/remotion-kit-hp`).
   - `type`/`typef` hanya menerima ASCII murni; di Git Bash kirim path remote tanpa leading `/` (`sdcard/...`).
   - **Anti-salah-upload:** di IG/TikTok/FB selalu pindah ke album `Videos` (jangan `Recents`), cek badge durasi `0:xx`/`1:xx`, dan pastikan editor menampilkan video bergerak (bukan klip foto 5 detik dengan banner `Explore audio / Tap to browse`).
