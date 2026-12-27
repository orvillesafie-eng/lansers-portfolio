# Gunakan `config.js` Statis Alih-Alih `fetch('config.json')` atau CMS

Portofolio ini perlu mudah dikustomisasi sendiri oleh pemiliknya (ganti gambar, video lokal, paket harga, serta Email/WhatsApp/Discord) tanpa harus menjalankan server build atau mengelola backend. Kami memilih satu file konfigurasi `config.js` yang dimuat langsung via tag `<script>` (menyimpan objek konfigurasi global) bersama folder `assets/images/` dan `assets/videos/`.

## Considered Options

- **`fetch('config.json')`**: Ditolak karena browser memblokir `fetch` ke file lokal saat halaman dibuka langsung lewat protokol `file://` (aturan CORS), sehingga pemilik tidak bisa sekadar klik ganda `index.html` untuk melihat perubahan.
- **Single-file HTML monolitik**: Ditolak karena mencampur data konten dengan ribuan baris CSS/JS membuat proses edit manual lebih rawan salah ketik.
- **Framework SPA (React/Vite) atau CMS**: Ditolak karena menambah langkah build/hosting yang tidak perlu untuk portofolio statis.

## Consequences

- Pemilik dapat membuka `index.html` langsung secara offline (`file://`) maupun mengunggah folder apa adanya ke GitHub Pages, Netlify, atau Vercel tanpa konfigurasi tambahan.
- Perubahan konten hanya perlu dilakukan di `config.js` dan penempatan file media di `assets/`.
