# Plan Dinamisasi Konten 5 Halaman Utama via Payload CMS 3.93

- **Status**: `Halaman 1 (Beranda) Selesai — Menunggu Detail Halaman 2–5`
- **Keputusan yang Sudah Disetujui**:
  - Menggunakan **menu terpisah per halaman** di bawah grup sidebar **`Halaman Utama`**.
  - **Standar Aset Responsif**: Setiap input gambar banner/hero menyediakan **2 slot upload** — **Gambar Desktop** (utama) dan **Gambar Mobile (opsional)**; jika gambar mobile tidak diisi, otomatis fallback ke gambar desktop.
  - Mencakup **5 Halaman Utama**:
    1. **Beranda** (`/`, `/en`)
    2. **Tentang Kami** (`/about`, `/en/about`)
    3. **Upaya Kami** (`/what-we-do`, `/en/what-we-do`)
    4. **Kabar & Inspirasi** (`/news-stories`, `/en/news-stories`)
    5. **Kontak** (`/contact`, `/en/contact`)
- **Catatan Eksekusi**: Daftar seksi & field di bawah merupakan **inventaris lengkap kandidat elemen** di tiap halaman. Implementasi kode akan menunggu konfirmasi detail dari user mengenai bagian mana saja di setiap halaman yang ingin didinamiskan vs dibiarkan tetap statis.

---

## 1. Struktur Menu Sidebar CMS (Disetujui)

```text
SIDEBAR YATA CMS
├── Ruang Kerja
│   └── Dasbor Utama
├── Halaman Utama          <-- BARU (5 Global Halaman, tidak bisa terhapus)
│   ├── Beranda            (/admin/globals/home-page)
│   ├── Tentang Kami       (/admin/globals/about-page)
│   ├── Upaya Kami         (/admin/globals/what-we-do-page)
│   ├── Kabar & Inspirasi  (/admin/globals/news-page)
│   └── Kontak             (/admin/globals/contact-page)
├── Konten Website (Koleksi)
│   ├── Kabar & Inspirasi  (Artikel, Acara & Podcast)
│   ├── Program Kami       (5 Pilar Program)
│   ├── Pengurus YATA      (Anggota Organisasi)
│   └── Galeri Media       (Pustaka Foto)
└── Kotak Masuk & Sistem
    ├── Pesan Kontak       (Inbox Read-Only + Status)
    ├── Pengaturan Situs   (Alamat, Telepon, Email, Mitra JBC)
    └── Akun Admin
```

---

## 2. Inventaris Kandidat Elemen per Halaman (Siap Dipilih / Disesuaikan)

### Halaman 1 — Beranda (`/`, `/en`) · Global `home-page` — `SELESAI`
*Sudah dinamis saat ini: Global `home-page` (Banner Hero desktop/mobile, Sekilas Tentang Kami desktop/mobile, Title & Daftar Kartu Program Beranda fleksibel dengan gambar desktop/mobile, serta Title Kabar Terbaru) dan 3 **Kabar Terbaru** (`stories`).*

| Seksi | Kandidat Elemen yang Bisa Didinamiskan | Bahasa | Status |
| :--- | :--- | :--- | :--- |
| **1. Banner Hero** | • Upload Gambar Banner Desktop (`heroImage` -> `media`, fallback `/images/home/hero-kv.png`)<br>• Upload Gambar Banner Mobile (`heroImageMobile` -> `media`, opsional; fallback otomatis ke gambar desktop bila kosong)<br>• Alt Text Gambar (opsional, auto-fallback)<br>• Title Hero (`heroHeading`: *Ruang untuk Semua* / *Space for Everyone*)<br>• Deskripsi Hero (`heroDescription`) | Upload Desktop + Mobile (opsional) + `ID` / `EN` | `[x] Terkonfirmasi` |
| **2. Sekilas Tentang Kami** | • Upload Foto Desktop (`aboutImage` -> `media`, fallback `/images/home/about-photo.png`) + Upload Foto Mobile opsional (`aboutImageMobile`) + Alt Text opsional<br>• Title (`aboutHeading`, `ID` / `EN`)<br>• Deskripsi (`aboutDescription`, `ID` / `EN` — 1 kotak teks multi-paragraf, baris kosong otomatis jadi paragraf baru)<br>*(Badge `Tentang Kami` & tombol `Baca Selengkapnya` tetap mengikuti kamus `ID`/`EN`)* | Upload Desktop + Mobile (opsional) + `ID` / `EN` | `[x] Terkonfirmasi` |
| **3. Seksi Program Kami** | • Title Seksi (`programsHeading`, `ID` / `EN`: *Program Kami* / *Our Programs*)<br>• **Daftar Kartu Program Beranda (`programCards` di Global `home-page`)**: Repeater fleksibel langsung di dalam `Beranda` (jumlah kartu bebas `< 5` maupun `> 5` + drag-and-drop urutan), masing-masing berisi Gambar Desktop (`image`), Gambar Mobile opsional (`imageMobile`), Judul 2 Baris (`titleLine1` & `titleLine2`, `ID`/`EN`), Deskripsi (`description`, `ID`/`EN`), Alt Text opsional, dan Arah Miring Kartu. *(Terpisah 100% dari koleksi `Program Kami` di halaman Upaya Kami)* | Upload Desktop + Mobile (opsional) + `ID` / `EN` | `[x] Terkonfirmasi` |
| **4. Seksi Kabar & Inspirasi (Beranda)** | • Hanya Title Seksi (`newsHeading`, `ID` / `EN`: *Cerita, Berita & Inspirasi* / *Stories, News & Insights*)<br>*(Badge, tombol CTA tetap dari kamus `ID`/`EN`; 3 kartu otomatis dari koleksi `stories`)* | `ID` / `EN` | `[x] Terkonfirmasi` |
| **5. SEO Metadata** | Meta Title & Meta Description khusus Beranda | `ID` / `EN` | `[ ] Tunggu detail` |

---

### Halaman 2 — Tentang Kami (`/about`, `/en/about`) · Global `about-page`
*Sudah dinamis saat ini: Daftar **Pengurus YATA** (`team-members`) & teks/link **Mitra JBC** (`site-settings`).*

| Seksi | Kandidat Elemen yang Bisa Didinamiskan | Bahasa | Status |
| :--- | :--- | :--- | :--- |
| **1. Hero Tentang Kami** | Judul (`Tentang Kami`), Deskripsi singkat, Foto Hero (`/images/about/hero-photo.png`) + Alt Text | `ID` / `EN` | `[ ] Tunggu detail` |
| **2. Sejarah Kami** | Judul badge (`Sejarah Kami`), Paragraf 1, Paragraf 2, **3 Foto Galeri Sejarah** (`history-1`, `history-2`, `history-3` + Alt Text) | `ID` / `EN` | `[ ] Tunggu detail` |
| **3. Nilai Kami** | Judul (`Nilai Kami`) + **Daftar Kartu Nilai** (Judul nilai ID/EN, warna kartu `plum`/`blue`, ikon/ilustrasi) | `ID` / `EN` | `[ ] Tunggu detail` |
| **4. Misi Yayasan** | Judul (`Misi dari Yayasan`), Foto Latar Misi (`/images/about/mission-composite.png`) + Alt Text, **3 Poin Misi** (Judul + Deskripsi) | `ID` / `EN` | `[ ] Tunggu detail` |
| **5. Pengantar Tim** | Judul badge (`Anggota Organisasi`), Paragraf pengantar di atas daftar pengurus | `ID` / `EN` | `[ ] Tunggu detail` |
| **6. Foto Mitra JBC** | Upload Foto Mitra JBC (`/images/about/jbc-photo.png`) + Alt Text *(bisa ditaruh di `SiteSettings` Tab 3)* | `ID` / `EN` | `[ ] Tunggu detail` |
| **7. SEO Metadata** | Meta Title & Meta Description khusus Tentang Kami | `ID` / `EN` | `[ ] Tunggu detail` |

---

### Halaman 3 — Upaya Kami (`/what-we-do`, `/en/what-we-do`) · Global `what-we-do-page`
*Sudah dinamis saat ini: Seluruh kartu **Program Kami** (`programs`).*

| Seksi | Kandidat Elemen yang Bisa Didinamiskan | Bahasa | Status |
| :--- | :--- | :--- | :--- |
| **1. Hero Upaya Kami** | Judul (`Upaya Kami`), Deskripsi singkat, Foto Hero (`/images/what-we-do/hero-photo.png`) + Alt Text | `ID` / `EN` | `[ ] Tunggu detail` |
| **2. Judul Seksi Program** | Judul seksi (`Program Kami`) | `ID` / `EN` | `[ ] Tunggu detail` |
| **3. Seksi Merchandise** | Toggle Tampilkan/Sembunyikan, Judul (`Merchandise`), Foto Buku/Produk (`/images/what-we-do/merch-book.png`) + Alt Text, Label tombol CTA (`Hubungi Kami`) | `ID` / `EN` | `[ ] Tunggu detail` |
| **4. SEO Metadata** | Meta Title & Meta Description khusus Upaya Kami | `ID` / `EN` | `[ ] Tunggu detail` |

---

### Halaman 4 — Kabar & Inspirasi (`/news-stories`, `/en/news-stories`) · Global `news-page`
*Sudah dinamis saat ini: Seluruh daftar & halaman detail **Artikel, Berita, Acara, Podcast** (`stories`).*

| Seksi | Kandidat Elemen yang Bisa Didinamiskan | Bahasa | Status |
| :--- | :--- | :--- | :--- |
| **1. Hero Kabar & Inspirasi** | Judul Baris 1 (`Kabar`) & Baris 2 (`& Inspirasi`), Deskripsi singkat, Foto Hero (`/images/news/hero-photo.png`) + Alt Text | `ID` / `EN` | `[ ] Tunggu detail` |
| **2. SEO Metadata** | Meta Title & Meta Description khusus Kabar & Inspirasi | `ID` / `EN` | `[ ] Tunggu detail` |

---

### Halaman 5 — Kontak (`/contact`, `/en/contact`) · Global `contact-page`
*Sudah dinamis saat ini: Alamat kantor, Telepon kantor, WhatsApp, dan Email resmi (`site-settings`), serta penyimpanan kiriman formulir (`contact-submissions`).*

| Seksi | Kandidat Elemen yang Bisa Didinamiskan | Bahasa | Status |
| :--- | :--- | :--- | :--- |
| **1. Hero Kontak** | Judul (`Kontak`), Foto Hero (`/images/contact/hero-photo.png`) + Alt Text, Label info (`Kantor Operasional`, `Telepon`, `Email`) | `ID` / `EN` | `[ ] Tunggu detail` |
| **2. Seksi Formulir Kontak** | Judul Formulir (`Formulir Kontak`), Pesan konfirmasi setelah berhasil kirim (`Terima kasih...`), Label tombol kirim | `ID` / `EN` | `[ ] Tunggu detail` |
| **3. SEO Metadata** | Meta Title & Meta Description khusus Kontak | `ID` / `EN` | `[ ] Tunggu detail` |

---

## 3. Arsitektur Teknis & Alur Data (Standar Proyek YATA)

```text
[Payload Postgres Globals: home-page, about-page, what-we-do-page, news-page, contact-page]
                                 │
                                 ▼ (Payload Local API: payload.findGlobal({ slug, locale, fallbackLocale: 'id', depth: 1 }))
                  [src/lib/payload-queries.ts — React.cache()]
                    • getHomePageContent(locale)
                    • getAboutPageContent(locale)
                    • getWhatWeDoPageContent(locale)
                    • getNewsPageContent(locale)
                    • getContactPageContent(locale)
                    • Fallback penuh ke ID_DICTIONARY / EN_DICTIONARY & /images/* jika field kosong
                                 │
                                 ▼ (Server Components — 0 fetch REST / 0 GraphQL)
      [src/app/(frontend)/[locale]/** + generateMetadata()]
        • afterChange hook tiap Global otomatis revalidatePath('/', '/en', dll)
```

---

## 4. Rencana Tahapan Eksekusi (Setelah Detail dari User Diterima)

1. **Phase 1 — Skema Globals & Navigasi Admin**
   - Membuat 5 global (`HomePage.ts`, `AboutPage.ts`, `WhatWeDoPage.ts`, `NewsPage.ts`, `ContactPage.ts`) persis sesuai daftar field yang disepakati user, masing-masing dilengkapi `AdminLocaleBanner` (`ID`/`EN`) dan susunan Tab bersih.
   - Menambahkan grup menu **`Halaman Utama`** di `AdminNav.tsx` & pintasan cepat di `AdminDashboardClient.tsx`.
2. **Phase 2 — Codegen, Seeder Dwibahasa & Migrasi Postgres**
   - `npm run generate:types` & `npm run generate:importmap`.
   - Memperluas `src/lib/payload-seed.ts` agar copy & konfigurasi awal (`ID` & `EN`) otomatis terisi saat admin membuka CMS.
   - Membuat migrasi Postgres resmi via `npm run payload -- migrate:create add_main_pages_globals` agar aman untuk staging VPS.
3. **Phase 3 — Query Layer & Fallback**
   - Membuat typed mapper + `React.cache()` di `src/lib/payload-queries.ts`.
4. **Phase 4 — Integrasi Frontend 5 Halaman + SEO Metadata**
   - Menyambungkan props dinamis ke tiap section component dan `generateMetadata()` tanpa mengubah tata letak visual yang sudah slicing.
5. **Phase 5 — Verifikasi QA**
   - `npx tsc --noEmit`, `npm run test:int`, `npm run build`, dan Playwright E2E (`admin.e2e.spec.ts` + `frontend.e2e.spec.ts`).
