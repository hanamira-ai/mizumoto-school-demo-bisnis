# SMA Nusa Cendekia — Website Demo (Paket Bisnis)

Website demo sekolah menengah atas swasta fiktif **SMA Nusa Cendekia** (Pekalongan, Jawa Tengah), dirancang dan dibangun oleh **Mizumoto Creative Studio** untuk memperlihatkan cakupan tampilan, struktur multi-halaman, fitur, dan alur konversi WhatsApp bagi **Paket Bisnis**.

> **Catatan:** SMA Nusa Cendekia adalah sekolah fiktif untuk contoh tampilan. Seluruh alamat, angka, dan teks bersifat simulasi. Gambar pada halaman Galeri adalah ilustrasi buatan AI untuk keperluan demo. Tombol WhatsApp pada demo ini tersambung ke WhatsApp Mizumoto Creative Studio.

## Daftar Halaman

| Halaman | Route | Ringkasan |
| --- | --- | --- |
| Beranda | `/` | Hero, ringkasan tentang sekolah & statistik, cuplikan program, cuplikan 3 foto galeri, dan ajakan hubungi WhatsApp |
| Profil | `/profil` | Sejarah singkat, visi, misi, dan empat nilai utama sekolah |
| Program | `/program` | Tiga program pendidikan lengkap dengan daftar kegiatan utama |
| Fasilitas | `/fasilitas` | Enam fasilitas sekolah beserta deskripsi detail |
| Galeri | `/galeri` | Grid responsif 9 foto sekolah (2 kolom mobile, 3 kolom desktop) dengan penampil foto bawaan |
| Pendaftaran | `/pendaftaran` | Alur pendaftaran 4 langkah dan daftar berkas yang disiapkan |
| Kontak | `/kontak` | Alamat, jam layanan, tombol & formulir WhatsApp tervalidasi, serta peta lokasi Google Maps |
| 404 | `*` | Halaman pemberitahuan alamat tidak ditemukan dengan tautan kembali ke Beranda |

## Fitur Utama

- **Navigasi multi-halaman (`react-router-dom`):** Tujuh halaman utama plus halaman 404 dengan penanda menu aktif, menu mobile yang otomatis menutup setelah memilih tautan, *scroll* ke atas pada setiap perpindahan rute, dan pemindahan fokus ke judul halaman (`h1`) untuk pengguna keyboard.
- **Galeri foto ringan & lightbox bawaan:** Sembilan foto WebP tersedia dalam dua ukuran (`600×450` untuk grid dan `1200×900` untuk tampilan besar). Grid dan cuplikan Beranda memuat thumbnail secara *lazy*, sedangkan gambar ukuran penuh hanya dimuat saat penampil foto dibuka. Mendukung tombol sebelumnya/berikutnya, `Esc`, panah kiri/kanan, penguncian fokus di dalam dialog, penguncian *scroll* latar, dan placeholder otomatis bila file belum tersedia.
- **Google Maps embed tanpa API key:** Halaman Kontak menampilkan peta lokasi Pekalongan, Jawa Tengah melalui `<iframe>` yang dimuat secara *lazy*, lengkap dengan tombol **Buka di Google Maps** dan placeholder **"Peta belum dipasang"** bila URL dikosongkan.
- **Alur konversi WhatsApp:** Semua tombol WhatsApp mengarah ke `https://wa.me/...` dengan pesan otomatis terenkode URL. Formulir kontak memvalidasi nama, nomor WhatsApp, dan pesan dalam bahasa Indonesia, lalu membuka WhatsApp di tab baru — lengkap dengan fallback nomor dan tombol **Salin nomor** apabila tab diblokir browser.
- **SEO dasar tanpa pustaka tambahan:** Hook `usePageMeta` mengatur `title`, `meta description`, `canonical`, dan tag Open Graph per halaman, JSON-LD `EducationalOrganization` di Beranda (tanpa nomor telepon/email), `meta robots` (`noindex, nofollow` selama `ALLOW_INDEXING = false`), serta `public/sitemap.xml` dan `public/robots.txt`.
- **Sistem tema multi-paket:** Tiga tema warna (Starter, Bisnis, Profesional) berbasis CSS custom properties melalui atribut `data-theme`, tanpa nilai hex langsung di komponen.
- **Responsif & aksesibel:** Rapi di mobile hingga desktop tanpa *horizontal scroll*, ikon SVG inline tanpa pustaka ikon tambahan, indikator *focus-visible*, dan dukungan `prefers-reduced-motion`.

## Ruang Lingkup Paket Bisnis

- **Termasuk:** 7 halaman + 404, tombol & formulir WhatsApp, galeri 9 foto + penampil foto, Google Maps embed, dan SEO dasar.
- **Tidak termasuk** (disiapkan untuk Paket Profesional): blog/berita, Guru dan Staf, Prestasi, Ekstrakurikuler, FAQ, serta Sambutan Kepala Sekolah.

## Teknologi

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router DOM v7 (`BrowserRouter`)
- Google Fonts: **Plus Jakarta Sans** (700, 800) & **Inter** (400, 500, 600)
- `node:test` (dijalankan melalui `tsx`) untuk pengujian unit helper SEO

## Menjalankan Secara Lokal

Pastikan Node.js sudah terpasang, lalu jalankan:

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan (port 3000)
npm run dev

# 3. Cek tipe TypeScript
npm run lint

# 4. Jalankan unit test helper SEO
npx tsx --test src/utils/seo.test.ts

# 5. Buat build produksi
npm run build

# 6. Pratinjau hasil build produksi
npm run preview
```

Hasil build statis berada di folder `dist/` dan siap di-deploy ke layanan hosting statis. File `public/_redirects` (`/*  /index.html  200`) sudah disiapkan agar akses langsung ke sub-rute (seperti `/kontak` atau `/galeri`) berjalan normal di Netlify.

## How to switch package

Buka `src/config/site.ts` dan ubah dua konstanta berikut:

- `ACTIVE_PACKAGE`: `'starter' | 'bisnis' | 'pro'`
  - `'starter'` — tema hijau & amber, `"Contoh Paket Starter"`, `"Harga Perintis Rp 700.000"`
  - `'bisnis'` — tema biru navy & emas, `"Contoh Paket Bisnis"`, `"Harga Perintis Rp 1.500.000"` *(aktif saat ini)*
  - `'pro'` — tema marun & teal, `"Contoh Paket Profesional"`, `"Harga Perintis Rp 2.500.000"`
- `SHOW_DEMO_RIBBON`: `true` untuk menampilkan pita demo di bagian paling atas, atau `false` untuk menyembunyikannya.

Mengubah `ACTIVE_PACKAGE` akan otomatis memperbarui atribut `data-theme`, seluruh token warna, label serta harga pada pita demo, dan nama paket pada pesan WhatsApp tanpa perlu mengedit file lain.

## Mengubah Konten & Nomor WhatsApp

- **Teks dan daftar:** Seluruh teks antarmuka, metadata SEO, daftar program, fasilitas, berkas pendaftaran, dan item galeri disimpan di `src/data/content.ts`.
- **Nomor WhatsApp:** Ubah `WHATSAPP_NUMBER` (format kode negara tanpa `+`, contoh `'6285640066619'`) dan `DEFAULT_WA_MESSAGE` di `src/config/site.ts`.

## How to replace the hero photo

1. Ganti file `public/images/hero.webp` dengan foto lanskap berasio **16:10** (format WebP disarankan agar ringan).
2. Perbarui `HERO_CONTENT.imageAlt` di `src/data/content.ts` dengan deskripsi bahasa Indonesia yang jelas.
3. Jika mengganti file dengan nama yang sama dan browser masih menampilkan cache lama, perbarui parameter versi pada `HERO_CONTENT.image` (misalnya `/images/hero.webp?v=3`).

Jika `public/images/hero.webp` dihapus atau gagal dimuat, bagian hero otomatis menampilkan ilustrasi SVG abstrak bawaan.

## How to replace gallery images

Saat ini kesembilan slot galeri (`01-gedung.webp` sampai `09-koridor.webp`) sudah terisi ilustrasi buatan AI untuk keperluan demo. Untuk menggantinya dengan foto asli sekolah:

1. Siapkan dua ukuran gambar berformat **WebP** untuk setiap foto:
   - Ukuran penuh: `public/images/gallery/NN-nama.webp` (**1200×900**, target maks. 130 KB)
   - Thumbnail: `public/images/gallery/thumb/NN-nama.webp` (**600×450**, target maks. 40 KB)
2. Ganti file yang sudah ada dengan **nama file yang sama** agar tidak perlu mengubah struktur folder.
3. Perbarui teks `alt` dan `caption` di bagian `GALERI_PAGE.items` pada `src/data/content.ts`.
4. Hapus atau sesuaikan catatan ilustrasi AI (`GALERI_PAGE.aiIllustrationNote`) di `src/data/content.ts` bila sudah memakai foto asli.

Jika suatu file gambar belum tersedia atau gagal dimuat, kartu galeri otomatis menampilkan placeholder netral dengan keterangan **"Foto belum tersedia"**.

## How to fill MAPS_EMBED_URL

Saat ini `MAPS_EMBED_URL` di `src/config/site.ts` sudah diisi tautan embed Google Maps yang mengarah ke wilayah **Pekalongan, Jawa Tengah** (tanpa API key). Untuk menggantinya ke titik lokasi sekolah asli:

1. Buka Google Maps di browser dan cari lokasi sekolah yang diinginkan.
2. Pilih tombol **Share** (Bagikan), lalu buka tab **Embed a map** (Sematkan peta).
3. Salin **hanya alamat `src`** dari kode `<iframe>` yang ditampilkan (contoh: `https://www.google.com/maps/embed?pb=...`).
4. Tempel alamat tersebut ke konstanta `MAPS_EMBED_URL` di `src/config/site.ts`, lalu sesuaikan juga `CONTACT_CONTENT.map.openMapsUrl` di `src/data/content.ts`.

Jika `MAPS_EMBED_URL` dikosongkan (`''`), halaman Kontak otomatis menampilkan kartu placeholder **"Peta belum dipasang"**.

## SEO checklist for a real client

Sebelum website diluncurkan untuk sekolah sungguhan, selesaikan daftar berikut:

1. Ubah `ALLOW_INDEXING` menjadi `true` di `src/config/site.ts` (agar tag `noindex, nofollow` tidak ditambahkan).
2. Ubah `SITE_URL` di `src/config/site.ts` ke domain asli sekolah (tanpa garis miring di akhir).
3. Perbarui `public/sitemap.xml` dan `public/robots.txt`: ganti semua alamat placeholder `https://REPLACE-ME.netlify.app` dengan domain asli sekolah.
4. Perbarui `MAPS_EMBED_URL` di `src/config/site.ts` serta `CONTACT_CONTENT.map.openMapsUrl` di `src/data/content.ts` ke lokasi asli sekolah.
5. Ganti seluruh foto galeri di `public/images/gallery/` (dan `public/images/gallery/thumb/`) serta `public/images/hero.webp`, lalu perbarui seluruh teks, alamat, dan metadata di `src/data/content.ts`.
6. Sembunyikan pita demo dengan mengatur `SHOW_DEMO_RIBBON = false` di `src/config/site.ts` dan sesuaikan catatan demo di `src/data/content.ts`.

## Struktur Proyek

```text
├── docs/
│   └── PROMPT_MASTER.md           # Dokumen acuan identitas, tema, dan ruang lingkup demo
├── public/
│   ├── _redirects                 # Konfigurasi fallback SPA untuk Netlify
│   ├── robots.txt                 # Arahan perayap & lokasi sitemap
│   ├── sitemap.xml                # Daftar URL 7 halaman (gunakan domain asli saat rilis)
│   └── images/
│       ├── hero.webp              # Foto hero (16:10)
│       └── gallery/
│           ├── 01-gedung.webp ... 09-koridor.webp       # Foto ukuran penuh (1200×900)
│           └── thumb/
│               └── 01-gedung.webp ... 09-koridor.webp   # Thumbnail (600×450)
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── ClosingCtaSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── DemoRibbon.tsx
│   │   ├── FacilitiesSection.tsx
│   │   ├── FloatingWhatsApp.tsx
│   │   ├── Footer.tsx
│   │   ├── GalleryImage.tsx
│   │   ├── GalleryLightbox.tsx
│   │   ├── GalleryTeaserSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Icons.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProgramsSection.tsx
│   │   ├── RegistrationSection.tsx
│   │   └── RouteFocusManager.tsx
│   ├── config/
│   │   └── site.ts                # Pengaturan paket aktif, pita demo, SEO, peta, & WhatsApp
│   ├── data/
│   │   └── content.ts             # Seluruh konten teks, daftar, galeri, & metadata halaman
│   ├── hooks/
│   │   └── usePageMeta.ts         # Pengelola title, meta description, canonical, OG, & JSON-LD
│   ├── pages/
│   │   ├── BerandaPage.tsx
│   │   ├── FasilitasPage.tsx
│   │   ├── GaleriPage.tsx
│   │   ├── KontakPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── PendaftaranPage.tsx
│   │   ├── ProfilPage.tsx
│   │   └── ProgramPage.tsx
│   ├── themes/
│   │   └── themes.css             # Token warna CSS variables untuk 3 paket
│   ├── utils/
│   │   ├── seo.ts                 # Helper URL kanonikal, judul, & skema JSON-LD
│   │   └── seo.test.ts            # Unit test helper SEO (node:test)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Lisensi & Kredit

Dibuat oleh **Mizumoto Creative Studio** sebagai contoh portofolio website sekolah **Paket Bisnis**. Bebas disesuaikan untuk kebutuhan proyek internal sesuai kebijakan studio.
