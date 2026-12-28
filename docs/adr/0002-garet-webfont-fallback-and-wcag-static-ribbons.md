# Strategi Webfont Garet + Playfair Display dan Pita Editorial Statis (WCAG 2.2.2)

Untuk memenuhi gaya tipografi formal dengan font utama **Garet** sekaligus menghapus tombol jeda animasi di header, kami memuat **Garet** (bobot Book 400 dan Heavy 800 via CDNFonts) dengan fallback **Plus Jakarta Sans** (Google Fonts) untuk bobot menengah 500–600 agar browser tidak melakukan *faux bold* sintetis, dipasangkan dengan **Playfair Display** untuk judul display formal pada Hero dan Prinsip Kerja. Setelah tombol jeda animasi dihapus, seluruh teks berjalan (*marquee ticker*) di Kontak dan Footer diubah menjadi pita tipografi statis editorial agar halaman tetap patuh pada kriteria WCAG 2.2.2 (*Pause, Stop, Hide*) tanpa memerlukan kontrol jeda terpisah.

## Considered Options

- **Garet saja untuk semua bobot dan display**: Ditolak karena versi gratis Garet hanya menyediakan 2 bobot (400 & 800) sehingga bobot 500/600 akan disintesis browser, dan satu jenis sans geometris untuk semua level mengurangi nuansa formal yang diminta pada Hero & Prinsip Kerja.
- **Mempertahankan marquee berjalan tanpa tombol Jeda**: Ditolak karena konten bergerak terus-menerus lebih dari 5 detik tanpa kontrol jeda melanggar WCAG 2.2.2 (temuan `HIGH` pada audit `/better-interface`).

## Consequences

- Tampilan teks UI tetap menggunakan estetika geometris Garet dengan ketajaman penuh di semua bobot, sementara Hero dan Prinsip Kerja memiliki karakter editorial formal yang kontras.
- Header menjadi lebih bersih tanpa tombol Jeda Animasi, sementara aksesibilitas gerak tetap 100% terjaga.
