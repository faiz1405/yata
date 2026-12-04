# YATA Dual Language (ID / EN) Implementation Plan

- **Status**: Implemented & Verified Locally (Ready for Staging Rollout)
- **Target Languages**: Bahasa Indonesia (`id`, default) & English (`en`)
- **Stack**: Next.js `16.4.5` App Router (`src/proxy.ts` + `[locale]`), Payload CMS `3.93.0` Native Localization (`@payloadcms/db-postgres`), Tailwind v4, Motion.dev
- **Active Skills**: [`yata-cms-feature`](../../.agents/skills/yata-cms-feature/SKILL.md), [`yata-frontend-ui`](../../.agents/skills/yata-frontend-ui/SKILL.md), [`yata-responsive-design`](../../.agents/skills/yata-responsive-design/SKILL.md), [`yata-semantic-seo`](../../.agents/skills/yata-semantic-seo/SKILL.md), [`yata-qa-verify`](../../.agents/skills/yata-qa-verify/SKILL.md)

---

## 1. Keputusan Arsitektur Utama

### A. Strategi URL & Routing (Next.js 16 `src/proxy.ts`)
- **Rekomendasi: Prefix-as-Needed (`id` tanpa prefix, `en` dengan prefix `/en`)**
  - Bahasa Indonesia (`id`, default): `/`, `/about`, `/what-we-do`, `/news-stories`, `/news-stories/[slug]`, `/contact`
  - English (`en`): `/en`, `/en/about`, `/en/what-we-do`, `/en/news-stories`, `/en/news-stories/[slug]`, `/en/contact`
- **Alasan memilih pola ini:**
  1. **100% Backward-Compatible**: URL lama tetap bekerja tanpa mengubah tautan yang sudah dibagikan ke client.
  2. **Isolasi Aman dengan Payload CMS**: `src/proxy.ts` mengecualikan `/admin`, `/api`, `/_next`, `/images`, `/favicon.svg`, `/icon.svg`, `/robots.txt`, `/sitemap.xml` sehingga Admin Panel & API Payload tidak terdampak.
  3. **Bebas Duplikasi SEO**: Permintaan ke `/id` atau `/id/*` di-redirect permanen (`308`) ke path tanpa `/id`, sedangkan path non-prefix di-rewrite secara internal (`NextResponse.rewrite`) ke route group `src/app/(frontend)/[locale]/...` dengan `locale = 'id'`.
  4. **Zero Library Bloat**: Mengikuti pola resmi Next.js 16 (`node_modules/next/dist/docs/01-app/02-guides/internationalization.md`) dengan dictionary TypeScript typed (`id.ts` & `en.ts`) yang hanya berjalan di server untuk Server Components.
  - *(Alternatif jika client ingin prefix eksplisit `/id/...` dan `/en/...`: cukup ganti `NextResponse.rewrite` di `src/proxy.ts` menjadi `NextResponse.redirect` ke `/id/...` tanpa mengubah struktur `[locale]`.)*

### B. Strategi Konten: CMS Localized vs UI Dictionary
1. **Konten Dinamis (Payload CMS Native Localization)** — dikelola admin langsung dari `/admin` dengan tombol ganti bahasa bawaan Payload (`defaultLocale: 'id'`, `fallback: true`):
   - `Programs`: `titleLine1`, `titleLine2`, `description`, `bullets`, `imageAlt` (`localized: true`). Field non-localized: `slug`, `sortOrder`, `showOnHomepage`, `tone`, `tilt`, `row`, gambar.
   - `Stories`: `title`, `excerpt`, `date`, `authorRole`, `durationOrReadTime`, `imageAlt`, `content` (Lexical), `references` (`localized: true`). Field non-localized: `slug` (agar perpindahan bahasa di detail artikel tidak pernah 404), `status`, `category`, `shortDate`, `isoDate`, `author`, gambar, `youtubeUrl`.
   - `TeamMembers`: `role` (`localized: true`). Field non-localized: `name`, `sortOrder`, foto.
   - `SiteSettings` (Global): `tagline`, `addressCity`, `jbcSection.jbcDescription` (`localized: true`). Field non-localized: nama organisasi, alamat jalan, nomor telepon, email, URL JBC.
   - `Media`: `alt` (`localized: true`).
   - `ContactSubmissions` & `Users`: tetap **non-localized** (opsional tambah field `locale` pada `ContactSubmissions` untuk mengetahui bahasa form yang dipakai pengirim).
2. **Teks Statis UI (Typed Dictionary `src/i18n/dictionaries/`)**:
   - Navigasi header/footer, skip-to-content, judul & subjudul hero/section (Beranda, Tentang Kami, Sejarah, 6 Kartu Nilai, 3 Pilar Misi, Upaya Kami, Merchandise, Filter Berita, Form Kontak, pesan validasi Server Action, 404, serta metadata SEO default).

---

## 2. Peta Perubahan File & Route

| Area | File Baru / Diubah | Peran |
| :--- | :--- | :--- |
| **i18n Core** | `src/i18n/config.ts`, `src/i18n/types.ts`, `src/i18n/dictionaries/id.ts`, `src/i18n/dictionaries/en.ts`, `src/i18n/get-dictionary.ts` | Definisi `Locale` (`'id' \| 'en'`), helper path `localizePath()`/`stripLocalePrefix()`, serta kamus teks lengkap ID & EN yang type-safe. |
| **Next.js 16 Routing** | `src/proxy.ts` | Rewrite path default ke `/id/...`, pass-through `/en/...`, redirect `/id/...` -> `/...`, lewati `/admin`, `/api`, dan file statis. |
| **Frontend App Router** | `src/app/(frontend)/[locale]/layout.tsx`, `page.tsx`, `about/page.tsx`, `what-we-do/page.tsx`, `news-stories/page.tsx`, `news-stories/[slug]/page.tsx`, `contact/page.tsx` | Memindahkan route `(frontend)` ke segmen dinamis `[locale]`, `generateStaticParams` (`id`, `en`), dan `<html lang={locale}>`. |
| **Payload Config & Schemas** | `src/payload.config.ts`, `src/collections/{Programs,Stories,TeamMembers,Media,ContactSubmissions}.ts`, `src/globals/SiteSettings.ts` | Aktivasi `localization`, `localized: true`, dan update `safeRevalidatePaths` agar merevalidasi path ID & EN sekaligus. |
| **Queries, Seed & Fallback** | `src/lib/payload-queries.ts`, `src/lib/payload-seed.ts`, `src/data/yata-data.ts`, `src/app/(frontend)/contact/actions.ts` | Query Local API dengan `locale` + `fallbackLocale: 'id'`, seed bilingual ID + EN, fallback static data bilingual (agar preview statis Vercel tetap jalan di 2 bahasa), dan pesan validasi form sesuai bahasa. |
| **UI Switcher & Sections** | `src/components/frontend/ui/language-switcher.tsx`, `SiteHeader`, `SiteFooter`, dan 14 komponen di `src/components/frontend/sections/` | Tombol ganti bahasa `ID \| EN` di header desktop + drawer mobile, serta injeksi copy dictionary ke seluruh section. |
| **SEO & Sitemap** | `src/lib/seo.ts`, `src/app/sitemap.ts` | `hreflang` (`id`, `en`, `x-default`), `openGraph.locale` (`id_ID` / `en_US`), JSON-LD `inLanguage`, serta tetap mematuhi `NEXT_PUBLIC_ALLOW_INDEXING`. |
| **DB Migration & Tests** | `src/migrations/<timestamp>_add_localization_id_en.ts`, `src/payload-types.ts`, `tests/e2e/frontend.e2e.spec.ts`, `tests/e2e/admin.e2e.spec.ts`, `tests/int/api.int.spec.ts` | Migrasi aman Postgres (`*_locales` + preservasi data `id` existing) dan pengujian E2E + integrasi untuk kedua bahasa. |

---

## 3. Phased Implementation Roadmap Checklist

### Phase 1 — i18n Foundation & Payload CMS Localization Schema (`[Carbon]` / `[Neon]`)
- [x] `[Carbon]` Buat `src/i18n/config.ts` (`SUPPORTED_LOCALES`, `DEFAULT_LOCALE`, `Locale`, `isLocale`, `localizePath`, `stripLocalePrefix`) dan `src/i18n/types.ts` (`YataDictionary`)
- [x] `[Neon]` Konfigurasi `localization` (`id` default, `en`, `fallback: true`) di `src/payload.config.ts`
- [x] `[Neon]` Tambahkan `localized: true` pada field tekstual di `Programs.ts`, `Stories.ts`, `TeamMembers.ts`, `Media.ts`, dan `SiteSettings.ts`
- [x] `[Neon]` Perbarui `afterChange` / `afterDelete` hooks pada seluruh collection & global agar `safeRevalidatePaths` merevalidasi rute `/` & `/en` secara serentak
- [x] `[Neon]` Jalankan `npm run generate:types` untuk memperbarui `src/payload-types.ts`
- [x] `[Carbon]` Buat migrasi Postgres `npm run payload -- migrate:create add_localization_id_en` dan verifikasi script migrasi menyalin data `id` lama ke tabel `*_locales` tanpa kehilangan data di VPS staging

### Phase 2 — Bilingual Data Layer, Dictionaries & Seeding (`[Neon]`)
- [x] `[Neon]` Buat `src/i18n/dictionaries/id.ts` (ekstrak seluruh copy Bahasa Indonesia yang ada sekarang) dan `src/i18n/dictionaries/en.ts` (terjemahan English editorial yang natural dan akurat)
- [x] `[Neon]` Tambahkan fallback static data English di `src/data/yata-data.ts` (untuk 5 Program, 4 Pengurus, artikel SIGAB Bantul, dan `SiteSettings`) agar preview statis tanpa DB (Vercel) tetap berfungsi pada `/en`
- [x] `[Neon]` Perbarui semua fungsi di `src/lib/payload-queries.ts` untuk menerima `locale: Locale = 'id'` dan meneruskan `{ locale, fallbackLocale: 'id' }` ke Payload Local API (`React.cache` tetap aktif per `(locale, ...)` argumen)
- [x] `[Neon]` Perbarui `src/lib/payload-seed.ts` dan `seedInitialYataDataAction` agar mengisi data awal `locale: 'id'` sekaligus `locale: 'en'` (dan dukung pengisian `en` untuk dokumen yang sudah ter-seed sebelumnya)
- [x] `[Neon]` Perbarui Server Action `src/app/(frontend)/contact/actions.ts` agar menerima `locale` untuk pesan validasi ID/EN (dan opsional menyimpan `locale` ke `ContactSubmissions`)

### Phase 3 — Next.js 16 Routing (`src/proxy.ts` & `[locale]`) (`[Carbon]` / `[Neon]`)
- [x] `[Carbon]` Implementasikan `src/proxy.ts` (`proxy(request)` + `config.matcher`) untuk:
  - Mengecualikan `/admin`, `/api`, `/_next`, `/images`, `/favicon.svg`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`
  - Redirect `308` dari `/id` & `/id/*` ke path tanpa prefix
  - Pass-through `/en` & `/en/*`
  - Internal `NextResponse.rewrite` untuk path tanpa prefix ke `/id/*`
- [x] `[Neon]` Pindahkan route publik ke `src/app/(frontend)/[locale]/` (`layout.tsx`, `page.tsx`, `about/page.tsx`, `what-we-do/page.tsx`, `news-stories/page.tsx`, `news-stories/[slug]/page.tsx`, `contact/page.tsx`)
- [x] `[Neon]` Tambahkan `generateStaticParams` (`[{ locale: 'id' }, { locale: 'en' }]`), validasi `isLocale(locale)` + `notFound()`, dan `<html lang={locale}>` di `src/app/(frontend)/[locale]/layout.tsx`
- [x] `[Neon]` Pastikan seluruh `<Link href>` internal menggunakan `localizePath(href, locale)` sehingga navigasi antar halaman tetap berada pada bahasa yang dipilih pengunjung

### Phase 4 — Language Switcher UI & Section Internationalization (`[Neon]`)
- [x] `[Neon]` Buat `src/components/frontend/ui/language-switcher.tsx` (`ID | EN` segmented pill toggle dengan target sentuh `min-h-11`, `aria-label`, `aria-current='true'`, dan mempertahankan path/query saat berpindah bahasa)
- [x] `[Neon]` Integrasikan `LanguageSwitcher` ke `SiteHeader` (desktop di sebelah CTA `Hubungi Kami` / `Contact Us` dengan kontras adaptif light/dark/scrolled, serta di dalam Mobile Drawer) dan perbarui label tautan di `SiteFooter`
- [x] `[Neon]` Refactor 14 komponen di `src/components/frontend/sections/` + `JbcPartnerSection` + `YataNewsCard` agar menerima teks dari `YataDictionary` (nol teks hardcoded Bahasa Indonesia yang tertinggal di mode `/en`)
- [x] `[Neon]` Periksa tata letak `AdminHeaderLocale.tsx` di `/admin` berdampingan dengan pemilih bahasa bawaan Payload CMS agar tidak tumpang tindih di desktop maupun tablet

### Phase 5 — Multilingual SEO, `hreflang` & Structured Data (`[Neon]`)
- [x] `[Neon]` Perbarui `src/lib/seo.ts`:
  - `buildPageMetadata` menerima `locale` dan memancarkan `alternates.canonical`, `alternates.languages` (`id`, `en`, `x-default`), `openGraph.locale` (`id_ID` / `en_US`), dan `openGraph.alternateLocale`
  - Seluruh builder JSON-LD (`buildOrganizationGraph`, `buildAboutPageSchema`, `buildWhatWeDoSchema`, `buildNewsListSchema`, `buildStorySchema`, `buildContactPageSchema`) menyertakan `inLanguage` dan breadcrumb sesuai `locale`
- [x] `[Neon]` Perbarui `src/app/sitemap.ts` agar saat `NEXT_PUBLIC_ALLOW_INDEXING=true`, setiap rute mencakup versi `id` & `en` beserta `alternates.languages` (tetap mengembalikan `[]` saat mode preview `noindex`)

### Phase 6 — QA, Multi-Viewport Verification & Staging Rollout (`[Hydrogen]` / `[Carbon]`)
- [x] `[Hydrogen]` Jalankan `npx tsc --noEmit`, `npm run test:int` (tambah tes query Local API `locale: 'id'` & `locale: 'en'`), dan `npm run build` (verifikasi SSG untuk seluruh rute `id` dan `en`)
- [x] `[Hydrogen]` Perbarui `tests/e2e/frontend.e2e.spec.ts` untuk memverifikasi:
  - Semua rute `/...` (`lang='id'`) dan `/en/...` (`lang='en'`) merender heading sesuai bahasa
  - Klik `LanguageSwitcher` berpindah dari `/` -> `/en` dan `/about` -> `/en/about` serta sebaliknya
  - Nol horizontal overflow pada 5 viewport (`375px`, `430px`, `768px`, `1024px`, `1440px`) dengan `LanguageSwitcher` aktif
- [x] `[Hydrogen]` Jalankan `tests/e2e/admin.e2e.spec.ts` untuk memastikan panel admin + tombol **Keluar** + Payload locale switcher bekerja mulus
- [ ] `[Carbon]` Deploy ke VPS staging (`git pull` / image build + `PAYLOAD_AUTO_MIGRATE=true`), verifikasi migrasi `*_locales` berhasil tanpa kehilangan data existing

---

## 4. Hal yang Perlu Dikonfirmasi Sebelum Eksekusi

1. **Format URL Bahasa Indonesia (Default):**
   - **Opsi A (Direkomendasikan):** `/` untuk Indonesia, `/en` untuk English (URL lama tetap bersih tanpa `/id`).
   - **Opsi B:** `/id` untuk Indonesia dan `/en` untuk English (keduanya eksplisit memakai prefix).
2. **Sumber Copy Bahasa Inggris:**
   - Apakah copy English untuk halaman statis (Sejarah, Nilai, Misi, Program, UI) dan artikel bawaan boleh saya susun terjemahan editorialnya dulu sebagai baseline (nantinya bisa langsung diedit client lewat `/admin`), atau client sudah punya dokumen copy English tersendiri?
3. **Deteksi Bahasa Otomatis Browser (`Accept-Language`):**
   - Disarankan **default selalu Indonesia (`id`)** saat pertama masuk `/` kecuali user menekan tombol `EN` (agar pengunjung Indonesia yang browser-nya berbahasa Inggris tidak tiba-tiba dialihkan ke `/en`), atau ingin auto-redirect mengikuti bahasa browser?
