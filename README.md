<div align="center">
  <img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="300" alt="Laravel Logo">
  <br/>
  <br/>

# Indonesia Coffee Center (ICC) - Official Website & Digital Ecosystem Portal

**Portal Digital Ekosistem Kopi Nusantara & Panel Manajemen Konten**<br/>
_Menghubungkan Petani, Roastery, Outlet Mitra, dan Penikmat Kopi Indonesia_

  <p align="center">
    <img src="https://img.shields.io/badge/Laravel_12-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel 12" />
    <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/Inertia.js_3-9553E9?style=for-the-badge&logo=inertia&logoColor=white" alt="Inertia.js 3" />
    <img src="https://img.shields.io/badge/Filament_5-FDAE4B?style=for-the-badge&logo=laravel&logoColor=white" alt="Filament 5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
    <img src="https://img.shields.io/badge/i18n-ID_%7C_EN-12301E?style=for-the-badge" alt="Multi-Language ID & EN" />
    <img src="https://img.shields.io/badge/License-MIT-4B5563?style=for-the-badge" alt="License: MIT" />
  </p>
</div>

---

## 📖 Tentang Proyek

**Indonesia Coffee Center (ICC)** adalah platform web terintegrasi yang dibangun untuk mendukung ekosistem industri kopi Indonesia dari hulu hingga hilir. Proyek ini menggabungkan dua pilar utama dalam satu aplikasi monolitik modern:

1. **Portal Publik (Inertia.js + React 19)**: Antarmuka publik yang responsif dan bilingual (`ID` / `EN`) untuk menampilkan profil ICC, visi & misi, layanan terintegrasi, katalog *green beans* nusantara, daftar cabang/outlet mitra, jurnal artikel kopi, serta kanal kontak kemitraan.
2. **Panel Administrasi (Filament v5)**: Back-office admin panel di endpoint `/admin` untuk manajemen pengguna dan kategori berita (`NewsCategories`) yang terhubung langsung dengan skema database Laravel.

---

## 🏗️ Arsitektur Aplikasi (Inertia Monolith + Filament Admin)

Aplikasi berjalan di atas **Laravel 12** sebagai inti backend dengan **Inertia.js v3** untuk merender halaman React tanpa REST API terpisah pada portal publik, sementara **Vite 6** mengelola *asset bundling*, *Hot Module Replacement (HMR)*, dan path alias frontend:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                       Project-ICC Application                          │
├────────────────────────────────────────────────────────────────────────┤
│         Build & Quality Pipeline: Vite v6 + ESLint 10 + Prettier       │
│           (npm run dev | npm run build | npm run lint)                 │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │
         ┌─────────────────────────┴─────────────────────────┐
         ▼                                                   ▼
┌─────────────────────────────────┐       ┌─────────────────────────────────┐
│     Portal Publik ICC           │       │     Admin Panel Management      │
│     (resources/js/Pages)        │       │     (app/Filament/Resources)    │
├─────────────────────────────────┤       ├─────────────────────────────────┤
│ • Inertia.js React v3.3 Bridge  │       │ • Filament v5 AdminPanelProvider│
│ • UI: Shadcn UI (Radix) + TW v4 │       │ • UsersResource                 │
│ • i18n: ID / EN (JSON Locale)   │       │ • NewsCategoriesResource        │
│ • SEO: PageMeta & PageHero      │       │ • Auth Middleware Protected     │
│ • Aliases: @Components, @Pages  │       │ • Endpoint: /admin              │
└────────────────┬────────────────┘       └────────────────┬────────────────┘
                 │                                         │
                 │ Inertia Protocol + Ziggy                │ Eloquent ORM
                 ▼                                         ▼
┌────────────────────────────────────────────────────────────────────────┐
│                       Laravel 12 Backend Core                          │
├────────────────────────────────────────────────────────────────────────┤
│ • Routing: routes/web.php & HandleInertiaRequests Middleware           │
│ • Auth & API Readiness: Laravel Sanctum v4                             │
│ • Translation Utility: stichoza/google-translate-php                   │
│ • Database Engine: MySQL (`utf8mb4_unicode_ci`)                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## ✨ Fitur-Fitur Utama yang Telah Diimplementasikan

### 1. 🌐 Halaman Portal Publik (`routes/web.php`)

- **Beranda (`/`)**: Hero banner beresolusi tinggi dengan CTA katalog & tautan cepat, ringkasan statistik volume/mitra, kartu navigasi bergaya *bento grid* (layanan, katalog *green beans*, dan jurnal), serta daftar jaringan mitra korporasi (`Partners`).
- **Tentang Kami (`/about`)**: Bagian Visi & Misi (`getMissions`), nilai inti perusahaan (`getValues` dengan ikon Lucide), dan kartu statistik ekosistem kopi ICC.
- **Layanan (`/service`)**: Enam layanan utama ICC (*Layanan Agronomi*, *Cupping dan Quality Control*, *Logistik dan Distribusi*, *Edukasi dan Riset*, *Roastery Partnership*, *Sertifikasi Mitra*) dalam grid 2 kolom dengan tata letak ikon kiri-kanan serta bagian CTA kemitraan.
- **Katalog Kopi (`/catalog`)**: Katalog *green beans* nusantara (`Beans`) menampilkan origin, nama kopi, badge skor cupping, *tasting notes*, metode proses, dan elevasi tanam.
- **Daftar Outlet (`/outlet`)**: Direktori cabang/outlet ICC (`Outlets`) dengan tampilan gambar cabang, nama kota, alamat lengkap, nomor telepon, jam operasional, serta seluruh card dapat diklik menuju link website masing-masing cabang.
- **Blog & Jurnal (`/blog` & `/blog/{slug}`)**: Artikel unggulan (*Featured*), grid artikel industri kopi (`Articles`), serta halaman detail artikel dinamis berbasis `slug`.
- **Kontak (`/contact`)**: Informasi kontak resmi untuk kolaborasi, kemitraan roastery, dan pertanyaan umum.

### 2. 🌍 Sistem Multi-Bahasa (`ID` / `EN`) & SEO Dinamis

- **Bilingual Switcher (`SiteHeader.jsx`)**: Tombol pemilih bahasa `ID` / `EN` di navbar yang menyimpan preferensi pengguna ke `localStorage` (`lang_storage`) melalui modul `resources/js/i18n/index.js`.
- **Terjemahan Berbasis Namespace**: Custom hook `useTranslation(namespace)` / `useLanguage(namespace)` membaca kamus JSON (`resources/js/i18n/locales/id.json` dan `en.json`) dengan fallback otomatis ke `DEFAULT_LOCALE` (`id`) dan `laravel-react-i18n`.
- **SEO `PageMeta` & `PageHero`**: Komponen `AppLayout` menyuntikkan tag `<title>`, `<meta name="description">`, dan `<meta name="keywords">` secara dinamis per halaman sesuai bahasa aktif.

### 3. 🛠️ Panel Admin Filament (`/admin`)

- **Manajemen Pengguna (`UsersResource`)**: Pengelolaan akun pengguna langsung dari dashboard `/admin`.
- **Kategori Berita (`NewsCategoriesResource`)**: Manajemen data kategori berita (`name`, `selected_filter`) lengkap dengan dukungan `SoftDeletes`.

---

## 🛠️ Teknologi & Dependensi

### Backend Core & Admin (`composer.json`)

- **Framework**: [Laravel 12](https://laravel.com/) (`^12.0`, PHP `>= 8.2`)
- **Database**: [MySQL](https://www.mysql.com/) (`mysql` driver dengan charset `utf8mb4` & collation `utf8mb4_unicode_ci`)
- **Frontend Bridge**: [Inertia Laravel v3.1](https://inertiajs.com/) & [Tighten Ziggy v2.6](https://github.com/tighten/ziggy)
- **Admin Panel**: [Filament v5.6](https://filamentphp.com/)
- **Auth & Token**: [Laravel Sanctum v4.0](https://laravel.com/docs/sanctum)
- **Translation Helper**: [Google Translate PHP v5.3](https://github.com/Stichoza/google-translate-php)
- **Dev & QA Backend**: `phpunit/phpunit ^11.5`, `laravel/pint ^1.13`, `laravel/pail ^1.2`, `laravel/sail ^1.41`, `fakerphp/faker`

### Frontend Core & UI (`package.json`)

- **Core**: [React 19](https://react.dev/) (`^19.2.6`), [Inertia React v3.3](https://inertiajs.com/)
- **UI & Primitives**: [shadcn/ui](https://ui.shadcn.com/) (`radix-nova`, `^4.23.1`), [Radix UI](https://www.radix-ui.com/) (`^1.8.1`), [Lucide React](https://lucide.dev/) (`^0.575.0`)
- **Styling & Utilities**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite ^4.3.0`), `tw-animate-css`, `class-variance-authority`, `clsx`, `tailwind-merge`, `sonner`, `next-themes`
- **Typography**: `@fontsource-variable/geist` serta Google Fonts (`Space Grotesk`, `Sora`)
- **Internationalization & Routing**: `laravel-react-i18n ^2.0.5`, `ziggy-js ^2.6.2`
- **Build & Code Quality**: [Vite v6](https://vite.dev/), `@vitejs/plugin-react ^5.0`, `laravel-vite-plugin ^1.2`, `concurrently ^9.0`, `eslint ^10.16`, `eslint-plugin-react-hooks ^7.1`, `prettier ^3.10`, `eslint-config-prettier ^10.1`

---

## 📂 Struktur Direktori Proyek

```text
Project-ICC/
├── app/
│   ├── Filament/
│   │   └── Resources/
│   │       ├── NewsCategories/         # Resource Filament kategori berita (Form, Table, Pages)
│   │       └── Users/                  # Resource Filament manajemen user
│   ├── Http/
│   │   ├── Controllers/                # Base Controller
│   │   └── Middleware/                 # HandleInertiaRequests
│   ├── Models/                         # User, NewsCategory (SoftDeletes)
│   └── Providers/
│       ├── AppServiceProvider.php
│       └── Filament/
│           └── AdminPanelProvider.php  # Konfigurasi Panel Admin (/admin)
│
├── database/
│   ├── factories/                      # UserFactory
│   ├── migrations/                     # users, cache, jobs, personal_access_tokens, news_categories
│   └── seeders/                        # DatabaseSeeder
│
├── public/
│   ├── favicon.{ico,png,svg}           # Ikon brand ICC
│   └── robots.txt
│
├── resources/
│   ├── css/
│   │   └── app.css                     # Entry Tailwind CSS 4 & token variabel tema
│   ├── views/
│   │   └── app.blade.php               # Root HTML template (Google Fonts, @routes, @vite, @inertiaHead)
│   └── js/
│       ├── Components/
│       │   ├── Assets/                 # Asset gambar statis (hero-coffee.jpg, coffee-shop.jpg, coffee-beans.jpg, flag-*.png)
│       │   ├── Shared/                 # PageHero.jsx, PageMeta.jsx
│       │   └── ui/                     # Komponen shadcn/ui (card, button, badge, dropdown-menu, dialog, dll)
│       ├── Constants/                  # Data & helper terstruktur (Articles, Beans, Missions, Outlets, Partners, Services, Values)
│       ├── Layouts/                    # AppLayout.jsx, SiteHeader.jsx, SiteFooter.jsx
│       ├── Lib/                        # Utils.js (helper cn)
│       ├── Pages/                      # Halaman Inertia (Home, About, Service, Catalog, Outlet, Blog, BlogDetail, Contact)
│       ├── i18n/                       # Hook useTranslation/useLanguage (index.js) & kamus (locales/id.json, locales/en.json)
│       ├── app.js                      # Inisialisasi createInertiaApp + LaravelReactI18nProvider
│       └── bootstrap.js                # Konfigurasi Axios & bootstrap frontend
│
├── routes/
│   └── web.php                         # Route halaman publik Inertia
│
├── tests/                              # Unit & Feature tests PHPUnit
├── components.json                     # Konfigurasi shadcn/ui (alias & style)
├── eslint.config.js                    # Konfigurasi Flat ESLint + React Hooks + Prettier
├── jsconfig.json                       # Resolusi path alias IDE (@Components, @Constants, @Layouts, @Lib, @)
├── vite.config.js                      # Konfigurasi Vite 6, Laravel Vite, Tailwind 4, dan i18n plugin
├── composer.json                       # Dependensi & script PHP/Laravel
└── package.json                        # Dependensi & script NPM frontend
```

---

## 🚀 Panduan Menjalankan Aplikasi di Lokal (Development)

### 1. Kebutuhan Sistem

- **PHP** `>= 8.2` (ekstensi standar Laravel & `pdo_mysql`, `mysqli`)
- **Composer** `>= 2.x`
- **Node.js** & **NPM**
- **MySQL** `>= 8.0` / MariaDB (via Laragon, XAMPP, Docker, atau MySQL Server)

### 2. Langkah Instalasi

```bash
# 1. Kloning repositori
git clone https://github.com/gridev404alt/Project-ICC.git
cd Project-ICC

# 2. Instal dependensi backend & frontend
composer install
npm install

# 3. Salin file konfigurasi lingkungan (.env) & generate key
cp .env.example .env
php artisan key:generate
```

### 3. Konfigurasi Database MySQL & Akun Admin

Buat database baru di MySQL (misalnya `project_icc`), lalu sesuaikan konfigurasi pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=project_icc
DB_USERNAME=root
DB_PASSWORD=
```

Setelah database dibuat dan koneksi `.env` sesuai, jalankan migrasi tabel Laravel:

```bash
php artisan migrate
```

Untuk membuat akun admin agar dapat login ke panel **Filament** (`/admin`):

```bash
php artisan make:filament-user
```

### 4. Menjalankan Server Development

Project ini menyediakan dua opsi menjalankan server backend dan Vite HMR secara bersamaan:

- **Opsi 1 — NPM Script (`concurrently` di port `8081`):**
  ```bash
  npm run dev
  ```
  Akses aplikasi melalui:
  - **Portal Publik**: `http://127.0.0.1:8081`
  - **Panel Admin Filament**: `http://127.0.0.1:8081/admin`

- **Opsi 2 — Composer Script (Laravel server, queue, pail log, & Vite di port `8000`):**
  ```bash
  composer run dev
  ```
  Akses aplikasi melalui `http://127.0.0.1:8000` (atau `/admin`).

Atau jalankan secara manual di dua terminal terpisah:

```bash
# Terminal 1: Backend Laravel
php artisan serve --port=8081

# Terminal 2: Vite Hot Reload
npm run dev:vite
```

---

## 🧪 Build Production, Linting & Pengujian

```bash
# Build asset production ke folder public/build
npm run build

# Pemeriksaan ESLint pada seluruh resources/js/ (0 warning tolerance)
npm run lint

# Perbaikan otomatis masalah ESLint
npm run lint:fix

# Formatting kode PHP menggunakan Laravel Pint
./vendor/bin/pint

# Menjalankan test suite backend (PHPUnit)
php artisan test
```

---

## 📄 Lisensi

Proyek ini dirilis di bawah lisensi [MIT](https://opensource.org/licenses/MIT) sesuai konfigurasi pada `composer.json`.

---

<p align="center">
  Dikembangkan untuk ekosistem <b>Indonesia Coffee Center (ICC)</b>
</p>
