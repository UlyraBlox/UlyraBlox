# UlyraBlox

Web pencari ID musik Roblox dari Creator Store: cari lagu, dengarkan preview,
jelajahi berdasarkan tema, simpan favorit, salin ID sekali ketuk, dan lihat
Top 100 lagu paling banyak di-like. Tersedia dalam 8 bahasa.

## Cara deploy (GitHub → Vercel)

### 1. Buat repo di GitHub
1. Buka [github.com](https://github.com), login.
2. Pencet tombol **+** di kanan atas → **New repository**.
3. Nama repo: `ulyrablox`. Pilih **Public**. Jangan centang README/gitignore
   (sudah ada di project ini). Pencet **Create repository**.

### 2. Upload file project
1. Di halaman repo yang baru dibuat, pencet **uploading an existing file**
   (atau **Add file → Upload files**).
2. Upload **semua isi** project ini (bukan foldernya): `index.html`,
   `style.css`, `app.js`, `logo.png`, `package.json`, `vercel.json`,
   `README.md`, `.gitignore`, dan folder `api/` beserta isinya.
   - Dari HP: ekstrak dulu file zip-nya, lalu pilih semua file saat upload.
     Folder `api` harus ikut ter-upload sebagai folder.
3. Pencet **Commit changes**.

### 3. Import ke Vercel
1. Buka [vercel.com](https://vercel.com), login pakai akun GitHub.
2. Pencet **Add New… → Project**.
3. Pilih repo `ulyrablox` → **Import**.
4. Framework Preset biarkan **Other**. Tidak perlu ubah apa-apa.
5. Pencet **Deploy**. Tunggu sampai selesai, web kamu online dan dapat link
   seperti `ulyrablox.vercel.app`.

### 4. Sambungkan database like (Upstash Redis, gratis)
Like dan Top 100 butuh database supaya angka like sama untuk semua orang.

1. Di Vercel, buka project `ulyrablox` → tab **Storage**.
2. Pencet **Create Database** / **Browse Marketplace** → pilih
   **Upstash Redis** → buat yang paket **Free**.
3. Saat diminta, sambungkan (connect) database itu ke project `ulyrablox`.
   Vercel otomatis menambahkan env `UPSTASH_REDIS_REST_URL` dan
   `UPSTASH_REDIS_REST_TOKEN` (atau `KV_REST_API_URL` / `KV_REST_API_TOKEN`).
   Kamu tidak perlu copy-paste kunci apa pun.
4. Buka tab **Deployments** → titik tiga di deployment terakhir →
   **Redeploy**, supaya env baru terbaca.

Setelah redeploy, tombol like dan tab Top 100 langsung jalan.

### 5. Taruh link di bio
Copy link Vercel kamu (misalnya `https://ulyrablox.vercel.app`) dan taruh di
bio TikTok/Instagram, sesuai video promo "link in bio".

## Catatan

- **Tanpa database pun web tetap jalan**: cari lagu, preview, favorit, dan
  salin ID berfungsi. Hanya like/Top 100 yang menampilkan pesan database
  belum tersambung.
- **Preview terkunci**: sebagian lagu dikunci Roblox untuk pengunjung yang
  belum login, jadi preview-nya tidak bisa diputar di web ini. Web akan
  menampilkannya dengan jujur plus tombol "Listen on Roblox". ID-nya tetap
  bisa disalin dan dipakai di Roblox Studio.
- **Favorit** disimpan di browser masing-masing orang (localStorage).
- **Like** anti dobel per browser; menghapus data browser membuat seseorang
  bisa like lagi. Ini wajar untuk web tanpa login.
- Setiap kamu update file di GitHub, Vercel otomatis deploy ulang.

## Struktur file

```
index.html      halaman utama
style.css       tampilan (dark + lime)
app.js          logika web + 8 bahasa
logo.png        logo kubus UB (juga favicon)
api/search.js   proxy pencarian Creator Store (API Roblox tidak ada CORS)
api/preview.js  resolve URL preview audio + deteksi lagu terkunci
api/like.js     like/unlike + hitungan like (Upstash Redis)
api/top.js      Top 100 paling banyak di-like
api/_redis.js   helper koneksi Upstash Redis
```
