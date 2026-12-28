# Strategi Tipografi Formal (Playfair Display + Plus Jakarta Sans) dan Ticker Footer

Kami menyederhanakan sistem tipografi menjadi pasangan 2 font formal yang kontras dan bebas sintesis bobot browser: **Playfair Display** (600, 700, 800; serif editorial-formal) untuk display Hero (`PORTOFOLIO` + diamond datar tanpa bayangan), judul section *Title Case*, `Prinsip Kerja` kinetik, dan nama kru, dipadukan dengan **Plus Jakarta Sans** (400, 500, 600, 700, 800; sans-serif modern-formal dengan *tabular-nums* asli) untuk paragraf, navigasi, label, dan angka harga/statistik. Atas permintaan eksplisit pemilik proyek, pita footer memakai ticker berjalan terus-menerus bertempo lambat tanpa tombol jeda manual, sementara preferensi sistem operasi `prefers-reduced-motion: reduce` tetap dipatuhi.

## Considered Options

- **Cinzel + Playfair Display + Garet (pendekatan sebelumnya)**: Ditolak karena menggunakan 3 keluarga font sekaligus, memaksa seluruh judul section menjadi all-caps, dan `Garet` via CDNFonts tidak menyediakan bobot 500–700 sehingga memicu sintesis bobot oleh browser.
- **Pita statis di footer / tombol Jeda Animasi di header**: Ditolak karena pemilik secara eksplisit menginginkan header bersih tanpa tombol Jeda dan teks footer berjalan pelan terus-menerus.

## Consequences

- Hierarki judul (*Title Case* serif) dan isi (*line-height* `1.45`–`1.65`, *measure* `34ch`–`56ch`) jauh lebih rapi, formal, tenang, dan mudah dibaca di desktop maupun mobile.
- Audit `/better-interface` tetap mencatat secara transparan bahwa ticker footer berjalan tanpa kontrol jeda UI (pilihan sadar pemilik), sambil tetap menghentikan gerak penuh saat `prefers-reduced-motion: reduce` aktif.
