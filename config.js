/**
 * =============================================================================
 * KONFIGURASI UTAMA PORTOFOLIO DUO — LANSER × FAYLORRA
 * Layanan Promosi Server Minecraft (Video Editing + Voice Acting)
 * =============================================================================
 * Ubah isi file ini kapan saja tanpa perlu mengedit HTML atau CSS:
 * - Nama brand, bio, dan statistik singkat
 * - Foto latar Hero, Tentang, Kontak, serta Foto Kartu Pengenal Lanser & Faylorra
 * - Daftar 6 video di section "Preview Hasil Editing & Voice Over"
 * - Detail peran & keahlian Tim (Kartu Pengenal 3D)
 * - 4 Prinsip Kerja
 * - 3 Paket Layanan Promosi Server Minecraft
 * - Kontak Email, WhatsApp, dan Discord
 * =============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // 1. IDENTITAS DUO & BRAND
  brand: {
    name: "Lanser × Faylorra",
    siteTitle: "Lanser × Faylorra — Portofolio Promosi Server Minecraft",
    metaDescription:
      "Portofolio resmi duo Lanser (Video Editor) & Faylorra (Voice Actor). Layanan video promosi Short-Form khusus server Minecraft mulai dari Rp100.000.",
    footerBio:
      "Duo kreatif Lanser (Video Editor) & Faylorra (Voice Actor) — membantu server Minecraft tampil menonjol lewat video promosi Short-Form bervisual tajam dan suara berkarakter.",
    copyrightYear: "2026",
  },

  // 2. HERO SECTION (Display formal Playfair Display, tanpa teks berjalan)
  hero: {
    eyebrow: "Lanser × Faylorra · Promosi Server Minecraft",
    lineOne: "Portofolio",
    lineTwo: "Portofolio",
  },

  // 3. SEMUA GAMBAR (Ganti file di folder assets/images/ atau ubah path di sini)
  images: {
    hero: {
      src: "assets/images/hero.jpg",
      alt: "Suasana studio produksi sinema gelap dengan kamera dan pencahayaan hangat",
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
    lead: "Kami adalah duo kreatif Lanser dan Faylorra yang memadukan editing visual presisi dengan voice acting berkarakter untuk membuat video promosi server Minecraft yang memancing pemain baru langsung join.",
    ctaLabel: "Lihat Preview Karya",
    facts: [
      {
        value: "2 Kru",
        label: "Kolaborasi langsung Video Editor (Lanser) & Voice Actor (Faylorra)",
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

  // 5. SECTION PREVIEW HASIL EDITING & VOICE OVER (6 Video Murni Tanpa Teks Overlay)
  preview: {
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

  // 6. SECTION TIM / KRU (Kartu Pengenal 3D ber-Lanyard — foto bisa diganti sendiri!)
  crew: {
    heading: "Tim di Balik Layar",
    description:
      "Dua peran yang saling melengkapi dalam satu alur produksi. Arahkan kursor untuk efek kartu studio, lalu klik atau ketuk kartu pengenal untuk melihat detail peran dan keahlian masing-masing.",
    members: [
      {
        id: "PASS · 01",
        name: "Lanser",
        role: "Video Editor",
        photo: "assets/images/crew-lanser.jpg",
        photoAlt: "Potret ruang kerja editing video milik Lanser",
        tagline: "Mengubah gameplay server Minecraft jadi tontonan padat dan berenergi.",
        bio: "Bertanggung jawab penuh pada alur visual, ritme pemotongan, motion graphics, subtitle dinamis, color grading, serta penyelarasan musik dan sound effect agar setiap detik video promosi menjaga retensi penonton.",
        skills: [
          "Cutting & Pacing High-Retention",
          "Motion Graphics & Subtitle Dinamis",
          "Color Grading & Sound Design",
        ],
      },
      {
        id: "PASS · 02",
        name: "Faylorra",
        role: "Voice Actor",
        photo: "assets/images/crew-faylorra.jpg",
        photoAlt: "Mikrofon kondensor studio untuk rekaman voice over Faylorra",
        tagline: "Menghidupkan naskah promosi server lewat suara yang jernih dan memikat.",
        bio: "Mengisi seluruh narasi suara pada video promosi server Minecraft dengan artikulasi bersih, dinamika emosi yang tepat, dan karakter vokal yang membuat fitur unggulan servermu langsung melekat di ingatan calon pemain.",
        skills: [
          "Voice Over Promosi Server Minecraft",
          "Narasi Hype, Storytelling & Hook",
          "Intonasi Ekspresif & Audio Bersih",
        ],
      },
    ],
  },

  // 7. SECTION PRINSIP KERJA (Judul display formal Playfair Display)
  principles: {
    heading: "Prinsip Kerja",
    description:
      "Empat standar kolaborasi visual dan suara yang selalu kami pegang agar video promosi server Minecraft kamu benar-benar ditonton sampai habis.",
    items: [
      {
        title: "Hook 3 Detik",
        description:
          "Tiga detik pertama menentukan apakah calon pemain berhenti scroll atau lewat begitu saja. Lanser mengunci visual pembuka sementara Faylorra membuka narasi dengan intonasi yang langsung memancing rasa ingin tahu.",
      },
      {
        title: "Ritme Tajam",
        description:
          "Setiap potongan gameplay, transisi fitur server, hingga call-to-action IP server disusun rapat tanpa jeda membosankan agar durasi 60 detik terasa padat dan bikin penasaran.",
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

  // 8. SECTION LAYANAN PROMOSI SERVER MINECRAFT
  services: {
    heading: "Layanan Promosi Server",
    description:
      "Paket produksi video promosi Short-Form (maks 60 detik) khusus server Minecraft — sudah termasuk editing visual oleh Lanser dan voice over oleh Faylorra.",
    plans: [
      {
        name: "Basic Short",
        price: "Rp100.000",
        unit: "per video · maks 60 dtk",
        note: "Cocok untuk promosi rutin fitur server, showcase event mingguan, atau update gameplay singkat.",
        featured: false,
        features: [
          "Editing visual rapi & pacing cepat oleh Lanser",
          "Voice over promosi jernih oleh Faylorra",
          "Subtitle dinamis + musik latar & SFX dasar",
          "1× revisi minor",
        ],
        ctaLabel: "Pesan Basic Short",
        whatsappMessage:
          "Halo Lanser & Faylorra! Saya tertarik pesan paket Basic Short Promosi Server Minecraft (Rp100.000 / video). Boleh diskusi detail servernya?",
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
          "Halo Lanser & Faylorra! Saya tertarik pesan paket Pro Short Promosi Server Minecraft (Rp150.000 / video). Boleh diskusi konsep promosinya?",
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
          "Halo Lanser & Faylorra! Saya tertarik pesan Paket Bundle Promosi Server Minecraft (4 video Pro — Rp480.000). Bagaimana alur pengerjaannya?",
      },
    ],
  },

  // 9. SECTION KONTAK (Email, WhatsApp, Discord — custom sendiri di sini!)
  contact: {
    heading: "Mulai Promosimu",
    lead: "Siap ramaikan server Minecraft kamu? Kirim detail server, footage gameplay, atau ide konsep — Lanser & Faylorra siap balas cepat lewat WhatsApp, Email, atau Discord.",
    closingItems: [
      "Promosi Server Minecraft",
      "Lanser · Video Editor",
      "Faylorra · Voice Actor",
      "Mulai Rp100.000",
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
        "Halo Lanser & Faylorra! Saya lihat portofolio promosi server Minecraft kalian dan tertarik untuk order video promosi.",
    },
    discord: {
      username: "lansers",
      inviteUrl: "",
    },
  },
};
