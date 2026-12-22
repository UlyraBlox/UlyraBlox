# UlyraBlox

Web pencari ID musik Roblox dari Creator Store: cari lagu, dengarkan preview,
jelajahi berdasarkan tema, simpan favorit ke folder playlist, dan salin ID
sekali ketuk. Tersedia dalam 8 bahasa. Tidak butuh database.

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

Selesai — tidak ada database yang perlu disambungkan. Favorit dan folder
playlist tersimpan di browser masing-masing pengguna (localStorage).
