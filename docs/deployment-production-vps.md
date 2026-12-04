# Panduan Deployment Production VPS — YATA Website & Payload CMS

> **⚠️ Belum sesuai dengan `docker-compose.yml` saat ini.** Runbook ini ditulis untuk compose lama (service `postgres` dan volume `pgdata`/`media_uploads` di compose, build image di VPS). Compose sekarang khusus staging: image `ghcr.io/faiz1405/yata:staging` dari GitHub Actions, Postgres eksternal lewat network `yata_network`, dan media di folder `./media`. Untuk staging, ikuti [deployment-staging-vps.md](deployment-staging-vps.md). Runbook ini perlu ditulis ulang saat pipeline production disiapkan.

Panduan ini adalah runbook lengkap untuk men-deploy aplikasi **YATA (Next.js 16 + Payload CMS 3.93 + PostgreSQL 16)** ke **VPS Production baru** menggunakan **Docker Compose** dan **Caddy** (reverse proxy + SSL HTTPS otomatis).

---

## 1. Prasyarat & Spesifikasi Minimum

| Komponen | Rekomendasi Minimum | Catatan |
| --- | --- | --- |
| **CPU & RAM** | 2 vCPU, 4 GB RAM | RAM 2 GB rawan *Out of Memory* saat `docker compose build` (`next build`). |
| **Storage** | 60 GB SSD/NVMe | Untuk OS, Docker image layers, database Postgres, dan upload media. |
| **OS** | Ubuntu 24.04 LTS (atau 22.04 LTS) | Semua perintah di dokumen ini ditulis untuk Ubuntu/Debian. |
| **Swap** | 2 GB | Jika belum tersedia bawaan VPS, aktifkan di Langkah 2. |
| **Domain** | Domain resmi production (misal `yata.or.id`) | Ganti semua placeholder `DOMAIN_PRODUCTION` di panduan ini. |
| **Firewall Cloud** | TCP `22`, `80`, `443` terbuka | **Jangan** buka port `3000` atau `5432` ke publik (`0.0.0.0/0`). |

### Arsitektur Production

```text
Internet (HTTPS :443 / HTTP :80)
        │
        ▼
  Caddy Reverse Proxy (Host Ubuntu)
  - Let's Encrypt SSL otomatis
  - Redirect www -> apex & HTTP -> HTTPS
  - Kompresi gzip / zstd
        │  reverse_proxy 127.0.0.1:3000
        ▼
  Container: web (Next.js 16 standalone + Payload CMS 3.93)
  - Volume: media_uploads -> /app/media
        │  Internal Docker Network (postgres:5432)
        ▼
  Container: postgres (postgres:16-alpine)
  - Volume: pgdata -> /var/lib/postgresql/data
```

---

## 2. Langkah 1 — Konfigurasi DNS Domain Production

Di panel DNS registrar (atau Cloudflare), tambahkan record berikut menuju **IP publik VPS Production baru**:

| Type | Name / Host | Value | TTL |
| --- | --- | --- | --- |
| `A` | `@` | `<IP_VPS_PRODUCTION>` | `300` – `3600` |
| `A` | `www` | `<IP_VPS_PRODUCTION>` | `300` – `3600` |

> **Catatan jika memakai Cloudflare:**
> - Saat pertama kali deploy, set status proxy ke **DNS Only (awan abu-abu)** dulu agar Caddy dapat menerbitkan sertifikat SSL Let's Encrypt dengan lancar.
> - Setelah `https://DOMAIN_PRODUCTION` aktif dan hijau, jika ingin mengaktifkan proxy Cloudflare (awan oranye), pastikan **SSL/TLS encryption mode** di Cloudflare diset ke **Full (strict)**.

Cek apakah DNS sudah mengarah ke IP VPS baru:

```bash
nslookup DOMAIN_PRODUCTION
```

---

## 3. Langkah 2 — Setup Awal & Hardening VPS Baru

Login ke VPS baru dari terminal lokal:

```powershell
ssh ubuntu@<IP_VPS_PRODUCTION>
```

Masuk ke shell root sekali saja agar semua perintah sistem berjalan tanpa error izin:

```bash
sudo -i
```

### 2.1 Cek OS, RAM, dan Swap

```bash
cat /etc/os-release | head -n 4
free -h
```

Jika baris `Swap` masih `0B`, tambahkan swap 2 GB (jika sudah ada ~2 GB, lewati bagian ini):

```bash
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
free -h
```

### 2.2 Install Git, Docker Engine & Docker Compose

```bash
apt update && apt upgrade -y
apt install -y git curl ca-certificates
curl -fsSL https://get.docker.com | sh
docker --version && docker compose version
```

### 2.3 Install Caddy (Reverse Proxy + HTTPS Otomatis)

```bash
apt install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list
apt update && apt install -y caddy
caddy version
```

### 2.4 Aktifkan Firewall UFW

```bash
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
ufw status
```

> **Wajib dicek:** Pastikan menu **Firewall / Security Group** di dashboard provider VPS juga membuka TCP port `22`, `80`, dan `443`. Tanpa port `80` dan `443` terbuka di firewall provider, SSL Let's Encrypt di Caddy tidak dapat diverifikasi.

### 2.5 Opsional: Hardening Tambahan untuk Production

1. **Aktifkan update keamanan otomatis Ubuntu:**
   ```bash
   apt install -y unattended-upgrades
   dpkg-reconfigure -plow unattended-upgrades
   ```
2. **Pasang `fail2ban` untuk melindungi SSH dari brute-force:**
   ```bash
   apt install -y fail2ban
   systemctl enable --now fail2ban
   ```
3. **Gunakan SSH Key** untuk login dan (setelah yakin login SSH key berhasil) nonaktifkan `PasswordAuthentication` di `/etc/ssh/sshd_config`.

---

## 4. Langkah 3 — Clone Repo & Buat `.env` Production

```bash
mkdir -p /opt/apps && cd /opt/apps
git clone https://github.com/faiz1405/yata.git
cd yata
```

*(Jika repo bersifat **private**, gunakan **GitHub Personal Access Token (PAT)** saat diminta password atau pasang **SSH Deploy Key** read-only di GitHub repo.)*

Buat file `.env` baru khusus production (**jangan menyalin `PAYLOAD_SECRET` atau `POSTGRES_PASSWORD` dari staging**). Ganti `DOMAIN_PRODUCTION` dengan domain asli tanpa tanda `/` di akhir:

```bash
cat <<EOF > .env
PAYLOAD_SECRET=$(openssl rand -hex 32)
NEXT_PUBLIC_SITE_URL=https://DOMAIN_PRODUCTION
NEXT_PUBLIC_ALLOW_INDEXING=true
POSTGRES_USER=yata
POSTGRES_PASSWORD=$(openssl rand -hex 16)
POSTGRES_DB=yata
PAYLOAD_AUTO_MIGRATE=true
APP_BIND_HOST=127.0.0.1
APP_PORT=3000
EOF
chmod 600 .env
```

> **Catatan penting variabel `.env`:**
> - `NEXT_PUBLIC_SITE_URL` dibaca saat proses `docker compose build` (`Dockerfile` meneruskannya lewat `ARG NEXT_PUBLIC_SITE_URL`) dan saat runtime untuk canonical URL, Open Graph, dan `/sitemap.xml`. Jika suatu saat domain berubah, ubah `.env` lalu jalankan ulang `docker compose up -d --build`.
> - `NEXT_PUBLIC_ALLOW_INDEXING=true` wajib diset di production agar `<meta name="robots">` berubah menjadi `index, follow`, `/robots.txt` mengizinkan crawl publik (selain `/admin` dan `/api`), dan header `X-Robots-Tag: noindex` dinonaktifkan. Secara default nilainya `false` agar preview/staging tidak diindeks Google.
> - `POSTGRES_PASSWORD` harus **alfanumerik saja** (tanpa `@`, `:`, `/`, `#`, `%`) karena disisipkan langsung ke URI `DATABASE_URL` di `docker-compose.yml`.
> - `APP_BIND_HOST=127.0.0.1` memastikan port `3000` hanya bisa diakses oleh Caddy dari dalam VPS (tidak terbuka langsung ke internet melewati UFW).

---

## 5. Langkah 4 — Build, Jalankan Container & Aktifkan HTTPS

### 4.1 Build & Start Docker Compose

```bash
cd /opt/apps/yata
docker compose up -d --build
```

Verifikasi container berjalan dan aplikasi merespons `200 OK`:

```bash
docker compose ps
docker compose logs --tail=40 web
curl -I http://127.0.0.1:3000
```

### 4.2 Konfigurasi Caddyfile Production

Ganti `DOMAIN_PRODUCTION` dengan domain asli (contoh `yata.or.id`):

```bash
cat <<'EOF' > /etc/caddy/Caddyfile
www.DOMAIN_PRODUCTION {
    redir https://DOMAIN_PRODUCTION{uri} permanent
}

DOMAIN_PRODUCTION {
    encode gzip zstd

    header {
        X-Content-Type-Options nosniff
        X-Frame-Options SAMEORIGIN
        Referrer-Policy strict-origin-when-cross-origin
    }

    reverse_proxy 127.0.0.1:3000
}
EOF
```

Validasi konfigurasi dan reload Caddy:

```bash
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
systemctl status caddy --no-pager
```

*(Jika memakai subdomain saja tanpa `www`, cukup hapus blok `www.DOMAIN_PRODUCTION { ... }` di atas.)*

---

## 6. Langkah 5 — Inisialisasi Admin & Data (Pilih Opsi A atau B)

### Opsi A — Mulai Bersih di VPS Production (Disarankan Jika Konten Staging Hanya Dummy)
1. Buka `https://DOMAIN_PRODUCTION/admin`.
2. Daftarkan akun admin pertama dengan email dan password production yang kuat.
3. Setelah masuk Dashboard Admin, klik tombol **Isi Data Awal** untuk mengisi data awal Program, Tim, Berita, dan Pengaturan Situs.
4. Lakukan penyuntingan konten final melalui panel `/admin`.

### Opsi B — Migrasi Database & Media dari VPS Staging ke VPS Production
Gunakan opsi ini jika client sudah mengedit artikel, program, tim, atau mengunggah foto di VPS staging dan ingin memindahkannya persis ke VPS production.

**1. Di VPS STAGING** (export database & folder media):
```bash
cd /opt/apps/yata
source .env

# Dump database PostgreSQL
docker compose exec -T postgres pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists > /tmp/yata_staging.sql

# Cek nama volume media aktual (biasanya yata_media_uploads)
docker volume ls | grep media_uploads

# Arsipkan volume media (ganti nama volume jika berbeda)
docker run --rm -v yata_media_uploads:/data -v /tmp:/backup alpine tar czf /backup/yata_media.tar.gz -C /data .
```

**2. Salin file backup dari VPS Staging ke VPS Production** (jalankan dari komputer lokal atau antar VPS via `scp`):
```bash
scp /tmp/yata_staging.sql /tmp/yata_media.tar.gz ubuntu@<IP_VPS_PRODUCTION>:/tmp/
```

**3. Di VPS PRODUCTION** (restore database & media):
```bash
cd /opt/apps/yata
source .env

# Hentikan sementara container web agar tidak ada transaksi saat restore
docker compose stop web

# Restore database PostgreSQL
cat /tmp/yata_staging.sql | docker compose exec -T postgres psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"

# Restore volume media_uploads (cek nama volume dengan `docker volume ls | grep media_uploads`)
docker run --rm -v yata_media_uploads:/data -v /tmp:/backup alpine sh -c "rm -rf /data/* && tar xzf /backup/yata_media.tar.gz -C /data && chown -R 1001:1001 /data"

# Jalankan kembali web & hapus file sementara
docker compose start web
rm -f /tmp/yata_staging.sql /tmp/yata_media.tar.gz
```

*(Catatan: UID/GID `1001:1001` sesuai user `nextjs:nodejs` di `Dockerfile` agar aplikasi dapat membaca dan menulis file di `/app/media`.)*

---

## 7. Operasional Rutin Production (Day-2 Operations)

### 7.1 Deploy Update Kode Terbaru dari GitHub

```bash
cd /opt/apps/yata
git pull origin main
docker compose up -d --build
docker image prune -f
docker compose ps
```

### 7.2 Backup Otomatis Harian (PostgreSQL + Media)

Buat folder backup dan script `/opt/scripts/backup-yata.sh`:

```bash
mkdir -p /opt/backups/yata /opt/scripts

cat <<'EOF' > /opt/scripts/backup-yata.sh
#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="/opt/backups/yata"
APP_DIR="/opt/apps/yata"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
RETENTION_DAYS=14

cd "$APP_DIR"
set -a
source .env
set +a

# 1. Backup PostgreSQL (compressed)
docker compose exec -T postgres pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" | gzip > "$BACKUP_DIR/db_${TIMESTAMP}.sql.gz"

# 2. Backup Media Uploads
MEDIA_VOLUME="$(docker volume ls --format '{{.Name}}' | grep 'media_uploads$' | head -n 1)"
if [ -n "$MEDIA_VOLUME" ]; then
  docker run --rm -v "$MEDIA_VOLUME":/data -v "$BACKUP_DIR":/backup alpine tar czf "/backup/media_${TIMESTAMP}.tar.gz" -C /data .
fi

# 3. Hapus backup lebih lama dari 14 hari
find "$BACKUP_DIR" -type f -mtime +$RETENTION_DAYS -delete
EOF

chmod +x /opt/scripts/backup-yata.sh
```

Uji script secara manual sekali:

```bash
/opt/scripts/backup-yata.sh
ls -lh /opt/backups/yata
```

Jadwalkan via `crontab -e` agar jalan otomatis setiap pukul 02:00 WIB/server:

```cron
0 2 * * * /opt/scripts/backup-yata.sh >> /var/log/yata-backup.log 2>&1
```

> **Sangat disarankan untuk production:** Aktifkan juga **Automatic Snapshot** mingguan di panel VPS, atau sinkronkan `/opt/backups/yata` ke storage terpisah (misal Cloudflare R2 / S3 / Google Drive memakai `rclone`) agar data tetap aman jika disk VPS bermasalah.

### 7.3 Perintah Monitoring & Troubleshooting Cepat

```bash
# Status container
cd /opt/apps/yata && docker compose ps

# Log aplikasi & database secara real-time
docker compose logs -f --tail=100 web
docker compose logs -f --tail=50 postgres

# Log Caddy (berguna jika SSL gagal terbit)
journalctl -u caddy -n 100 --no-pager

# Cek ruang disk & pemakaian RAM
df -h
free -h
docker system df
```

**Masalah Umum & Solusinya:**
- **HTTPS / SSL tidak aktif:** Cek `nslookup DOMAIN_PRODUCTION` (harus mengarah ke IP VPS baru) dan pastikan port `80` serta `443` terbuka di Firewall panel provider VPS, lalu cek `journalctl -u caddy -n 50 --no-pager`.
- **`sitemap.xml` atau canonical masih menunjuk `localhost:3000`:** Periksa `NEXT_PUBLIC_SITE_URL` di `.env`, lalu jalankan ulang `docker compose up -d --build` (karena nilai `NEXT_PUBLIC_*` di-bundle saat build).
- **Upload foto di `/admin` gagal permission:** Pastikan kepemilikan volume `/app/media` adalah `1001:1001` (`docker compose exec -u root web chown -R 1001:1001 /app/media`).
- **Fitur lupa password / notifikasi email:** Saat ini Payload CMS belum menggunakan email adapter (email dicetak ke console log). Jika production membutuhkan pengiriman email nyata, tambahkan adapter SMTP (seperti `@payloadcms/email-nodemailer` atau Resend) di `src/payload.config.ts`.

---

## 8. Checklist Go-Live Production

- [ ] `https://DOMAIN_PRODUCTION` dan `https://www.DOMAIN_PRODUCTION` aktif dengan gembok HTTPS valid.
- [ ] `https://DOMAIN_PRODUCTION/robots.txt` mengizinkan crawl (`Allow: /`, `Disallow: /admin`, `Disallow: /api`), `https://DOMAIN_PRODUCTION/sitemap.xml` berisi daftar URL domain production, dan tidak ada meta/header `noindex` (`NEXT_PUBLIC_ALLOW_INDEXING=true`).
- [ ] Login ke `https://DOMAIN_PRODUCTION/admin` berhasil, tombol **Keluar** berfungsi normal.
- [ ] Tes unggah gambar baru di koleksi **Media & Foto** (`/admin/collections/media`) dan pastikan tampil di halaman publik.
- [ ] Tes kirim formulir di `https://DOMAIN_PRODUCTION/contact` dan pastikan data masuk ke **Pesan Kontak** (`/admin/collections/contact-submissions`).
- [ ] Port `3000` dan `5432` tidak dapat diakses langsung dari IP publik VPS.
- [ ] Cron backup harian `/opt/scripts/backup-yata.sh` aktif dan sudah diuji menghasilkan file `.sql.gz` & `.tar.gz`.
