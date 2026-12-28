# Strategi Tipografi Cinzel + Garet dan Ticker Footer Berjalan Lambat

Kami memadukan **Cinzel** (serif kapital formal-arsitektural) untuk tipografi monumental *full-width* pada Hero (`PORTOFOLIO` + jendela diamond) dan `Prinsip Kerja` (*rubber-band* kinetik), **Playfair Display** untuk nama kru bergaya editorial pada Kartu Pengenal, serta **Garet** (bobot Book 400 & Heavy 800 via CDNFonts dengan fallback **Plus Jakarta Sans** untuk bobot 500–600) untuk teks antarmuka. Atas permintaan eksplisit pemilik proyek, pita footer memakai ticker berjalan terus-menerus bertempo lambat tanpa tombol jeda manual, sementara preferensi sistem operasi `prefers-reduced-motion: reduce` tetap dipatuhi agar pengguna sensitif gerak tidak terdampak.

## Considered Options

- **Pita statis di footer (pendekatan sebelumnya)**: Ditolak karena pemilik secara eksplisit menginginkan teks berjalan terus-menerus bertempo lambat di bagian footer sebagai ritme visual penutup.
- **Menghidupkan kembali tombol Jeda Animasi di header**: Ditolak karena pemilik meminta header tetap bersih tanpa tombol Jeda.

## Consequences

- Hero dan Prinsip Kerja kembali memiliki karakter kinetik *full-width* seperti referensi HTML asli dengan nuansa jauh lebih formal dan profesional.
- Audit `/better-interface` akan mencatat secara transparan bahwa ticker footer berjalan tanpa kontrol jeda UI (pilihan sadar pemilik), sambil tetap menghentikan gerak penuh saat `prefers-reduced-motion: reduce` aktif.
