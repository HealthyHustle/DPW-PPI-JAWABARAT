# DPW-PPI-JAWABARAT

Pemuda Parlemen Indonesia — Dewan Pengurus Wilayah Jawa Barat

Website resmi **Pemuda Parlemen Indonesia — Dewan Pengurus Wilayah Jawa Barat**, dibangun dengan **React, TypeScript, Vite, Tailwind CSS, Framer Motion, dan Lucide React**.

## Cara Mengedit Teks & Konten Website (Tanpa Edit Kode)

Seluruh teks pada website (profil organisasi, kontak, email, media sosial, link video, daftar struktur Dewan Pembina & DPP, jabatan/asal kota anggota DPW Jawa Barat, dokumentasi kegiatan, berita, program roadmap, delegasi, dan mitra) dapat langsung Anda edit melalui satu file teks JSON yang rapi:

- **`public/konten-website.json`** (saat development) atau **`dist/konten-website.json`** (pada hasil build produksi).

Cukup buka file tersebut, ubah teks di dalamnya, lalu simpan dan refresh halaman browser.

## Aktivasi Live Update Google Spreadsheet (Google Apps Script)

Agar setiap pengajuan form **Bersinergi Bersama Kami** otomatis menulis baris baru 24/7 ke tab `Pengajuan_Sinergi` dan mengirim email ke `dpwppijawabarat@gmail.com`:

1. Buka [Google Spreadsheet DATA PENGAJUAN](https://docs.google.com/spreadsheets/d/1fuvf5vhbRNtPb-pJP1GpHL9eKtyby9nXnr75JqRnZE0/edit?usp=sharing) -> menu **Extensions -> Apps Script**.
2. Salin seluruh isi `scripts/google-apps-script.gs`, klik **Save**.
3. Klik **Deploy -> New deployment -> Web app** (*Execute as: Me*, *Who has access: Anyone*), lalu izinkan akses Gmail & Sheets.
4. Tempel Web App URL (`https://script.google.com/macros/s/.../exec`) ke `organization.synergy.webhookUrl` di `public/konten-website.json`.

## Struktur Proyek

```text
├── public/
│   ├── konten-website.json       # File teks terpusat untuk mengedit seluruh konten website
│   └── assets/                   # Aset gambar, video, dan dokumen web-ready
├── scripts/
│   ├── prepare-assets.py         # Skrip optimasi gambar & konversi aset
│   └── google-apps-script.gs     # Webhook Apps Script untuk live Google Sheet & email
├── src/
│   ├── context/ContentContext.tsx # Memuat konten dari public/konten-website.json
│   ├── data/                     # Data default TypeScript
│   └── components/               # Komponen UI modular
└── package.json
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```
