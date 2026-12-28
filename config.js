/**
 * =============================================================================
 * KONFIGURASI UTAMA PORTOFOLIO DUO — LANSERS × FAYLORRA
 * Layanan Promosi Server Minecraft (Video Editing + Voice Acting)
 * =============================================================================
 * Semua teks, foto, video, kru, prinsip kerja, alur order, paket harga, dan
 * kontak dapat diubah langsung dari satu file ini.
 * =============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // 1. IDENTITAS DUO & BRAND
  brand: {
    name: "Lansers × Faylorra",
    siteTitle: "Lansers × Faylorra — Portofolio Promosi Server Minecraft",
    metaDescription:
      "Portofolio resmi duo Lansers (Video Editor) & Faylorra (Voice Actor). Layanan video promosi Short-Form khusus server Minecraft mulai Rp100.000.",
    footerBio:
      "Duo kreatif Lansers (Video Editor) & Faylorra (Voice Actor) — membantu server Minecraft tampil menonjol lewat video promosi Short-Form bervisual tajam dan suara berkarakter.",
    copyrightYear: "2026",
  },

  // 2. HERO SECTION (Full-width kinetic Playfair Display + flat center diamond reveal)
  hero: {
    lineOne: "Portofolio",
    lineTwo: "Portofolio",
  },

  // 3. SEMUA GAMBAR (Ganti file di folder assets/images/ atau ubah path di sini)
  images: {
    hero: {
      src: "assets/images/hero.jpg",
      alt: "Latar utama portofolio Lansers dan Faylorra",
    },
    about: {
      src: "assets/images/about.jpg",
      alt: "Meja kerja post-produksi video dengan monitor color grading dan headphone studio",
    },
    contact: {
      src: "assets/images/contact.jpg",
      alt: "Ruang post-produksi dan studio audio dengan pencahayaan hangat",
    },
  },

  // 4. SECTION TENTANG DUO
  about: {
    eyebrow: "01 · Tentang Kami",
    lead: "Kami adalah duo kreatif Lansers dan Faylorra yang memadukan editing visual presisi dengan voice acting berkarakter untuk membuat video promosi server Minecraft yang memancing pemain baru langsung join.",
    ctaLabel: "Lihat Preview Karya",
    facts: [
      {
        value: "2 Kru",
        label: "Kolaborasi langsung Video Editor (Lansers) & Voice Actor (Faylorra)",
      },
      {
        value: "60 dtk",
        label: "Format promosi Short-Form padat dengan hook tiga detik pertama",
      },
      {
        value: "Rp100rb",
        label: "Paket promosi server Minecraft lengkap visual + voice over",
      },
    ],
  },

  // 5. SECTION PREVIEW HASIL KARYA (6 Video Murni Tanpa Teks Overlay)
  preview: {
    eyebrow: "02 · Preview Karya",
    heading: "Preview Hasil Karya",
    description:
      "Geser untuk melihat 6 cuplikan video promosi & editing kami. Pilih video mana saja untuk memutarnya lengkap dengan suara asli.",
    ctaLabel: "Kenali tim di baliknya",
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

  // 6. SECTION TIM / KRU (Kartu Pengenal Studio Bingkai Emas Ganda — foto bisa diganti sendiri!)
  crew: {
    eyebrow: "03 · Tim Kreatif",
    heading: "Tim di Balik Layar",
    description:
      "Dua peran yang saling melengkapi dalam satu alur produksi. Arahkan kursor untuk efek kilau kartu, lalu klik atau ketuk kartu pengenal untuk membalik dan melihat detail keahlian masing-masing.",
    headerPrefix: "MINECRAFT PROMO CREW",
    members: [
      {
        passLabel: "PASS 01",
        verifiedId: "VERIFIED CREW · ID: MC-01",
        name: "Lansers",
        role: "Video Editor",
        photo: "assets/images/crew-lanser.jpg",
        photoAlt: "Lansers sedang mengedit video promosi server Minecraft di ruang studio",
        tagline: "Mengubah gameplay server Minecraft jadi tontonan padat, sinematik, dan berenergi.",
        bio: "Bertanggung jawab penuh pada alur visual, ritme pemotongan, motion graphics, subtitle dinamis, color grading, serta penyelarasan musik dan sound effect agar setiap detik video promosi menjaga retensi penonton.",
        skills: [
          "Cutting & Pacing High-Retention",
          "Motion Graphics & Subtitle Dinamis",
          "Color Grading & Sound Design",
        ],
      },
      {
        passLabel: "PASS 02",
        verifiedId: "VERIFIED CREW · ID: MC-02",
        name: "Faylorra",
        role: "Voice Actor",
        photo: "assets/images/crew-faylorra.jpg",
        photoAlt: "Faylorra sedang merekam narasi voice over promosi server Minecraft di studio",
        tagline: "Menghidupkan narasi server Minecraft dengan suara berkarakter, epik, dan penuh emosi.",
        bio: "Mengisi seluruh narasi suara pada video promosi server Minecraft dengan artikulasi bersih, dinamika emosi yang tepat, dan karakter vokal yang membuat fitur unggulan servermu langsung melekat di ingatan calon pemain.",
        skills: [
          "Voice Over Promosi Server Minecraft",
          "Narasi Hype, Storytelling & Hook",
          "Intonasi Ekspresif & Audio Bersih",
        ],
      },
    ],
  },

  // 7. SECTION PRINSIP KERJA (Full-width kinetic Playfair Display rubber-band)
  principles: {
    eyebrow: "04 · Prinsip Kerja",
    heading: "Prinsip Kerja",
    description:
      "Empat standar kolaborasi visual dan suara yang selalu kami pegang agar video promosi server Minecraft kamu benar-benar ditonton sampai habis.",
    items: [
      {
        title: "Hook 3 Detik",
        description:
          "Tiga detik pertama menentukan apakah calon pemain berhenti scroll atau lewat begitu saja. Lansers mengunci visual pembuka sementara Faylorra membuka narasi dengan intonasi yang langsung memancing rasa ingin tahu.",
      },
      {
        title: "Ritme Tajam",
        description:
          "Setiap potongan gameplay, transisi fitur server, hingga ajakan join IP server disusun rapat tanpa jeda membosankan agar durasi 60 detik terasa padat dan bikin penasaran.",
      },
      {
        title: "Audio Hidup",
        description:
          "Perpaduan rekaman voice over jernih dari Faylorra, musik latar yang membangun hype, serta sound effect presisi membuat promosi server Minecraft terasa jauh lebih profesional.",
      },
      {
        title: "Tepat Waktu",
        description:
          "Jadwal grand opening, reset season, atau event server tidak boleh meleset. Komunikasi kami ringkas, revisi transparan, dan video final dikirim tepat sesuai kesepakatan.",
      },
    ],
  },

  // 8. SECTION ALUR KERJA / CARA ORDER (4 Langkah Naik dengan Animasi Garis SVG)
  workflow: {
    eyebrow: "05 · Alur Order",
    heading: "Cara Kerja Kami",
    description:
      "Proses ringkas tanpa ribet dari brief awal hingga video promosi siap tayang di TikTok, Reels, dan YouTube Shorts.",
    steps: [
      {
        title: "Kirim Brief",
        description:
          "Bagikan fitur unggulan server Minecraft, IP server, referensi gaya, dan footage gameplay lewat WhatsApp atau Discord.",
      },
      {
        title: "Voice & Edit",
        description:
          "Faylorra merekam narasi voice over berkarakter sementara Lansers menggarap pacing, motion graphics, dan sound design.",
      },
      {
        title: "Preview & Revisi",
        description:
          "Tonton draft lengkap dengan audio. Ajukan penyesuaian teks, ritme, atau detail fitur sesuai kuota revisi paketmu.",
      },
      {
        title: "Siap Upload",
        description:
          "File final beresolusi tajam dikirim rapi dan siap langsung dipublikasikan untuk menarik pemain baru ke servermu.",
      },
    ],
  },

  // 9. SECTION LAYANAN PROMOSI SERVER MINECRAFT
  services: {
    eyebrow: "06 · Paket Promosi",
    heading: "Layanan Promosi Server",
    description:
      "Paket produksi video promosi Short-Form (maks 60 detik) khusus server Minecraft — sudah termasuk editing visual oleh Lansers dan voice over oleh Faylorra.",
    plans: [
      {
        name: "Basic Short",
        price: "Rp100.000",
        unit: "per video · maks 60 dtk",
        note: "Cocok untuk promosi rutin fitur server, showcase event mingguan, atau update gameplay singkat.",
        featured: false,
        features: [
          "Editing visual rapi & pacing cepat oleh Lansers",
          "Voice over promosi jernih oleh Faylorra",
          "Subtitle dinamis + musik latar & SFX dasar",
          "1× revisi minor",
        ],
        ctaLabel: "Pesan Basic Short",
        whatsappMessage:
          "Halo Lansers & Faylorra! Saya tertarik pesan paket Basic Short Promosi Server Minecraft (Rp100.000 / video). Boleh diskusi detail servernya?",
      },
      {
        name: "Pro Short",
        price: "Rp150.000",
        unit: "per video · maks 60 dtk",
        note: "Pilihan utama untuk grand opening, reset season, atau dorongan trafik pemain baru secara maksimal.",
        featured: true,
        badge: "Paling Diminati",
        features: [
          "Semua fitur paket Basic Short",
          "Motion graphics & kinetic text custom fitur server",
          "Voice over ekspresif + pengarahan hook 3 detik",
          "Color grading sinematik + sound design penuh",
          "2× revisi",
        ],
        ctaLabel: "Pesan Pro Short",
        whatsappMessage:
          "Halo Lansers & Faylorra! Saya tertarik pesan paket Pro Short Promosi Server Minecraft (Rp150.000 / video). Boleh diskusi konsep promosinya?",
      },
      {
        name: "Bundle Promosi",
        price: "Rp480.000",
        unit: "4 video Pro · hemat Rp120rb",
        note: "Untuk owner server yang ingin kampanye promosi konsisten lintas TikTok, Reels, dan YouTube Shorts.",
        featured: false,
        features: [
          "4 video promosi Pro Short (maks 60 dtk per video)",
          "Hemat Rp120.000 dibanding pemesanan satuan",
          "Gaya visual & karakter voice over konsisten untuk branding server",
          "Prioritas antrean produksi",
          "2× revisi per video",
        ],
        ctaLabel: "Pesan Bundle Promosi",
        whatsappMessage:
          "Halo Lansers & Faylorra! Saya tertarik pesan Paket Bundle Promosi Server Minecraft (4 video Pro — Rp480.000). Bagaimana alur pengerjaannya?",
      },
    ],
  },

  // 10. SECTION KONTAK & FOOTER TICKER LAMBAT
  contact: {
    eyebrow: "07 · Hubungi Kami",
    heading: "Mulai Promosimu",
    lead: "Siap ramaikan server Minecraft kamu? Kirim detail server, footage gameplay, atau ide konsep — Lansers & Faylorra siap balas cepat lewat WhatsApp, Email, atau Discord.",
    closingWord: "Siap Tayang",
    footerTicker: [
      "Lansers × Faylorra",
      "Layanan Promosi Server Minecraft",
      "Video Editor & Voice Actor",
      "Basic Rp100.000 · Pro Rp150.000",
      "Siap Tayang",
    ],

    // GANTI DATA KONTAK DI BAWAH INI DENGAN MILIKMU SENDIRI:
    email: "editor@contoh-email.com",
    whatsapp: {
      number: "6281234567890",
      display: "+62 812-3456-7890",
      defaultMessage:
        "Halo Lansers & Faylorra! Saya lihat portofolio promosi server Minecraft kalian dan tertarik untuk order video promosi.",
    },
    discord: {
      username: "lansers",
      inviteUrl: "",
    },
  },
};
