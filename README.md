# PERKESO Keningau — Portal Borang Pemberhentian Majikan

Aplikasi web untuk membantu majikan menyediakan **Borang 1A** dan **Borang SIP 3** bagi urusan pemberhentian sebagai majikan, khusus untuk rujukan Pejabat PERKESO Keningau.

## Ciri utama

- Landing page korporat dengan maklumat Pejabat PERKESO Keningau.
- Pengisian sekali sahaja: data Borang 1A dimasukkan serentak ke Borang SIP 3.
- Pilihan untuk mengecualikan Borang SIP 3 apabila tidak diperlukan.
- Input berkotak tepat mengikut grid borang asal.
- Nombor Kod Majikan menyokong huruf dan nombor, contohnya `F9402000001A`.
- Semua input teks ditukarkan kepada huruf besar.
- Pemilih tarikh kalendar; pengguna tidak perlu menaip tarikh secara manual.
- Tandatangan digital menggunakan tetikus atau skrin sentuh, dan dipaparkan pada kedua-dua borang.
- Semua medan tidak diwajibkan secara teknikal; borang kosong atau separa lengkap masih boleh dicetak.
- Simpan draf dalam storan pelayar PC pengguna.
- Muat turun data sebagai fail JSON dan muat naik semula fail tersebut.
- Cetak/PDF A4 dalam satu kerja cetak:
  - SIP 3 disertakan: 2 halaman A4.
  - SIP 3 dikecualikan: 1 halaman A4.

## Privasi dan storan

Aplikasi ini berjalan sepenuhnya di pelayar. Tiada data borang dihantar ke pelayan aplikasi. Draf disimpan dalam `localStorage` pada komputer pengguna, manakala fail JSON yang dimuat turun berada sepenuhnya di bawah kawalan pengguna.

## Menjalankan projek

```bash
npm install
npm run dev
```

Kemudian buka alamat yang dipaparkan oleh Vite, biasanya `http://localhost:5173/`.

## Build dan ujian

```bash
npm test -- --run
npm run build
```

## Cara mencetak atau menyimpan PDF A4

1. Tekan **Mula Isi Borang**.
2. Pilih sama ada **Sertakan SIP 3** diperlukan.
3. Isi borang; semua medan adalah pilihan.
4. Tekan **Cetak / PDF A4**.
5. Dalam dialog cetak pilih printer atau **Save as PDF**.
6. Pastikan saiz kertas ialah **A4** dan margin lalai/ikut CSS halaman.

Layout cetakan telah ditetapkan dengan `@page { size: A4; margin: 0; }` dan setiap borang berada pada halaman A4 berasingan dalam satu output.

## Rujukan projek

- `docs/perkeso-keningau-research.md` — ringkasan keperluan rasmi dan maklumat cawangan.
- `docs/precision-input-research.md` — riset 10 repo GitHub untuk teknik input kotak tepat, borang berkoordinat, PDF dan tandatangan.
- `docs/repo-research.md` — riset awal repo untuk pembinaan web form daripada PDF statik.

## Nota scope

Borang SIP 1 ialah borang pendaftaran majikan, bukan pasangan borang pemberhentian. Implementasi aktif aplikasi ini menggunakan **Borang 1A + Borang SIP 3** mengikut keperluan pemberhentian sebagai majikan. Fail SIP 1 yang masih wujud dalam repo ialah artifak prototaip awal dan tidak digunakan oleh aliran aplikasi semasa.
