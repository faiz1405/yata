# Panduan Deployment Staging VPS — YATA Website & Payload CMS

Runbook untuk staging `https://yata.preview-staging.my.id`, sesuai `docker-compose.yml` dan `.github/workflows/docker-image.yml` saat ini.

## Ringkasan alur

```text
push / merge ke branch pre-production
        │
        ▼
GitHub Actions (.github/workflows/docker-image.yml)
  - docker build di runner GitHub (bukan di VPS)
  - push ghcr.io/faiz1405/yata:staging dan :staging-<sha>
        │
        ▼
VPS staging (~/docker/yata)
  docker compose up -d   → pull image :staging (pull_policy: always)
        │
        ▼
Container yata_web (Next.js standalone + Payload)
  - port host ${APP_BIND_HOST:-127.0.0.1}:${APP_PORT:-3000} → 3000
  - ./media (folder di VPS) → /app/media
  - network external yata_network → Postgres (container terpisah, di luar compose ini)
  - saat boot: src/instrumentation.ts menjalankan migration Payload
```

**Kenapa tidak build di VPS:** VPS staging 1 vCPU / 2 GB RAM. `next build` memakan >1,6 GB, dan script `build` di `package.json` memakai `--max-old-space-size=8000`, sehingga build di VPS kehabisan RAM dan tampak hang.

## 1. Persiapan VPS (sekali saja)

### 1.1 Swap

VPS sudah memakai swap 4 GB dengan `vm.swappiness=10` (`/swapfile`, terdaftar di `/etc/fstab` dan `/etc/sysctl.d/99-swappiness.conf`). Cek:

```bash
free -h; swapon --show; cat /proc/sys/vm/swappiness
```

> Saat menempel perintah multi-baris ke shell interaktif, jangan pakai `set -e` atau `exit` langsung: shell login akan tertutup. Bungkus dengan `bash -c '...'`.

### 1.2 Network & Postgres

`docker-compose.yml` tidak lagi menjalankan Postgres. Container Postgres harus berada di network `yata_network`:

```bash
docker network create yata_network          # sekali, jika belum ada
docker network inspect yata_network --format '{{range .Containers}}{{.Name}} {{end}}'
```

Nama container Postgres yang muncul di daftar itu dipakai sebagai host di `DATABASE_URL`.

### 1.3 Repo, folder media & `.env`

```bash
mkdir -p ~/docker && cd ~/docker
git clone git@github.com:faiz1405/yata.git && cd yata
git checkout pre-production

mkdir -p media && chown -R 1001:1001 media   # uid/gid user nextjs di Dockerfile
```

`.env` (jangan di-commit):

```dotenv
DATABASE_URL=postgresql://<user>:<password>@<container-postgres>:5432/<db>
PAYLOAD_SECRET=<openssl rand -hex 32>
NEXT_PUBLIC_SITE_URL=https://yata.preview-staging.my.id
APP_PORT=3000
PAYLOAD_AUTO_MIGRATE=true
# YATA_IMAGE=ghcr.io/faiz1405/yata:staging   # isi tag staging-<sha> untuk rollback
```

- `DATABASE_URL` memakai **nama container Postgres**, bukan `127.0.0.1` (di dalam container, `127.0.0.1` adalah container itu sendiri).
- `NEXT_PUBLIC_SITE_URL` di `.env` dipakai saat runtime (canonical, Open Graph, `sitemap.xml`). Nilai untuk bundle client di-bake saat build di GitHub Actions: dari repo variable `NEXT_PUBLIC_SITE_URL`, default `https://yata.preview-staging.my.id`.

### 1.4 Login ke GHCR (jika package private)

```bash
echo <PAT dengan scope read:packages> | docker login ghcr.io -u faiz1405 --password-stdin
```

### 1.5 Reverse proxy

Arahkan domain staging ke `http://127.0.0.1:<APP_PORT>` (nginx di host VPS). Jika reverse proxy berjalan sebagai container di `yata_network`, gunakan `http://yata_web:3000`.

## 2. Deploy

1. Merge / push ke `pre-production`.
2. Tunggu workflow **Build & push staging Docker image** hijau di tab Actions.
3. Di VPS:

```bash
cd ~/docker/yata
git pull origin pre-production     # untuk perubahan docker-compose.yml / .env.example
docker compose up -d
docker compose logs -f web
```

Log yang diharapkan saat boot:

```text
[instrumentation] Initialising Payload and running pending migrations...
[instrumentation] Payload ready, migrations up to date.
```

Bersihkan image lama sesekali: `docker image prune -f`.

## 3. Migration database

- Migration ada di `src/migrations/` dan didaftarkan di `src/migrations/index.ts`.
- Dijalankan otomatis saat container start (`prodMigrations` di `src/payload.config.ts`, dipicu oleh `src/instrumentation.ts`) jika `PAYLOAD_AUTO_MIGRATE=true`.
- Jika migration gagal, container crash dan restart terus (`restart: unless-stopped`); lihat `docker compose logs web`.
- Setiap perubahan schema collection/global **wajib** disertai migration baru (`npm run payload -- migrate:create <nama>`) sebelum merge ke `pre-production`. Tanpa itu, schema staging tidak ikut berubah.
- Cek migration yang sudah tercatat:

```bash
docker exec -it <container-postgres> psql -U <user> -d <db> -c "select name, batch, created_at from payload_migrations;"
```

> Database yang tabelnya dibuat lewat dev push (`npm run dev`) tidak punya catatan di `payload_migrations`; migration initial akan gagal dengan `relation ... already exists` di database seperti itu.

## 4. Rollback

Setiap build menghasilkan tag `staging-<sha pendek>` (lihat GHCR atau log workflow).

```bash
# di .env
YATA_IMAGE=ghcr.io/faiz1405/yata:staging-<sha>
docker compose up -d
```

Hapus `YATA_IMAGE` dari `.env` untuk kembali ke `:staging`. Rollback image tidak membatalkan migration yang sudah jalan.

## 5. Backup

```bash
# Database
docker exec <container-postgres> pg_dump -U <user> -d <db> | gzip > ~/backups/yata_db_$(date +%Y%m%d_%H%M%S).sql.gz

# Media (folder biasa di VPS, bukan volume Docker)
tar czf ~/backups/yata_media_$(date +%Y%m%d_%H%M%S).tar.gz -C ~/docker/yata media
```

## 6. Troubleshooting

| Gejala | Penyebab / tindakan |
| --- | --- |
| `docker compose up` menampilkan `Building ...` | `docker-compose.yml` di VPS masih versi lama. `git pull origin pre-production`. |
| `manifest unknown` / `denied` saat pull | Workflow belum hijau, atau VPS belum `docker login ghcr.io`. |
| Container restart terus | Migration gagal atau `DATABASE_URL` salah. `docker compose logs --tail=80 web`. |
| Situs tampil tetapi konten CMS tidak muncul | Frontend jatuh ke data statis saat `getPayload()` gagal (`src/lib/payload-queries.ts`). Cek log & koneksi DB. |
| Upload di `/admin` gagal (permission) | `chown -R 1001:1001 ~/docker/yata/media`. |
| Canonical / sitemap menunjuk `localhost:3000` | `NEXT_PUBLIC_SITE_URL` belum diisi di `.env` VPS. |
