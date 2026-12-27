# Portofolio Video Editor (Short-Form 9:16)

Website portofolio statis modular — cukup buka `index.html` di browser atau upload langsung ke GitHub Pages / Netlify / Vercel tanpa proses build.

## Cara Custom Sendiri (3 Langkah)

1. **Ganti data teks, harga & kontak**
   Buka file `config.js` di editor teks (Notepad / VS Code):
   - Ubah `brand.name` dengan nama atau studio pribadimu.
   - Ubah `contact.email`, `contact.whatsapp.number` (format `628...`), dan `contact.discord.username` (opsional isi `inviteUrl` jika punya link server/profil).
   - Sesuaikan paket harga di bagian `services.plans` kapan saja.

2. **Ganti gambar sesuai keinginanmu**
   Timpa file gambar yang ada di folder `assets/images/` (atau tambahkan gambar baru lalu sesuaikan nama filenya di `config.js`):
   - `assets/images/hero.jpg` — Background utama Hero (di belakang tulisan `PORTOFOLIO`)
   - `assets/images/about.jpg` — Foto potret 3:4 di section Tentang
   - `assets/images/contact.jpg` — Background section Kontak
   - `assets/images/reel-1.jpg` s.d. `reel-6.jpg` — Thumbnail/poster vertikal 9:16 sebelum video dimuat

3. **Tambahkan video hasil editing kamu sendiri**
   Taruh file video vertikal 9:16 (`.mp4` atau `.webm`) di folder `assets/videos/` dengan nama:
   - `short-1.mp4`
   - `short-2.mp4`
   - `short-3.mp4`
   - `short-4.mp4`
   - `short-5.mp4`
   - `short-6.mp4`
   Ingin menambah lebih dari 6 video? Cukup salin satu blok objek di array `preview.videos` pada `config.js`.
