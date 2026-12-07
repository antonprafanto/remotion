# Panduan Autopilot untuk Semua AI Agent (`AGENTS.md`)

> Dokumen ini adalah **Single Source of Truth** untuk semua AI coding agent (Antigravity, Claude Code, Cursor, Windsurf, Codex). File `CLAUDE.md` disinkronkan identik dengan dokumen ini, dan detail CLI lengkap ada di [docs/referensi-teknis.md](docs/referensi-teknis.md).

Repositori ini dirancang agar **user non-teknis cukup memberi prompt sederhana**, sementara **AI Agent mengerjakan seluruh proses teknis** secara mandiri dari riset sampai video siap unggah dan evaluasi performa.

Selalu berkomunikasi dengan user dalam bahasa Indonesia yang santai, jelas, dan jujur. Jangan membebani user dengan perintah terminal manual jika kamu bisa menjalankannya langsung.

---

## 1. Mode Setup Otomatis (Saat User Minta Setup Proyek)
1. Cek lingkungan: `node -v`, `ffmpeg -version`, `python --version`, `adb version`.
2. Jika `ffmpeg` belum terpasang atau tidak punya filter `loudnorm`/`ebur128`/`minterpolate`/`blackdetect`, bantu pasangkan otomatis sesuai OS (Windows: `winget install Gyan.FFmpeg` atau `choco install ffmpeg`; macOS: `brew install ffmpeg`; Linux: `sudo apt install ffmpeg`).
3. Jalankan `npm install` lalu `npm run setup` (mensintesis 11 efek suara lokal `public/sfx/*.wav` dan memverifikasi kesiapan termasuk font lokal `Plus Jakarta Sans`, `IBM Plex Mono`, & `Amiri Bold`).
4. Jelaskan dengan sederhana bahwa proyek siap dicoba (`npm run dev` untuk pratinjau), dan mode simulasi gratis `npm run estimate <slug>` bisa dipakai tanpa API key.
5. Jika user ingin membuat suara AI ElevenLabs, pandu menyalin `.env.example` menjadi `.env` lalu mengisi `ELEVENLABS_API_KEY` secara lokal (**JANGAN pernah membaca, mencetak, atau meng-commit isi `.env`**).

---

## 2. Mode Produksi Video End-to-End

### Langkah A — Riset Topik, Sumber Primer & Rambu Editorial
- Jika user belum punya topik spesifik, cek berita/rilis data terbaru lalu usulkan ±3 topik yang dekat dengan kehidupan sehari-hari, ada efek *"oh gitu ternyata"*, dan data primernya tersedia -> tunggu user memilih.
- Urutan prioritas sumber: **dokumen & data primer** (BPS, BI, BMKG, Kemenkes, OJK, teks UU, standar ISO/BIPM, putusan resmi) -> **riset *peer-reviewed* / lembaga riset kredibel** -> media massa (hanya sebagai penunjuk jalan).
- Jangan melebihkan klaim: jika sumber menyebut *"kemungkinan"*, tulis begitu; angka pengandaian jangan disajikan sebagai data. Tahun data wajib tampil di layar.
- Catat sumber di komentar tiap segmen dan di `export const sources` pada `src/videos/<slug>/script.ts`.
- **Rambu editorial & hukum:**
  - Gunakan tag kekuatan bukti editorial (`TagBukti` di `src/kit/Editorial.tsx`): `DATA RESMI` · `KONSENSUS ILMIAH` · `SATU STUDI` · `IMBAUAN RESMI` · `MASIH DIPERDEBATKAN`.
  - Membongkar mitos: pakai pola **fakta -> mitos -> kenapa keliru -> fakta** (jangan biarkan kalimat mitos tampil terlalu lama tanpa dicoret `> 0,5 dtk`).
  - Privasi & merek: buramkan wajah, nama pribadi, nomor telepon, dan pelat nomor kendaraan pada tangkapan layar/footage; jangan menyebut merek secara negatif kecuali tercantum pada daftar resmi otoritas (mis. OJK/BPOM); tidak memberi diagnosis medis pribadi atau rekomendasi investasi; tidak pernah menahan info keselamatan di *cliffhanger*.
  - **Standar dalil (bila topik dikaitkan dengan edukasi Islam):** gunakan komponen `KartuDalil` + font Arab lokal `Amiri`; ayat Al-Qur'an wajib menyebut surah + ayat + terjemahan resmi Kemenag RI (teks Arab dicek akurat); hadis utamakan riwayat shahih/hasan dengan kitab & nomor terverifikasi (hindari hadis dhaif/palsu).

### Langkah B — Draf Naskah HTPC (`script.ts`) + Audit Gerbang 1 + Persetujuan User
Buat folder `src/videos/<slug>/` (lihat referensi `src/videos/kertas-a4/` untuk 2D atau `src/videos/cahaya-matahari/` untuk 3D):
- **Hook (0–3 dtk, pola DNA #6):**
  - Klaim utuh langsung tampil di frame 0 dan mulai terucap `<= 0,3 dtk`.
  - Subjek konkret tampil `<= 1,5 dtk` dan sudah bergerak; kalimat pertama langsung menjawab *"soal apa"* + *"kenapa saya peduli"*.
- **Tension:** satu ketukan bersumber yang menaikkan taruhan atau membuka *"kenapa?"* (tanpa menahan info keselamatan).
- **Payoff:** penjelasan mekanisme berbasis fakta + visual jelas; tempo rapat tanpa isian (target umum 50–80 dtk, tapi durasi mengikuti kelengkapan isi).
- **Outro:** kesimpulan singkat + penutup `Oh... gitu ternyata.` dengan `export const tail = 0.5`.
- Gunakan markup `{tampil|ucap}` (mis. `{210|dua ratus sepuluh}`, `{HP|hape}`) dan audio tag ElevenLabs v4 seperlunya (`[casual]`, `[inhales]`). Untuk singkatan seperti `BMKG`, jangan menebak ejaan huruf per huruf — uji dulu dengan `npm run ucapan`.
- **Audit Gerbang 1 (pra-suara):** sebelum menyerahkan draf ke user, lakukan audit kritis independen (idealnya lewat subagent terpisah) terhadap fakta vs sumber primer, kelengkapan poin keselamatan/hukum, alur HTPC, dan bahasa awam.
- **GERBANG WAJIB:** minta persetujuan user pada draf naskah **sebelum** memanggil `npm run voice -- <slug>`. Selama menunggu ACC atau tanpa `.env`, gunakan `npm run estimate <slug>`.

### Langkah C — Cari Aset Visual & Footage Bebas Komersial
- Utamakan foto/rekaman nyata bebas hak cipta dari **Pexels** atau **Wikimedia Commons (CC0 / Public Domain / CC BY)**; wajib cantumkan kredit **CC BY** di `credits`, `EndCard`, dan caption.
- **Cara sourcing yang aman & etis:**
  - Halaman pencarian web Pexels sering memblokir scraping script (403). Cari ID kandidat lewat pencarian web (`pexels.com`), lalu unduh lewat tautan unduh resmi Pexels dan periksa frame-nya (buat lembar kontak di `data-raw/<slug>/`). Jangan pernah mencoba melewati proteksi anti-bot.
  - **JANGAN pernah memasukkan email pribadi user** ke header `User-Agent`, URL, atau payload saat memanggil API Wikimedia Commons/layanan lain — pakai `User-Agent` generik.
  - Cek isi frame footage sebelum dipakai: lokasi/papan nama, merek/logo, pelat nomor, wajah sensitif/anak, dan fps *isi* sebenarnya (klip 60 fps bisa berisi 10–20 fps efektif).
- **Gerak mulus footage:** `kecepatan * fps_klip / 30` harus bilangan bulat (`30 fps -> 1x`, `60 fps -> 0,5x/1x`, `24 fps -> 1,25x`, `25 fps -> 1,2x`), atau proses dulu via `ffmpeg` (`minterpolate` / `mpdecimate`) serta pakai `FootagePlane` / `<Rekaman>`. Untuk mockup layar HP bergerak, gunakan `scripts/lacak-layar-hp.py`.

### Langkah D — Buat Suara, Audio QA & Bangun Adegan Anti-"AI Slop"
- Setelah naskah disetujui & `.env` tersedia:
  - Untuk singkatan/istilah asing, hasilkan variasi dengan `npm run ucapan` dan minta user memilih **dengan telinga** sebelum generate suara penuh.
  - Jalankan `npm run voice -- <slug>`. Jika perlu tambal 1 kata/segmen tanpa buang kredit, pakai `npm run voice:kata` (paling stabil intonasinya) atau `npm run voice:ganti`.
  - **QA pelafalan lokal:** jalankan `transkrip.py` (Whisper lokal bila tersedia). **Catatan kritis:** Whisper selalu menulis singkatan sebagai huruf kapital (`BMKG`), jadi **tidak bisa** membedakan bacaan Inggris vs Indonesia (wajib didengar telinga). Jika Whisper salah membaca 1 kata pada audio panjang, uji ulang potongan `±3 dtk` via ffmpeg sebelum memutuskan render/TTS ulang.
- Sinkronkan semua animasi dan `<Sfx>` memakai `beat('kata')` / `beatEnd('kata')` dan `segStart('id')`. **DILARANG memasang `<Sfx>` di atas kalimat penutup `EndCard`** agar suara penutup terdengar bersih.
- **Aturan Visual & Anti-"AI Slop" (WAJIB DIPATUHI):**
  1. **Larangan syariat — DILARANG meng-generate makhluk bernyawa (manusia, karakter, wajah, hewan)** dalam bentuk apa pun (SVG, 3D, maupun gambar AI; rujukan *Shahih al-Bukhari No. 5950 & 2225; Shahih Muslim No. 2109*). Gunakan hanya objek tak bernyawa: diagram, peta, grafik data, benda/alat, bangunan, molekul, tumbuhan, fenomena alam, atau foto/footage nyata bebas hak cipta tanpa menampilkan wajah secara negatif/sensitif.
  2. **Larangan elemen "AI slop":** hindari pil kaca bercahaya (*glowing pills*), grid ikon generik (mis. puluhan ikon serangga/ember), kartu dashboard placeholder abu-abu, ikon jam/stopwatch (pakai tipografi angka mono), dan adegan diagram di latar navy polos terlalu lama (`>= 10 dtk` di 35 dtk pertama — selingi dengan foto/footage nyata).
  3. **Transisi & komposisi:** dilarang *crossfade/dissolve* antar dua layout penuh teks (*double exposure*) — gunakan **hard cut on beat** dan pastikan **frame 0 sesudah setiap cut sudah terkomposisi** (tidak pernah cut ke layar kosong).
  4. **Tipografi & grafik jujur:** seluruh teks layar **>= 26 px** (termasuk tag, label `ILUSTRASI`, dan sumber); teks layar jangan hanya mengulang kata caption; grafik batang mulai dari `0` dengan satuan & tahun tertulis; stempel jangan menimpa teks aturan/angka.
  5. **Anti-beku:** jangan biarkan layar diam `>= 0,5 dtk` (`LatarDiagram`, `DriftGrid`, `breathe`, atau `Foto`/`SubpixelImg` dengan `translate3d`/`scale`).
  6. **Zona aman:** video di `y 200..1500` dan `x <= 950`; **sampul (`Cover`)** taruh seluruh teks judul penting di **pita potong 3:4 tengah (`y 240–1680`, ideal `y 300–1000`)** agar tidak terpotong di grid profil IG & TikTok.
  7. **Stabilitas Chromium saat render:** hindari CSS `filter: blur()` di atas kanvas WebGL dan filter SVG turbulence live pada bidang besar (bisa membuat headless Chrome hang) — pre-blur footage lewat `ffmpeg (gblur)` dan gunakan PNG grain statis.
  8. **EndCard:** tampil di atas visual terakhir yang tetap bergerak (bukan layar hitam) dengan `sources` + `credit` wajib terlihat.
- Daftarkan komposisi & cover (`Still`) di `src/Root.tsx` serta di `VIDEOS` pada `scripts/render.mts`.

### Langkah E — QA Teknis, Render Final & Audit Independen (Gerbang 2)
1. `npm run lint` (`tsc --noEmit`) — wajib 0 error.
2. `npm run cek-caption -- <slug>` — periksa daftar halaman caption sebelum render; jika ada frasa tetap yang terpotong canggung (mis. `20 | tahun`, `orang | tuamu`), rekatkan dengan markup `{20 tahun|dua puluh tahun}` lalu jalankan `npm run timeline -- <slug> --tulis`.
3. `npm run stills -- <CompositionId> 0 5 15 --debug` (dan `<CoverId> 0`) — **baca file PNG hasilnya** untuk memeriksa Safe Zone, pita cover 3:4, kontras, dan anti-AI-slop.
4. `npm run final -- <slug> --concurrency=1` -> menghasilkan satu file final `out/<slug>.mp4` (`CRF 15`, audio ternormalisasi 2-pass `-14 LUFS`, metadata lengkap). Untuk cover: `npx remotion still <CoverId> out/<slug>-cover.jpg --image-format=jpeg --jpeg-quality=92`.
   - **Stabilitas RAM & Reaper Windows:** hanya jalankan **SATU** `npm run final` dalam satu waktu (dijaga `scripts/lib/antre.mts`). Jika render latar dimatikan oleh *memory reaper* AI editor saat sesi diam, proses yatim (`node`/`chrome`/`ffmpeg`) akan gagal di ±90% (`FFmpeg 0xC0000142`) — segera hentikan pohon proses yatim, pastikan lock `%TEMP%\remotion-kit-render.lock` lepas, lalu pantau render secara aktif atau jalankan di jendela PowerShell terpisah.
5. Jalankan skrip QA:
   - `python scripts/qa/beku.py out/<slug>.mp4` (cek rentang diam `>= 0,5 dtk` & frame dobel).
   - `bash scripts/qa/audit.sh <slug>` (cek stream, `blackdetect`, lembar kontak 1 fps, kata/detik).
6. **Audit Independen Gerbang 2 (WAJIB untuk kualitas produksi):**
   - Minta agent terpisah/baru (yang tidak merakit video) mengaudit hasil final `out/<slug>.mp4` sebagai *ahli animasi, content creator, ahli motion graphic, dan pengamat sosmed* (ekstrak frame via `ffmpeg`, **jangan** jalankan render Remotion baru saat audit).
   - Klasifikasikan temuan: **BERAT** (salah fakta/hukum/privasi/slop parah/terpotong UI), **SEDANG** (transisi kasar, beku, teks < 26 px, pemenggalan caption janggal), **RINGAN**.
   - Perbaiki -> render ulang -> audit ulang sampai **0 BERAT & 0 SEDANG** sebelum dinyatakan siap unggah.

### Langkah F — Caption 4 Sosmed, Carousel Turunan & Upload via HP (ADB)
- Siapkan paket unggah 4 platform (**TikTok, Instagram Reels, Facebook Reels, YouTube Shorts**):
  - **Judul YouTube & baris pertama caption:** gunakan frasa pencarian nyata (*SEO*) yang benar-benar dicari orang, bukan sekadar kata *"ternyata"*.
  - **Batasan platform:** caption IG **<= 2.200 karakter**; **maksimal 5 hashtag** untuk TikTok & IG (hashtag ke-6 diam-diam hilang `#`-nya); siapkan versi **ASCII murni** (tanpa emoji/em-dash/panah Unicode) bila mengetik via `scripts/hp.mjs typef`.
  - **Label AI:** nyalakan label AI di TikTok/IG/FB bila memakai suara AI (di TikTok Studio wajib diset *sebelum* post karena post terjadwal tidak bisa diedit).
  - **Komentar sematan (*pinned comment*):** gunakan pertanyaan pilihan ganda/ringan yang aman — hindari mengajak penonton menceritakan data pribadi sensitif atau pengalaman tertipu secara rinci di kolom komentar publik.
- **Turunan murah (opsional):** gunakan `src/sosmed/carousel.tsx` untuk merender slide carousel **IG 4:5 (`1080x1350`)** + **TikTok Photo Mode (`1080x1920`)** dari bahan visual video yang sama, serta `npm run sosmed` untuk paket foto profil & banner channel.
- **ATURAN WAJIB ANTI-SALAH-UPLOAD HP (ADB `scripts/hp.mjs`):**
  1. Pisahkan folder di HP: push `.mp4` ke `sdcard/Movies/remotion-kit/` dan cover `.jpg` ke `sdcard/Pictures/remotion-kit-cover/` (jangan kirim leading `/` di Git Bash). Jalankan `node scripts/hp.mjs rotlock` di awal sesi dan `rotfree` di akhir.
  2. **DILARANG memilih video dari album `Recents`** di Instagram/TikTok/FB (mencampur `.jpg` cover & `.mp4`, dan IG selalu mereset picker balik ke `Recents`). Setiap upload baru **WAJIB** ubah dropdown ke **`Videos`** (atau folder video khusus) dan pastikan thumbnail punya **badge durasi (`0:xx` / `1:xx`)** di kanan bawah.
  3. Di layar editor Instagram, **JANGAN klik `Next`** hanya karena judul visualnya cocok (cover mirip frame 0!). Pastikan: (a) subtitle video berjalan, (b) **TIDAK** muncul banner `Explore audio / Tap to browse` (tanda foto diam tanpa suara), dan (c) cek durasi timeline sesuai durasi asli `.mp4` (bukan 5 detik).
  4. Cek akun aktif (di IG jangan sampai terunggah ke akun pribadi), matikan cross-post yang tidak diinginkan, di YouTube Shorts wajib buka ikon pensil thumbnail untuk memilih frame, dan jangan pernah swipe di atas keyboard HP (menghindari *gesture typing*).

### Langkah G — Loop Evaluasi Performa (48–72 Jam)
- Salin template di `templates/performa/` (`kartu.csv`, `metrik.csv`, `retensi.csv`) ke `out/performa/` untuk data akunmu sendiri.
- Catat hipotesis DNA #6 sebelum tayang, lalu baca data Studio/Insights 48–72 jam sesudah tayang: patokan tahan 3 detik TikTok `>= 60%` lolos, `< 45%` evaluasi; bandingkan 3 teratas vs 3 terbawah setiap minggu sesuai urutan **Topik -> Hook -> Format**.

---

## 3. Aturan Keamanan Ketat
- `.env` berisi `ELEVENLABS_API_KEY`: **jangan pernah membaca isinya ke output chat, mencetaknya, atau meng-commit ke Git**.
- Screenshot HP lewat `scripts/hp.mjs` otomatis disimpan di `%TEMP%/remotion-kit-hp` agar notifikasi pribadi tidak pernah masuk ke folder proyek.
- Jangan pernah mengirim email pribadi user ke `User-Agent` atau request API eksternal mana pun.
