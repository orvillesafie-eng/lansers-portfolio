/**
 * =============================================================================
 * KONFIGURASI UTAMA PORTOFOLIO VIDEO EDITOR
 * =============================================================================
 * Ubah isi file ini sesuai data kamu sendiri!
 * Tidak perlu mengedit file HTML atau CSS untuk mengganti:
 * - Nama brand, bio, dan statistik singkat
 * - Semua gambar (hero, tentang, kontak)
 * - Daftar video di section "Preview Hasil Editing Saya"
 * - 4 Prinsip Kerja
 * - 3 Paket Layanan & harga
 * - Kontak Email, WhatsApp, dan Discord
 * =============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // 1. IDENTITAS & BRAND
  brand: {
    name: "LANSERS", // Ganti dengan nama kamu atau nama studio pribadimu
    siteTitle: "LANSERS — Portofolio Short-Form Video Editor",
    metaDescription:
      "Portofolio solo freelance video editor spesialis Short-Form (TikTok, Instagram Reels, YouTube Shorts). Layanan editing mulai dari Rp50.000.",
    footerBio:
      "Solo freelance video editor spesialis konten Short-Form vertikal (9:16) untuk kreator, personal brand, dan bisnis.",
    copyrightYear: "2026",
  },

  // 2. HERO SECTION
  hero: {
    // Sesuai permintaan: kedua baris besar menggunakan kata "Portofolio" (tanpa teks berjalan)
    lineOne: "Portofolio",
    lineTwo: "Portofolio",
  },

  // 3. SEMUA GAMBAR (Ganti dengan file milikmu di folder assets/images/ atau URL)
  images: {
    hero: {
      src: "assets/images/hero.jpg",
      alt: "Suasana studio sinema gelap dengan kamera dan pencahayaan hangat",
    },
    about: {
      src: "assets/images/about.jpg",
      alt: "Meja kerja editing video dengan monitor color grading dan headphone studio",
    },
    contact: {
      src: "assets/images/contact.jpg",
      alt: "Ruang post-produksi video dengan pencahayaan studio hangat",
    },
  },

  // 4. SECTION TENTANG
  about: {
    lead: "Saya solo freelance video editor yang fokus mengolah footage mentah menjadi Short-Form Video 9:16 yang padat, enak ditonton sampai habis, dan siap tayang di TikTok, Reels, maupun YouTube Shorts.",
    ctaLabel: "Lihat Preview Karya",
    facts: [
      {
        value: "9:16",
        label: "Format vertikal khusus TikTok, Reels, dan YouTube Shorts",
      },
      {
        value: "60 dtk",
        label: "Durasi padat dengan fokus hook di tiga detik pertama",
      },
      {
        value: "Rp50rb",
        label: "Tarif transparan mulai dari lima puluh ribu per video",
      },
    ],
  },

  // 5. SECTION PREVIEW HASIL EDITING SAYA
  // PENTING:
  // - Taruh file video kamu (.mp4 atau .webm) di folder assets/videos/
  // - Cover kartu tampil 100% murni video TANPA teks overlay di atasnya.
  // - Properti "ariaLabel" hanya dibaca oleh pembaca layar (aksesibilitas),
  //   TIDAK ditampilkan secara visual di atas video.
  // - Kamu bebas menambah atau mengurangi jumlah item di daftar videos[] ini.
  preview: {
    heading: "Preview Hasil Editing Saya",
    description:
      "Geser untuk melihat cuplikan hasil edit vertikal 9:16. Pilih video mana saja untuk memutarnya dengan suara penuh.",
    ctaLabel: "Lihat paket layanan",
    videos: [
      {
        src: "assets/videos/short-1.mp4",
        poster: "assets/images/reel-1.jpg",
        ariaLabel: "Putar preview video 1 dengan suara",
      },
      {
        src: "assets/videos/short-2.mp4",
        poster: "assets/images/reel-2.jpg",
        ariaLabel: "Putar preview video 2 dengan suara",
      },
      {
        src: "assets/videos/short-3.mp4",
        poster: "assets/images/reel-3.jpg",
        ariaLabel: "Putar preview video 3 dengan suara",
      },
      {
        src: "assets/videos/short-4.mp4",
        poster: "assets/images/reel-4.jpg",
        ariaLabel: "Putar preview video 4 dengan suara",
      },
      {
        src: "assets/videos/short-5.mp4",
        poster: "assets/images/reel-5.jpg",
        ariaLabel: "Putar preview video 5 dengan suara",
      },
      {
        src: "assets/videos/short-6.mp4",
        poster: "assets/images/reel-6.jpg",
        ariaLabel: "Putar preview video 6 dengan suara",
      },
    ],
  },

  // 6. SECTION PRINSIP KERJA
  principles: {
    heading: "Prinsip Kerja",
    description:
      "Empat standar editorial yang selalu saya pegang di setiap timeline agar video tidak cuma rapi, tapi benar-benar ditonton sampai selesai.",
    items: [
      {
        title: "Hook 3 Detik",
        description:
          "Tiga detik pertama menentukan apakah penonton bertahan atau langsung lewat. Setiap edit dibuka dengan visual dan ritme yang mengunci perhatian.",
      },
      {
        title: "Ritme Tajam",
        description:
          "Setiap potongan frame punya tujuan. Jeda kosong dipangkas dan pacing dijaga agar video 60 detik terasa mengalir tanpa bikin bosan.",
      },
      {
        title: "Audio Hidup",
        description:
          "Visual kuat tetap terasa hambar jika audio seadanya. Suara vokal dibuat jernih, musik mengikuti emosi, dan SFX dipasang pas di tiap ketukan.",
      },
      {
        title: "Tepat Waktu",
        description:
          "Jadwal upload kreator tidak bisa menunggu. Revisi dibuat ringkas, komunikasi jelas, dan file final dikirim tepat sesuai tenggat.",
      },
    ],
  },

  // 7. SECTION LAYANAN & HARGA (Short-Form maks 60 detik, mulai Rp50.000)
  services: {
    heading: "Layanan Editing",
    description:
      "Khusus penyuntingan Short-Form Video vertikal (9:16) berdurasi maksimal 60 detik. Pilih paket sesuai kebutuhan kontenmu — harga mulai Rp50.000.",
    plans: [
      {
        name: "Basic Short",
        price: "Rp50.000",
        unit: "per video · maks 60 dtk",
        note: "Cocok untuk konten rutin harian yang butuh potongan rapi dan subtitle jelas.",
        featured: false,
        features: [
          "Cutting & pacing rapi format vertikal 9:16",
          "Subtitle dinamis mudah dibaca",
          "Musik latar + sound effect dasar",
          "1× revisi minor",
        ],
        ctaLabel: "Pesan Basic Short",
        whatsappMessage:
          "Halo! Saya tertarik memesan paket Basic Short (Rp50.000 / video). Boleh diskusi detail footage dan brief-nya?",
      },
      {
        name: "Pro Short",
        price: "Rp100.000",
        unit: "per video · maks 60 dtk",
        note: "Pilihan utama untuk konten high-retention dengan visual lebih hidup dan sinematik.",
        featured: true,
        badge: "Paling Diminati",
        features: [
          "Semua fitur paket Basic Short",
          "Motion graphics & kinetic text custom",
          "Color grading sinematik + sound design penuh",
          "Optimasi hook di 3 detik pertama",
          "2× revisi",
        ],
        ctaLabel: "Pesan Pro Short",
        whatsappMessage:
          "Halo! Saya tertarik memesan paket Pro Short (Rp100.000 / video). Boleh diskusi detail footage dan konsep editnya?",
      },
      {
        name: "Paket Bundle",
        price: "Rp450.000",
        unit: "10 video Basic · hemat Rp50rb",
        note: "Untuk kreator atau brand yang ingin stok konten mingguan konsisten tanpa repot.",
        featured: false,
        features: [
          "10 Short-Form Video (maks 60 dtk per video)",
          "Hemat Rp50.000 dibanding pemesanan satuan",
          "Gaya visual & subtitle konsisten untuk identitas akun",
          "Prioritas antrean pengerjaan",
          "1× revisi minor per video",
        ],
        ctaLabel: "Pesan Paket Bundle",
        whatsappMessage:
          "Halo! Saya tertarik memesan Paket Bundle 10 Video Basic (Rp450.000). Bagaimana alur kirim footage-nya?",
      },
    ],
  },

  // 8. SECTION KONTAK (Email, WhatsApp, Discord — custom sendiri di sini!)
  contact: {
    heading: "Mulai Proyekmu",
    lead: "Kirim footage mentah, referensi gaya edit, atau sekadar tanya slot antrean. Balas cepat lewat WhatsApp, Email, atau Discord.",
    closingTicker: [
      "Short-Form 9:16",
      "Mulai Rp50.000",
      "Hook 3 Detik",
      "Revisi Cepat",
      "Siap Tayang",
    ],
    closingWord: "Siap Tayang",

    // GANTI DATA KONTAK DI BAWAH INI DENGAN MILIKMU SENDIRI:
    email: "editor@contoh-email.com",
    whatsapp: {
      // Gunakan format kode negara tanpa tanda + atau spasi (contoh Indonesia: 6281234567890)
      number: "6281234567890",
      display: "+62 812-3456-7890",
      defaultMessage:
        "Halo! Saya lihat portofolio video editing kamu dan tertarik untuk order edit Short-Form Video.",
    },
    discord: {
      username: "lansers", // Username Discord kamu (pengunjung bisa langsung klik tombol Salin)
      // Opsional: isi dengan link profil atau link invite server Discord kamu.
      // Jika tidak dipakai, biarkan string kosong "" agar tombol cukup menyalin username.
      inviteUrl: "",
    },
  },
};
