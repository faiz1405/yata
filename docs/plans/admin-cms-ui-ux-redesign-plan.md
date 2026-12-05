# Plan Redesign UI/UX YATA Admin CMS (Clean All-White Workspace)

- **Status**: `Implemented (Split 2-Column Login + Clean White & Blue #2563EB)`
- **Target Area**: `src/payload.config.ts`, `src/app/(payload)/custom.scss`, `src/components/admin/*`, `src/collections/*`, `src/globals/SiteSettings.ts`
- **Prinsip Utama**:
  1. **Bebas dari Palet Publik YATA**: Menggunakan desain **Clean All-White Modern SaaS** (inspirasi Notion / Linear / Stripe Dashboard) yang terang, netral, kontras tinggi, dan nyaman dipakai kerja berjam-jam.
  2. **Halaman Login Modern & Menarik**: Mengubah `/admin/login` dari form polos menjadi tampilan split-screen / kartu autentikasi modern yang tetap 100% mempertahankan keamanan & fungsi bawaan Payload.
  3. **Alur Pengisian Anti-Bingung (Zero Schema Breaking)**: Menyusun ulang form koleksi menggunakan **Tabs**, ** panduan bahasa aktif (ID/EN)**, **otomatisasi tanggal**, dan **menyembunyikan field teknis developer** tanpa merusak kolom database yang sudah ada di Postgres/staging.

---

## 1. Diagnosis Masalah Saat Ini

| Area | Kondisi Sekarang | Dampak ke Pengguna (Admin) |
| :--- | :--- | :--- |
| **Warna & Tema** | Kanvas krem-pink (`#FCF7F8`), sidebar ungu pucat (`#F5EFF2`), banner dasbor gelap (`#131A33`), dan `admin.theme` belum dikunci ke `'light'`. | Terasa ramai/belang, kurang bersih, dan berisiko bentrok jika browser memakai mode gelap (OS Dark Mode). |
| **Halaman Login (`/admin/login`)** | Hanya logo kecil + 2 kotak input polos di tengah layar datar. | Terlihat terlalu simpel dan belum mencerminkan portal manajemen resmi. |
| **Form Artikel (`Stories`)** | Semua field menumpuk memanjang ke bawah; admin harus mengisi **3 field tanggal berbeda** (`date`, `shortDate`, `isoDate`) dan melihat `fallbackImagePath`. | Membingungkan dan rawan salah ketik format tanggal atau salah isi path gambar. |
| **Form Program (`Programs`)** | Mengekspos istilah teknis desain seperti `fallbackHomeImage`, `tone: Sky (#A0E2FA)`, `tilt: Miring Kiri`, serta `titleLine1` & `titleLine2` tanpa konteks visual. | Editor bingung membedakan mana konten teks program dan mana pengaturan dekorasi kartu. |
| **Dual-Language (`ID` / `EN`)** | Dropdown bahasa di pojok kanan atas kurang mencolok saat mengedit dokumen; tidak ada penanda jelas field mana yang punya terjemahan vs berlaku global. | Admin berisiko menimpa teks Indonesia dengan bahasa Inggris karena tidak sadar sedang berada di locale `ID`. |
| **Pesan Kontak (`ContactSubmissions`)** | Nama, email, dan isi pesan pengunjung bisa diedit bebas seperti form biasa. | Berisiko tak sengaja mengubah/menghapus pesan asli dari publik saat hanya ingin memperbarui status tindak lanjut. |

---

## 2. Sistem Desain Baru: "Clean All-White SaaS CMS"

Mengunci `admin.theme: 'light'` di `src/payload.config.ts` dan mengganti seluruh variabel di `src/app/(payload)/custom.scss` serta `src/components/admin/yata-admin.module.css` ke palet putih bersih:

### Palet Warna & Permukaan
- **Canvas Utama (`--theme-bg`)**: `#FFFFFF` (putih bersih murni di area kerja & form).
- **Permukaan Sekunder / Pengelompokan (`--cms-surface-subtle`)**: `#F8FAFC` (abu-putih sangat lembut hanya untuk latar pengelompokan tab/grup/tabel header).
- **Sidebar & Top Header**: `#FFFFFF` dengan garis batas tipis `1px solid #E2E8F0`.
- **Border Kartu & Input**: Default `#E2E8F0`, Hover `#CBD5E1`, Fokus `#0F172A` (atau `#2563EB`) dengan ring halus `0 0 0 3px rgba(37, 99, 235, 0.12)`.
- **Tipografi & Hierarki Baca**:
  - Judul Halaman & Heading: `#0F172A` (Slate 900 — tajam & kontras tinggi)
  - Label Input & Teks Utama: `#1E293B` (Slate 800, `13.5px`, `font-weight: 600`)
  - Teks Panduan / Deskripsi Field: `#64748B` (Slate 500, `12.5px`, mudah dipindai tanpa mengganggu input)
  - Placeholder Input: `#94A3B8` (Slate 400)
- **Aksen Tombol & Status**:
  - **Primary Action (Simpan / Masuk / Buat Baru)**: Biru Profesional `#2563EB` (hover `#1D4ED8`) *atau* Slate Hitam Modern `#0F172A` (hover `#1E293B`).
  - **Status Selesai / Tayang**: Hijau `#059669` di atas latar `#ECFDF5`.
  - **Status Baru / Perlu Dicek**: Amber `#D97706` di atas latar `#FFFBEB`.
  - **Aksi Hapus / Bahaya**: Merah `#DC2626` di atas latar `#FEF2F2`.

### Standar Kenyamanan Baca (Readability & Spacing)
- Font antarmuka: `Plus Jakarta Sans` / sistem UI modern dengan `line-height: 1.55`.
- Tinggi input standar `42px`, `border-radius: 10px`, jarak vertikal antar-field `22px` agar tidak terasa sesak.
- Lebar baca area editor teks (Lexical Rich Text) dibatasi proporsional (`max-width: 760px`) dengan padding kertas putih yang lega agar menulis artikel panjang terasa seperti di Notion/Medium.

---

## 3. Redesign Halaman Login (`/admin/login`)

Tetap memakai `<LoginView>` bawaan Payload (sehingga autentikasi cookie, lupa password, proteksi CSRF, dan selector E2E `#field-email`, `#field-password`, `button[type="submit"]` tetap aman), namun dipercantik secara menyeluruh lewat `custom.scss` (`.login.template-minimal`) + komponen kustom `beforeLogin` & `afterLogin`:

### Struktur Visual Split-Layout Modern (Desktop 2 Kolom / Mobile Kartu Tengah)
1. **Latar Belakang Layar Login**: Putih bersih `#FFFFFF` dengan aksen pola dot-grid arsitektural super halus (`#F1F5F9`) di sisi showcase.
2. **Panel Kiri — Editorial Showcase (`AdminLoginShowcase` di `beforeLogin`)**:
   - Badge kecil `"PORTAL MANAJEMEN KONTEN · YATA"`
   - Logo resmi YATA + Headline sambutan yang bersih & elegan (*"Kelola program, publikasi dwibahasa, dan pesan publik dalam satu ruang kerja."*)
   - 3 poin ringkas kapabilitas sistem (Dukungan Dwibahasa `ID/EN`, Editor Artikel Terstruktur, Kotak Masuk Pesan Publik)
   - Tautan cepat `← Kembali ke Website Utama` di bagian bawah panel.
3. **Panel Kanan — Kartu Form Login Putih Bersih**:
   - Kartu `#FFFFFF` ber-border halus `1px solid #E2E8F0` dengan bayangan lembut (`0 20px 40px -24px rgba(15, 23, 42, 0.08)`).
   - Judul `"Masuk ke Akun Admin"` + subjudul instruksi singkat.
   - Field **Email** & **Password** yang tinggi, rapi, berfokus jelas, dan tombol **Masuk** penuh (`width: 100%`).
   - Catatan kaki (`AdminLoginFooter` di `afterLogin`): Informasi bantuan jika lupa kata sandi atau butuh akses admin baru.

```text
+-----------------------------------------------------------------------+
|  [Logo YATA]                        |                                 |
|                                     |     Masuk ke Akun Admin         |
|  Ruang Kerja Redaksi &              |     Gunakan email terdaftar     |
|  Manajemen Konten YATA.             |                                 |
|                                     |     Email *                     |
|  • Konten 2 Bahasa (ID & EN)        |     [ nama@yayasan...        ]  |
|  • Publikasi Artikel & Podcast      |                                 |
|  • Tindak Lanjut Pesan Publik       |     Kata Sandi *                |
|                                     |     [ ••••••••••••           ]  |
|                                     |                                 |
|  <- Lihat Website Publik            |     [      Masuk ke CMS      ]  |
+-----------------------------------------------------------------------+
```

---

## 4. Perbaikan Navigasi, Topbar Bahasa, & Dasbor Putih

### A. Sidebar Putih Bersih (`AdminNav.tsx`)
- Latar `#FFFFFF` murni, lebar `264px`, pemisah tipis `#E2E8F0`.
- Pengelompokan menu berbahasa Indonesia yang konsisten (tidak campur Inggris):
  1. **Ruang Kerja**: `Dasbor Utama`
  2. **Konten Website**: `Kabar & Inspirasi` (Artikel/Podcast), `Program Kami`, `Pengurus YATA`, `Galeri Media`
  3. **Interaksi & Pengaturan**: `Pesan Kontak` *(dilengkapi badge jumlah pesan berstatus "Baru")*, `Pengaturan Situs`, `Akun Admin` (`Users`)
- Item aktif menggunakan latar lembut `#F1F5F9` dengan teks tebal `#0F172A` dan aksen garis vertikal `3px` di sisi kiri (menggantikan blok hitam gelap yang berat).

### B. Top Header & Pemilih Bahasa (`AdminHeaderLocale.tsx`)
- Header atas putih bersih `#FFFFFF`.
- Memperjelas indikator bahasa konten di kanan atas dengan label eksplisit:
  - Saat `id`: Pill **`🇮🇩 Bahasa Konten: Indonesia (ID)`**
  - Saat `en`: Pill **`🇬🇧 Bahasa Konten: English (EN)`**
- Tombol sekunder bersih `Lihat Website ↗` dan tombol `Keluar` di sisi kanan.

### C. Dasbor Ruang Kerja Putih (`AdminDashboardClient.tsx`)
- **Menghapus banner gradien hitam/ungu gelap**, diganti menjadi **Header Putih Bersih**:
  - Sapaan hangat (`Halo, <Nama>`) + tombol aksi cepat primer **`+ Tulis Artikel Baru`** dan sekunder **`Lihat Pesan Masuk`**.
- **Baris Kartu Ringkasan Putih (`4 Metrik`)**: Kartu `#FFFFFF` ber-border `1px solid #E2E8F0` dengan angka tegas dan tautan langsung.
- **Kotak Panduan Singkat 3 Langkah (Collapsible / Ringkas)**:
  1. *Tulis & simpan konten utama dalam Bahasa Indonesia (`ID`).*
  2. *Ganti bahasa di kanan atas ke `English (EN)` untuk mengisi versi Inggris (jika belum diisi, website otomatis memakai teks Indonesia).*
  3. *Cek hasil tampilan melalui tombol "Lihat Website".*
- **2 Kolom Utama di Bawah**:
  - Kiri: **Daftar Pintasan Modul Konten** (kartu putih rapi dengan deskripsi fungsi tiap menu + tombol `+ Tambah` atau `Kelola`).
  - Kanan: **Kotak Masuk Pesan Kontak Terbaru** (menampilkan 5 pesan terbaru lengkap dengan pill status warna & klik langsung untuk menindaklanjuti).

---

## 5. Perbaikan Alur Pengisian Form (UX Anti-Bingung per Koleksi)

> **Catatan Keamanan Database**: Seluruh perubahan di bawah menggunakan fitur tata letak tampilan Payload (`tabs`, `collapsible`, `row`, `ui`, `admin.readOnly`, `admin.condition`, dan `hooks.beforeValidate`). **Nama field di database tidak diubah**, sehingga 100% aman untuk data yang sudah ada tanpa perlu migrasi penghapusan kolom.

### Komponen Baru: `AdminLocaleBanner.tsx` (Penunjuk Bahasa di Atas Form)
Dipasang sebagai field `type: 'ui'` paling atas pada koleksi dwibahasa (`Stories`, `Programs`, `TeamMembers`, `SiteSettings`).
- Menampilkan bar informasi putih-biru lembut yang memberi tahu secara langsung:
  - **"Anda sedang mengisi versi: Bahasa Indonesia (Utama)"** atau **"Anda sedang mengisi versi: Bahasa Inggris (Terjemahan EN)"**
  - Menjelaskan bahwa gambar, urutan, dan URL (`slug`) cukup diisi satu kali dan otomatis dipakai bersama oleh kedua bahasa.

---

### 1) Koleksi `Kabar & Inspirasi` (`src/collections/Stories.ts`)
Diubah dari 1 halaman panjang membingungkan menjadi **3 Tab langkah demi langkah**:

- **Tab 1 — `1. Isi Konten`**
  - `title` *(Judul Artikel / Podcast — ID/EN)* dengan placeholder contoh nyata.
  - `excerpt` *(Ringkasan Singkat 1–2 Kalimat — ID/EN)* untuk kartu daftar berita & SEO.
  - `youtubeUrl` *(Tautan Video YouTube)* — **hanya muncul otomatis (`admin.condition`) jika Kategori = `Podcast`**, sehingga tidak membingungkan saat menulis Artikel biasa!
  - `content` *(Isi Lengkap Artikel — Lexical Editor)* dengan area tulis putih lega.
- **Tab 2 — `2. Sampul & Penulis`**
  - `coverImage` *(Upload Gambar Sampul Utama)* + `imageAlt` *(Deskripsi Gambar untuk Aksesibilitas/SEO)*.
  - Baris Penulis: `author` *(Nama Penulis / Narasumber)* + `authorRole` *(Peran/Jabatan — ID/EN)*.
  - `durationOrReadTime` *(Estimasi Baca / Durasi, mis. `5 menit baca` atau `24 menit`)*.
- **Tab 3 — `3. Daftar Pustaka (Opsional)`**
  - `references` *(Daftar sumber referensi ilmiah/berita jika ada — tidak memenuhi layar utama jika artikel tidak memakai daftar pustaka)*.
- **Sidebar Kanan (Pengaturan Publikasi Ringkas)**:
  - `category` (`Artikel`, `Liputan Kegiatan`, `Podcast`)
  - `isoDate` diubah menjadi input pemilih tanggal yang ramah (**Tanggal Publikasi**).
  - **Otomatisasi Tanggal (`beforeValidate` Hook)**: Admin **cukup memilih 1 tanggal saja**! Sistem otomatis mengisi `shortDate` (`DD/MM/YYYY`) dan `date` panjang (`13 November 2026` / `November 13, 2026`) di belakang layar. Field `date` & `shortDate` disembunyikan ke bagian *Opsi Lanjutan* agar admin tidak perlu mengetik tanggal 3 kali.
  - `slug` *(otomatis terisi dari judul jika dikosongkan, tetap bisa diedit manual)*.
  - `featured` *(Tampilkan sebagai Sorotan Utama)*.
  - `fallbackImagePath` disembunyikan (`admin.hidden: true`) agar tidak membingungkan editor.

---

### 2) Koleksi `Program Kami` (`src/collections/Programs.ts`)
Dipecah menjadi **2 Tab yang memisahkan Konten Teks vs Tampilan Kartu**:

- **Tab 1 — `1. Penjelasan Program`**
  - Grup **Judul Kartu Dua Baris** (`titleLine1` & `titleLine2` berdampingan dalam `row`) dengan penjelasan jelas: *"Judul pada kartu halaman depan dibagi menjadi 2 baris pendek agar rapi (Contoh Baris 1: Edukasi & Pendampingan | Baris 2: Orang Tua)."*
  - `description` *(Penjelasan Lengkap Program — ID/EN)*.
  - `bullets` *(Daftar Poin Kegiatan Utama — ID/EN)* dengan tombol `+ Tambah Poin Kegiatan`.
- **Tab 2 — `2. Foto & Gaya Kartu`**
  - `homepageImage` *(Foto Kartu di Beranda)* & `programImage` *(Foto Detail di Halaman Program)* + `imageAlt`.
  - Pengaturan visual (`row`, `tone`, `tilt`) dikelompokkan dalam boks **Pengaturan Tata Letak Kartu Beranda** dengan nilai default yang sudah terisi otomatis, sehingga admin hanya perlu mengubahnya bila ingin mengganti warna aksen kartu.
  - `fallbackHomeImage` & `fallbackProgramImage` disembunyikan (`admin.hidden: true`).
- **Sidebar Kanan**:
  - `order` *(Urutan Tampil: 1, 2, 3...)* & `slug` *(otomatis dibuat dari judul jika kosong)*.

---

### 3) Koleksi `Pengurus YATA` (`src/collections/TeamMembers.ts`)
Dibuat sangat ringkas dalam 1 tampilan kartu bersih:
- Banner bahasa aktif di atas (`ID` / `EN`).
- Baris 2 kolom: `name` *(Nama Lengkap beserta Gelar)* + `role` *(Jabatan di Yayasan — mendukung ID & EN)*.
- `photo` *(Upload Foto Profil Pengurus — rasio potret disarankan)*.
- Sidebar kanan: `order` *(Nomor Urut Tampil)*.
- `fallbackPhotoPath` disembunyikan (`admin.hidden: true`).

---

### 4) Koleksi `Pesan Kontak` (`src/collections/ContactSubmissions.ts`)
Diubah menjadi layaknya **Tiket Kotak Masuk (Read-Only Message + Admin Action Panel)**:
- Koleksi diset `lockDocuments: false` / menonaktifkan tombol "Create New" jika diinginkan (atau tetap aman untuk test, namun field kiriman pengirim dilindungi).
- **Area Utama (Data Pengirim — `admin.readOnly: true`)**:
  - Nama Pengirim, Email, Nomor Telepon/WhatsApp, Topik/Subjek, Bahasa Formulir (`ID`/`EN`), dan **Isi Pesan Lengkap** ditampilkan bersih dan terkunci (`readOnly`) supaya pesan asli publik tidak terubah tanpa sengaja.
- **Sidebar Kanan (Tindak Lanjut Admin — Editable)**:
  - `status` (`Baru Masuk`, `Sedang Ditindaklanjuti`, `Selesai`)
  - `adminNotes` *(Catatan Internal Tim YATA — tidak tampil ke publik, khusus koordinasi internal).*

---

### 5) Global `Pengaturan Situs` (`src/globals/SiteSettings.ts`)
Dipecah dari 1 halaman panjang menjadi **3 Tab terorganisir**:
- **Tab 1 — `1. Profil & Tagline Yayasan`**: Nama Organisasi, Tagline Utama (`ID/EN`), dan Ringkasan Footer (`ID/EN`).
- **Tab 2 — `2. Kontak, Alamat & Jam Layanan`**: Email Resmi, Nomor Telepon/WhatsApp, Jam Operasional (`ID/EN`), Alamat Baris 1 & 2, serta Teks Hak Cipta.
- **Tab 3 — `3. Kolaborasi Mitra (JBC)`**: Judul Bagian JBC (`ID/EN`), Deskripsi Kemitraan (`ID/EN`), serta Link & Teks Tombol Website JBC.

---

## 6. Pseudocode & Urutan Implementasi Teknis

```text
PHASE 1 — Tema Putih Bersih & Design Tokens
1. Update src/payload.config.ts:
   - Set admin.theme = 'light' (mencegah dark mode OS merusak palet putih)
   - Daftarkan komponen beforeLogin & afterLogin
2. Tulis ulang src/app/(payload)/custom.scss:
   - Override Payload CSS variables (--theme-bg: #ffffff, --theme-elevation-0..1000 ke skala putih & slate bersih)
   - Rapikan komponen tabel (.table), input (.field-type), tab (.tabs-field), tombol (.btn), pill status, dan area Lexical editor
   - Tambahkan styling khusus .login.template-minimal untuk layout Login modern
3. Selaraskan src/components/admin/yata-admin.module.css ke sistem warna putih bersih (#FFFFFF, border #E2E8F0, teks #0F172A, aksen bersih)

PHASE 2 — Halaman Login Modern (/admin/login)
1. Buat src/components/admin/AdminLoginShowcase.tsx (beforeLogin)
2. Buat src/components/admin/AdminLoginFooter.tsx (afterLogin)
3. Perbarui AdminLogo.tsx agar proporsional di atas latar putih bersih
4. Pastikan input #field-email, #field-password, dan button[type="submit"] tetap identik untuk kompatibilitas Payload & E2E

PHASE 3 — Navigasi, Header Bahasa & Dasbor Ruang Kerja
1. Perbarui AdminNav.tsx:
   - Sidebar putih murni, indikator aktif subtle pill, label konsisten Bahasa Indonesia
2. Perbarui AdminHeaderLocale.tsx:
   - Indikator bahasa aktif yang jelas + tombol Lihat Website & Keluar yang bersih
3. Perbarui AdminDashboard.tsx & AdminDashboardClient.tsx:
   - Header putih bersih, kartu metrik putih, panduan ringkas 3 langkah dwibahasa, shortcut cepat, dan tabel pesan kontak terbaru

PHASE 4 — Refactor UX Form Koleksi & Global (Zero DB Migration)
1. Buat src/components/admin/AdminLocaleBanner.tsx (penanda bahasa ID/EN aktif di atas form)
2. Refactor Stories.ts:
   - Susun ke 3 Tab + tambahkan beforeValidate hook untuk auto-format date/shortDate dari isoDate dan auto-slug dari title + sembunyikan fallbackImagePath
3. Refactor Programs.ts:
   - Susun ke 2 Tab + auto-slug hook + perjelas panduan baris judul + sembunyikan fallback*Image
4. Refactor TeamMembers.ts:
   - Rapikan layout baris + pasang AdminLocaleBanner + sembunyikan fallbackPhotoPath
5. Refactor ContactSubmissions.ts:
   - Kunci field kiriman pengunjung (readOnly: true) + fokuskan sidebar ke Status & Catatan Internal
6. Refactor SiteSettings.ts:
   - Susun ke 3 Tab (Profil, Kontak & Alamat, Mitra JBC)
7. Jalankan npm run generate:importmap & npm run generate:types

PHASE 5 — Verifikasi Menyeluruh
1. npx tsc --noEmit (0 error TypeScript)
2. npm run test:int (semua integration test hijau)
3. npm run build (build produksi sukses)
4. Playwright E2E (tests/e2e/admin.e2e.spec.ts & frontend.e2e.spec.ts lulus 100%)
```

---

## 7. Checklist Keamanan & Kompatibilitas

- [x] **Tidak mengimpor Tailwind ke `(payload)`** — Semua styling Admin tetap terisolasi di `custom.scss` dan CSS Modules agar tidak merusak komponen internal Payload.
- [x] **Tidak mengubah nama kolom Postgres** — Semua data artikel, program, pengurus, dan pesan di lokal maupun VPS staging tetap aman 100%.
- [x] **Kompatibel penuh dengan E2E Test** — Selector login (`#field-email`, `#field-password`), navigasi dasbor, dan tautan `Keluar dari YATA CMS` tetap terjaga.
