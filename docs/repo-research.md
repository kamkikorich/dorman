# Riset Repo — Borang Pemberhentian Majikan / PERKESO Web Form

Tarikh: 2026-12-11

Kata kunci carian yang digunakan:

- `perkeso borang`
- `pdf form filler`
- `fillable pdf form`
- `browser form pdf generator`
- `open source form builder react`
- `json schema form react`
- `malaysia government design system`
- `input otp react segmented code input`

## Konteks PDF dalam repo ini

Dua PDF sedia ada telah diperiksa:

- `Pemberhentian_Sebagai_Majikan_-_Borang_1A.pdf` — 1 muka surat, saiz Letter 612×792 pt, **tiada AcroForm/fillable fields** (`Form: none`).
- `Borang_SIP_1-Borang_Pendaftaran_Majikan.pdf` — 1 muka surat, saiz Letter 612×792 pt, **tiada AcroForm/fillable fields** (`Form: none`).

Implikasi penting:

1. Web form tidak boleh hanya “mengisi field PDF” kerana field PDF memang tidak wujud.
2. Kebanyakan ruang input ialah **kotak segmented per aksara**, bukan input biasa.
3. Logo PERKESO perlu diekstrak/dibina semula dengan teliti. Pemeriksaan `pdfimages` menunjukkan imej dalam Borang 1A terdiri daripada banyak jalur inline kecil; pendekatan paling selamat ialah crop high-resolution daripada render PDF atau ekstrak/jejak semula sebagai SVG berasingan.
4. Carian `perkeso borang` menemukan repo sedia ada `kamkikorich/Borang-Perkeso`, tetapi ia ialah direktori muat turun borang statik, bukan renderer web form interaktif; ia dijadikan konteks sahaja dan tidak dikira dalam 10 repo rujukan.

## 10 repo terbaik yang dikaji

| # | Repo | ★ | Push | Lesen | Struktur yang diperiksa | Idea diambil | Ditolak / sebab |
| ---: | --- | ---: | --- | --- | --- | --- | --- |
| 1 | [VladSez/easy-invoice-pdf](https://github.com/VladSez/easy-invoice-pdf) | 1139 | 2026-12-11 | AGPL-3.0 | Next.js `src/app`, `app/schema`, `invoice-form/sections`, `invoice-templates`, Playwright E2E + snapshot PDF | Rujukan hujung-ke-hujung paling dekat: pengguna isi form dalam browser, data disahkan dengan Zod/React Hook Form, preview PDF dijana semula secara debounce, localStorage, signature pad, dan visual regression PDF | Jangan salin kod kerana AGPL; stack penuhnya terlalu kompleks untuk projek ini (Sentry, PostHog, Trigger, Upstash, dsb.) |
| 2 | [GSA/pdf-filler](https://github.com/GSA/pdf-filler) | 205 | 2026-08-17 | Tiada fail lesen; README menyebut MIT/US Gov work | Ruby Sinatra `app.rb`, `lib/pdf_filler.rb`, Liquid views, integrasi `pdftk` + Prawn | Idea paling tepat untuk PDF kerajaan lama: borang web moden mengumpul data, kemudian koordinat `x,y,page` digunakan untuk mengisi PDF yang tidak fillable; pemisahan jelas antara field discovery, form HTML, dan output PDF | Jangan guna stack lama/pdftk/server-side untuk fasa pertama; endpoint mengambil URL arbitrari membuka risiko SSRF; tiada fail LICENSE formal, jadi ambil konsep sahaja |
| 3 | [govtechmy/myds](https://github.com/govtechmy/myds) | 268 | 2026-10-29 | Tiada lesen dikesan | pnpm/turbo monorepo; `packages/react` Radix/CVA/Tailwind; `packages/style`; komponen input, checkbox, radio, select, date field, input-otp | Paling relevan dari sudut domain Malaysia: design system rasmi kerajaan, token warna/typography, komponen React beraccessibility, struktur komponen Radix + Tailwind | Jangan salin/dependency terus sebelum status lesen jelas; jangan gaya semula sehingga bercanggah dengan layout asal PDF kerana sasaran projek ialah fidelity 100% kepada borang |
| 4 | [alphagov/govuk-frontend](https://github.com/alphagov/govuk-frontend) | 1488 | 2026-12-10 | MIT | `packages/govuk-frontend/src/govuk/components`; setiap komponen ada SCSS, Nunjucks template, YAML parameter, accessibility tests | Standard terbaik untuk borang kerajaan: label/hint/error berkait dengan `aria-describedby`, `fieldset/legend`, error summary yang menerima fokus, input date yang jelas, accessibility diuji komponen demi komponen | Tidak mengikut stack Nunjucks/SCSS atau visual UK; ambil prinsip aksesibilitas dan struktur error sahaja |
| 5 | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 130472 | 2026-12-10 | MIT | `apps/v4/registry/*`, `ui/form.tsx`, `ui/input-otp.tsx`, template Vite/Next | Corak komponen composable yang selamat disesuaikan: `FormField/FormItem/FormLabel/FormControl/FormMessage` bersambung dengan React Hook Form, `aria-invalid`, `aria-describedby`; wrapper `input-otp` sedia ada | Jangan import seluruh design system atau tema default; projek memerlukan layout khas borang kerajaan, bukan dashboard moden |
| 6 | [guilhermerodz/input-otp](https://github.com/guilhermerodz/input-otp) | 3279 | 2026-09-10 | MIT | `packages/input-otp`, playground Playwright tests, docs edge cases | Model yang tepat untuk kotak segmented PERKESO: **satu input sebenar yang invisible** + slot visual; paste, autofill, screen reader, keyboard selection, undo dan satu `name` dalam `FormData` kekal betul | Tolak pendekatan banyak input kecil satu aksara satu input kerana rapuh dari segi paste, screen reader, focus dan keyboard |
| 7 | [react-hook-form/react-hook-form](https://github.com/react-hook-form/react-hook-form) | 44940 | 2026-12-10 | MIT | `src/logic`, `useForm`, `Controller`, `useWatch`, examples + test coverage sangat luas | State form ringan dan matang: `register` untuk input biasa, `Controller` untuk segmented input/select/checkbox kompleks, validation mode terkawal, conditional fields | Jangan over-engineer dengan field array/dynamic builder; borang ini fixed dan satu muka surat |
| 8 | [colinhacks/zod](https://github.com/colinhacks/zod) | 44682 | 2026-12-02 | MIT | `packages/zod`, v3/v4 source, tests, schema/type inference | Satu schema sebagai sumber kebenaran: nama wajib, poskod 5 digit, negeri enum, email format, telefon, tarikh, conditional validation A4, normalisasi uppercase/trim; type TypeScript terus daripada schema | Validation client-side tidak boleh dianggap secure jika backend ditambah kemudian; schema mesti dikongsi/diuji semula di server apabila ada backend |
| 9 | [pdfme/pdfme](https://github.com/pdfme/pdfme) | 5185 | 2026-12-05 | MIT | Monorepo `packages/common/generator/schemas/ui/cli`; JSON template; `basePdf`; playground mengandungi contoh borang rasmi Jepun dengan `source.pdf` + `template.json` | Pilihan terbaik untuk fasa export PDF: template JSON berasaskan koordinat mm, `basePdf` boleh menggunakan PDF asal sebagai latar, field text/check/circle overlay, CLI validate/render image, image snapshot regression | Designer WYSIWYG penuh tidak diperlukan; jangan jadikan overlay PDF sebagai satu-satunya web UI kerana ia tidak accessible — ia hanya untuk export/print output |
| 10 | [mozilla/pdf.js](https://github.com/mozilla/pdf.js) | 54273 | 2026-12-11 | Apache-2.0 | `src/core`, `src/display`, examples canvas HiDPI, test infrastructure | Rujukan teknikal untuk render PDF asal ke canvas dengan HiDPI, membaca kedudukan/teks, menyediakan reference viewer semasa pembangunan dan perbandingan visual | Bukan library form/editor; jangan bundle viewer penuh dalam produk akhir jika hanya diperlukan semasa development |

## Alternatif yang dinilai tetapi tidak dimasukkan dalam 10 utama

- [diegomura/react-pdf](https://github.com/diegomura/react-pdf) (MIT, 16.8k★) — bagus untuk generate PDF daripada React component dan memang digunakan oleh `easy-invoice-pdf`; tidak dimasukkan kerana untuk borang asal yang sudah wujud, pendekatan `pdfme`/`basePdf` lebih dekat dengan keperluan fidelity.
- [Hopding/pdf-lib](https://github.com/Hopding/pdf-lib) (MIT, 8.7k★) — API low-level lengkap untuk fill/create form, tetapi push terakhir 2024-07-17; `pdfme` kini menyelenggara fork dalaman dan menyediakan abstraction template yang lebih sesuai.
- [formio/formio.js](https://github.com/formio/formio.js) (MIT) — JSON form builder/renderer sangat lengkap, tetapi terlalu berat untuk dua borang fixed satu halaman.
- [heyform/heyform](https://github.com/heyform/heyform) (AGPL) — rujukan baik untuk full-stack form builder, signature field, logic, analytics; tidak sesuai sebagai asas projek kecil ini dan AGPL menyukarkan reuse.

## Keputusan yang mempengaruhi projek

1. **Pendekatan utama: semantic HTML form, bukan screenshot/PDF overlay semata-mata.**  
   PDF asal tidak mempunyai field, jadi setiap label/input mesti dibina semula sebagai HTML sebenar. Ini memberi accessibility, keyboard navigation, validation, responsive behavior dan print CSS yang lebih baik. PDF asal digunakan sebagai reference visual semasa development.

2. **Stack cadangan: Vite + React + TypeScript untuk fasa pertama.**  
   Tiada backend diperlukan untuk versi awal. Ini memadai untuk borang satu halaman, boleh di-deploy sebagai static site, dan menyokong componentization untuk dua borang yang mempunyai layout hampir sama.

3. **UI/accessibility: gabungkan prinsip MYDS + GOV.UK + shadcn/ui.**  
   - Rupa visual mesti mengikut PDF PERKESO: bar biru, grid, jarak, saiz Letter, logo.  
   - Struktur accessible mesti mengikut GOV.UK/shadcn: `label`, `fieldset/legend`, hint, error per-field, error summary, `aria-describedby`, `aria-invalid`.  
   - MYDS dijadikan rujukan bahasa/domain Malaysia dan komponen kerajaan, tetapi kodnya tidak disalin selagi lesen tidak jelas.

4. **Segmented input mesti menggunakan model satu input sebenar.**  
   Kotak-kotak kecil pada borang hendaklah dilukis sebagai slot visual di atas satu input sebenar, mengikut pendekatan `input-otp`. Ini mengelakkan masalah paste, screen reader, keyboard selection dan focus yang berlaku apabila setiap kotak menjadi input berasingan.

5. **Validation: React Hook Form + Zod.**  
   Schema perlu meliputi sekurang-kurangnya: nama perusahaan, alamat, poskod 5 digit, negeri, telefon/faks/email, nombor pendaftaran/pengenalan, pilihan status pemberhentian, tarikh mula/tamat, nama/jawatan/no. KPPN. Conditional logic: alamat perusahaan A3 tidak wajib jika sama seperti A2; hanya satu jenis pemberhentian dipilih.

6. **Logo dan fidelity:**  
   Ekstrak logo PERKESO sebagai asset tersendiri. Keutamaan: (a) SVG bersih jika path/vector boleh diasingkan, atau (b) crop PNG high-resolution daripada render PDF. Jangan gantikan dengan logo internet yang tidak sama nisbah/warnanya.

7. **Print/export PDF diasingkan sebagai fasa kedua.**  
   Fasa pertama: halaman web dan print stylesheet sedekat mungkin dengan saiz Letter. Fasa kedua: jika output PDF digital diperlukan, gunakan `pdfme` dengan PDF asal sebagai `basePdf` dan overlay jawapan berdasarkan koordinat mm — konsep yang terbukti dalam `GSA/pdf-filler` dan contoh borang rasmi dalam playground `pdfme`.

8. **Testing wajib merangkumi visual regression.**  
   Selain unit/validation tests, gunakan Playwright screenshot atau image snapshot untuk membandingkan web form dengan render PDF asal. Ini meniru amalan `easy-invoice-pdf` dan `pdfme`, dan penting kerana janji projek ialah “100% termasuk logo”.

9. **Sengaja tidak diikut:**  
   - Tidak menggunakan full form builder seperti Formio/HeyForm kerana scope projek fixed, bukan drag-and-drop builder.  
   - Tidak menggunakan satu input per kotak aksara.  
   - Tidak bergantung pada server/pdftk untuk versi awal.  
   - Tidak menyalin kod AGPL atau repo tanpa lesen; hanya corak/idea diambil.

## Cadangan susunan kerja selepas riset

1. Extract logo dan render reference PDF pada resolusi tinggi.
2. Bina grid/layout Letter dan komponen asas: segmented input, checkbox, section header biru, text line, date boxes.
3. Implement Borang 1A sebagai semantic React form.
4. Tambah validation + error summary Bahasa Melayu.
5. Uji keyboard, screen reader semantics, mobile responsiveness dan print output.
6. Bandingkan visual dengan PDF asal menggunakan screenshot regression.
7. Selepas Borang 1A stabil, reuse komponen untuk Borang SIP 1.
