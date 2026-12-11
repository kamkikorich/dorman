# Riset 10 Repo GitHub — Teknik Mengisi Borang Dalam Kotak Dengan Tepat

Tarikh riset: 11 Disember 2025  
Fokus: input aksara berkotak, penyelarasan grid PDF, borang berkoordinat, tandatangan digital, dan output cetak tepat.

| # | Repo | Bintang* | Lesen | Teknik penting yang relevan |
|---|---|---:|---|---|
| 1 | `guilhermerodz/input-otp` | 3.2k | MIT | Satu input sebenar + banyak slot visual. Paling sesuai untuk aksara yang mesti masuk tepat dalam kotak kerana focus/paste/keyboard kekal semula jadi. |
| 2 | `devfolioco/react-otp-input` | 698 | MIT | Pendekatan banyak kotak input dengan auto-advance. Berguna sebagai perbandingan, tetapi lebih sukar diselaraskan dengan grid tidak seragam. |
| 3 | `chakra-ui/zag` | 5.3k | MIT | State machine untuk PIN input; rujukan tingkah laku keyboard, paste, focus dan accessibility yang kukuh. |
| 4 | `react-hook-form/react-hook-form` | 44.9k | MIT | Controlled form state untuk menyelaraskan satu data kepada dua output borang tanpa menaip dua kali. |
| 5 | `colinhacks/zod` | 44.7k | MIT | Schema TypeScript untuk format data. Dalam projek ini validasi dibuat tidak mandatory, tetapi format masih boleh dikawal apabila data diisi. |
| 6 | `pdfme/pdfme` | 5.1k | MIT | Template PDF berasaskan koordinat dan `basePdf`; teknik terbaik jika output perlu dijana sebagai PDF sebenar tanpa bergantung pada print browser. |
| 7 | `Hopding/pdf-lib` | 8.7k | MIT | Menulis teks/imej pada koordinat PDF. Relevan untuk fasa lanjut: menghasilkan PDF muat turun yang mengisi artwork asal secara tepat. |
| 8 | `mozilla/pdf.js` | 54.2k | Apache-2.0 | Render/measure PDF asal; penting untuk memeriksa koordinat kotak, grid dan skala dokumen rasmi. |
| 9 | `szimek/signature_pad` | 12.1k | MIT | Canvas tandatangan digital dengan stroke smoothing, export PNG/dataURL, mouse dan touch support. |
| 10 | `agilgur5/react-signature-canvas` | 654 | Apache/NOASSERTION | Wrapper React ringkas di atas `signature_pad`; rujukan integrasi React untuk tandatangan digital. |

\* Angka bintang adalah anggaran semasa riset melalui GitHub API.

## Keputusan teknikal untuk projek ini

1. **Gunakan satu input sebenar untuk setiap grid aksara.**  
   Teknik `input-otp` mengelakkan masalah focus meloncat antara banyak input kecil dan memastikan paste/input keyboard konsisten.

2. **Jangan pecahkan grid kepada input berasingan.**  
   Grid PERKESO mempunyai lebar sel tidak seragam. Satu input dengan slot visual boleh diberi `cellWidths` dan `rowHeights` yang tepat.

3. **Simpan koordinat dalam unit CSS px berdasarkan kertas 816×1056.**  
   PDF asal ialah 612×792 pt. Faktor skala 4/3 menghasilkan kertas web 816×1056 px.

4. **Gunakan artwork vektor asal sebagai latar.**  
   Garis/grid rasmi tidak perlu dilukis semula; input hanya overlay teks pada koordinat yang diukur.

5. **Kotak input visual mestilah transparent/borderless.**  
   Jika slot input turut melukis border, garis akan menjadi dua lapis dan teks kelihatan tidak tepat.

6. **Gunakan `text-transform: uppercase` dan transform state kepada huruf besar.**  
   Visual dan data yang disimpan/cetak kekal konsisten mengikut kehendak pengguna.

7. **Gunakan pemilih tarikh, bukan taip manual.**  
   Tarikh disimpan dalam format ISO `YYYY-MM-DD` dan dipaparkan dalam format borang `DD/MM/YYYY` atau digit kotak.

8. **Tandatangan digital dilukis pada canvas besar kemudian diskala ke ruang tandatangan.**  
   Ini memberi kawalan yang lebih baik berbanding melukis terus dalam ruang kecil borang.

9. **Mirror/print copy harus menggunakan sumber data yang sama.**  
   Borang 1A dan SIP 3 membaca satu state supaya pengguna tidak perlu mengisi maklumat dua kali.

10. **Print browser dikekalkan untuk fasa ini kerana fidelity vektor.**  
    `pdf-lib`/`pdfme` boleh menjadi fasa lanjut untuk butang muat turun PDF sebenar tanpa dialog cetak.

## Repo yang dipilih untuk implementasi semasa

- `input-otp` — sudah digunakan dan terbukti sesuai.
- `react-hook-form` — mengurus state borang interaktif Borang 1A.
- Teknik `signature_pad` — dilaksana secara ringkas menggunakan canvas native tanpa dependency tambahan.
- `pdf.js`/Poppler — untuk pengukuran dan QA visual.
