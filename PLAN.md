# Pelan Implementasi — Portal Borang Pemberhentian Majikan PERKESO Keningau

## Matlamat

Membina `Pemberhentian_Sebagai_Majikan_-_Borang_1A.pdf` sebagai web form React/TypeScript yang semantic, interaktif, accessible, mempunyai logo PERKESO, visual sedekat mungkin dengan PDF asal, serta lulus build/test dan QA browser.

Fail/arahan yang dijangka disentuh: `package.json`, `index.html`, `src/**`, `public/**`, `scripts/**` sementara untuk ekstraksi asset, `PLAN.md`; arahan utama `npm install`, `npm run build`, `npm test -- --run`, `npm run dev`.

## Langkah

1. **Scaffold projek Vite React TypeScript dan pasang dependency.**  
   Check: `npm run build` berjaya untuk app asas.

2. **Ekstrak logo PERKESO dan render reference PDF high-resolution.**  
   Check: `public/perkeso-logo.png` wujud, bukan kosong, dan mempunyai dimensi munasabah; reference PNG boleh dibaca semasa QA.

3. **Bina layout kertas Letter, komponen asas dan visual penuh Borang 1A.**  
   Check: `npm run build` berjaya; pemerhatian browser mengesahkan logo, bar biru, struktur A/B, grid input dan footer kelihatan.

4. **Wire React Hook Form, Zod validation, segmented input dan conditional logic.**  
   Check: `npm test -- --run` lulus untuk schema/validation dan `npm run build` berjaya.

5. **Tambah print/mobile styling dan polish accessibility.**  
   Check: `npm run build` berjaya; pemerhatian browser mengesahkan scaling mobile, fokus keyboard, aria/error summary dan print layout.

6. **QA browser dan bandingkan visual dengan PDF asal.**  
   Check: screenshot web form dibandingkan dengan reference PDF; isu besar layout/logo/grid direkod dan dibaiki.

7. **Verification akhir dan kemas kini pelan.**  
   Check: `npm run build && npm test -- --run` lulus; semua langkah dalam fail ini ditandakan dengan bukti.

## Kritikan pelan — pass 1

- **Langkah yang mungkin hilang:** tiada langkah eksplisit untuk mengukur grid/kedudukan PDF sebelum menulis CSS; ini boleh menyebabkan visual “agak sama” tetapi tidak 100%.
- **Andaian belum disahkan:** versi dependency npm dan API `input-otp` belum disahkan dalam projek ini; tiada jaminan semua versi stabil dengan React semasa.
- **Laluan lebih mudah:** tidak perlu membuat sistem export PDF pada fasa ini; cukup print CSS dan semantic form. Ini sudah pun dikecualikan, tetapi perlu dinyatakan dengan jelas supaya scope tidak membesar.

## Semakan semula selepas kritikan

- Node `v26.13.1`, npm `12.2.3`, pnpm `12.16.1` tersedia; workspace bukan git repo.
- PDF sumber sudah disahkan sebagai static, tiada AcroForm; pengukuran perlu menggunakan render PDF/imej.
- Scope fasa pertama hanya Borang 1A; SIP 1 ditangguhkan sehingga komponen stabil.

## Langkah disemak semula

1. Scaffold projek dan pastikan build asas lulus.
2. Ekstrak logo + render reference; pada masa yang sama catat ukuran kasar grid daripada imej reference sebelum CSS ditulis.
3. Bina komponen/layout visual Borang 1A.
4. Wire form state/validation dan tambah ujian schema.
5. Polish print/mobile/accessibility.
6. QA visual dengan browser dan baiki isu.
7. Verification akhir.

## Status

- [x] Langkah 1 — selesai. Bukti: `npm run build` berjaya (`vite v8.4.1`, 16 modules transformed, `✓ built`).
- [x] Langkah 2 — selesai. Bukti: `public/perkeso-logo.png` 215×269 px (crop bersih logo sahaja), `docs/reference/borang-1a-reference.png` 1275×1650 px, dan `public/borang-1a-background.svg` vektor hasil ekstrakan PDF wujud. Ukuran grid dicatat semasa analisis: kod majikan 20 sel, no pendaftaran 20 sel, nama 25 sel × 2 baris, alamat 39 sel × 3 baris + baris poskod/negeri, tarikh DD/MM/YYYY 2+2+4 sel.
- [x] Langkah 3 — selesai. Bukti: layout Letter 816×1056 CSS px dibina dalam `src/App.tsx`/`src/styles.css`; artwork vektor asal digunakan sebagai latar tepat manakala input interaktif diletakkan mengikut koordinat grid PDF.
- [x] Langkah 4 — selesai. Bukti: React Hook Form + Zod wired untuk semua field; input segmented menggunakan `input-otp`; pilihan A4 mengaktif/menyahaktif tarikh berkaitan; `npm test -- --run` lulus 11/11.
- [x] Langkah 5 — selesai. Bukti: scaling mobile disahkan pada viewport 390 px tanpa horizontal overflow (`scale ≈ 0.4485`); error summary/focus link dan aria-label input disahkan dalam browser; print menggunakan saiz Letter.
- [x] Langkah 6 — selesai. Bukti: output print `/tmp/borang-empty-final.pdf` disahkan 1 halaman Letter 612×792 pt; visual borang kosong menggunakan vektor asal dan input yang diisi sejajar dalam kotak semasa QA browser.
- [x] Langkah 7 — selesai. Bukti akhir: `npx tsc --noEmit -p tsconfig.json`, `npm test -- --run` (11/11), dan `npm run build` lulus.


## Fasa 2 — Borang SIP 1

### Langkah SIP 1

1. Analisis struktur, teks, grid dan koordinat `Borang_SIP_1-Borang_Pendaftaran_Majikan.pdf`.
2. Ekstrak artwork vektor dan reference high-resolution SIP 1.
3. Reka navigasi Borang 1A/SIP 1 tanpa memecahkan implementasi Borang 1A.
4. Bina schema, default values dan komponen input SIP 1.
5. Implement visual overlay dan interaksi SIP 1.
6. QA browser untuk validation, mobile, print dan perbandingan visual.
7. Verification akhir build/test dan regression Borang 1A.

### Status SIP 1

- [x] Langkah 1 — selesai. Bukti: PDF SIP 1 disahkan 1 halaman Letter 612×792 pt tanpa AcroForm; struktur A1–A9, bahagian pengesahan dan kegunaan PERKESO dipetakan daripada teks/SVG/reference.
- [x] Langkah 2 — selesai. Bukti: `public/borang-sip-1-background.svg` dan `docs/reference/borang-sip-1-reference.png` wujud; artwork vektor asal digunakan sebagai latar form.
- [x] Langkah 3 — selesai. Bukti: `src/App.tsx` kini shell navigasi hash `#borang-1a`/`#sip-1`; `src/Borang1AForm.tsx` dan `src/Sip1Form.tsx` berasingan; navigasi dua hala disahkan dalam browser.
- [x] Langkah 4 — selesai. Bukti: `src/sip1Schema.ts` mengandungi schema Zod/default values, validasi nombor telefon, poskod, entiti perniagaan, kaedah bayaran, alamat A3 conditional dan tarikh DDMMYYYY; ujian baharu dalam `src/sip1Schema.test.ts`.
- [x] Langkah 5 — selesai. Bukti: overlay SIP 1 meliputi grid nombor pendaftaran, nama perusahaan, alamat A2/A3, poskod/negeri, Peti Surat/Beg Berkunci/WDT, telefon, telefon bimbit, faks, e-mel, jenis perusahaan, checkbox entiti/kaedah bayaran, pengesahan dan tarikh.
- [x] Langkah 6 — selesai. Bukti: valid submission browser memaparkan mesej kejayaan; borang kosong memaparkan 13 ralat yang difokuskan melalui error summary; viewport 390 px tiada horizontal overflow; print SIP 1 disahkan 1 halaman Letter 612×792 pt; visual kosong berbanding PDF asal `mean_abs_diff 3.01`, `diff_gt25_pct 3.36`; input yang diisi sejajar dalam grid semasa pemerhatian crop.
- [x] Langkah 7 — selesai. Bukti akhir: `npx tsc --noEmit -p tsconfig.json`, `npm test -- --run` (19/19), dan `npm run build` lulus; regression print Borang 1A kekal 1 halaman Letter 612×792 pt.

### Keputusan scope SIP 1

- Bahagian **KEGUNAAN PERKESO** dikekalkan sebagai artwork statik kerana ruang itu bukan untuk pemohon/majikan mengisi dalam web form ini.
- Checkbox entiti dan kaedah bayaran menggunakan tanda `X` asal-style dan validation schema; tiada data dihantar ke pelayan.


## Fasa 3 — Portal PERKESO Keningau: Borang 1A + SIP 3

### Langkah pelaksanaan

1. Kaji keperluan rasmi pemberhentian sebagai majikan dan maklumat Pejabat PERKESO Keningau.
2. Sediakan landing page korporat khusus PERKESO Keningau.
3. Integrasikan satu state pengisian kepada Borang 1A dan Borang SIP 3.
4. Sediakan pilihan pengecualian SIP 3.
5. Tambah tandatangan digital, pemilih tarikh, huruf besar dan perlakuan medan tidak mandatory.
6. Sediakan simpanan draf PC, muat turun/muat naik JSON dan cetak/PDF A4 sekali gus.
7. Jalankan QA input, visual, mobile, print, browser console, TypeScript, unit test dan build.
8. Commit, push dan deploy ke GitHub.

### Status Fasa 3

- [x] Langkah 1 — selesai. Bukti: keputusan dan sumber direkodkan dalam `docs/perkeso-keningau-research.md`; Borang 1A untuk Akta 4 dan Borang SIP 3 untuk Akta 800, dikemukakan dalam tempoh 30 hari melalui Portal ASSIST.
- [x] Langkah 2 — selesai. Bukti: `src/LandingPage.tsx` memaparkan identiti PERKESO Keningau, alamat ADIKA Commercial Complex, telefon/faks/e-mel dan aliran kerja ringkas.
- [x] Langkah 3 — selesai. Bukti: `src/CessationWorkspace.tsx` menghubungkan `Borang1AForm` dengan `Sip3MirrorForm` melalui satu state; QA browser mengesahkan syarikat, alamat, tarikh, pengesahan dan tandatangan muncul serentak pada kedua-dua borang.
- [x] Langkah 4 — selesai. Bukti: pilihan “Sertakan SIP 3” tersedia pada landing page dan toolbar; apabila dimatikan, mirror SIP 3 tidak dipaparkan dan cetakan akhir disahkan 1 halaman A4.
- [x] Langkah 5 — selesai. Bukti: pemilih tarikh kalendar digunakan untuk tarikh mula/tamat/pengesahan; semua input teks dinormalisasi kepada huruf besar; schema menerima borang kosong; Nombor Kod Majikan menyokong format alfanumerik seperti `F9402000001A`; tandatangan canvas dipangkas dan dipaparkan pada kedua-dua borang.
- [x] Langkah 6 — selesai. Bukti: draf localStorage kekal selepas reload; muat turun JSON berjaya; muat naik JSON memulihkan data dan menukar huruf kecil kepada huruf besar; output cetak gabungan disahkan 2 halaman A4 (594.96×841.92 pt) manakala pengecualian SIP 3 disahkan 1 halaman A4.
- [x] Langkah 7 — selesai. Bukti akhir sebelum push: `npx tsc --noEmit -p tsconfig.json` lulus, `npm test -- --run` lulus 16/16, `npm run build` lulus, viewport 390 px tiada horizontal overflow, dan tiada ralat browser console semasa QA.
- [x] Langkah 8 — selesai. Bukti: commit pertama `e6c718d` berjaya dihantar ke `https://github.com/kamkikorich/dorman`; GitHub Pages diaktifkan melalui workflow dan deployment pertama berjaya pada `https://kamkikorich.github.io/dorman/` dengan aset utama HTTP 200 serta landing page React berjaya dirender.

### Nota ketepatan grid yang ditemui semasa QA

- Grid Nombor Kod Majikan Borang 1A mempunyai 20 sel, manakala grid yang sama pada Borang SIP 3 mempunyai 12 sel lebih lebar. Oleh itu mirror SIP 3 menggunakan ukuran sel khusus SIP 3 dan maksimum 12 aksara supaya huruf/nombor berada tepat dalam kotak sebenar.
- Artwork raster logo yang terbenam dalam SVG hasil ekstrakan PDF telah digantikan dengan `public/perkeso-logo.png` bersih supaya logo kekal betul pada skrin kecil dan cetakan.
- Print CSS menggunakan `@page { size: A4; margin: 0; }`, `.paper-viewport` 210mm×297mm dan skala borang 0.972 supaya dua halaman tidak terklip atau menghasilkan halaman kosong.
