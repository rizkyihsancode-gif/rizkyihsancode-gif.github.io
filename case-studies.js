/* Edit this file to add approved documentation. No actual internal photos are bundled. */

"use strict";

// ==========================================================
// HELPER DOKUMENTASI
// ==========================================================

const media = (folder, names) =>
  names.map(([file, title, desc, published = false]) => {
    const filename = /\.(webp|jpg|jpeg|png|gif|svg)$/i.test(file)
      ? file
      : `${file}.webp`;

    return {
      src: `assets/documentation/${folder}/${filename}`,
      title,
      desc,
      published,
    };
  });

const caseStudies = [
  {
    scope: "Proyek internal · Akses terbatas",
    goal: "Mendukung pengelolaan agenda perusahaan melalui aplikasi web.",
    role: [
      "Mengembangkan aplikasi berdasarkan kebutuhan pengguna.",
      "Menyesuaikan antarmuka dan fitur berdasarkan masukan pengguna.",
    ],
    flow: [
      "Kebutuhan pengguna",
      "Antarmuka web",
      "Logika aplikasi",
      "Penyimpanan data",
      "Informasi agenda",
    ],
    steps: [
      "Analisis kebutuhan",
      "Pengembangan antarmuka dan fitur",
      "Pengujian dan revisi",
      "Evaluasi bersama pengguna",
    ],
    media: media("sipena", [
      [
        "dashboard_sipena.webp",
        "Dashboard SIPENA",
        "Screenshot dengan data contoh",
        true,
      ],
      [
        "pengelolaan_agenda.webp",
        "Modul agenda",
        "Tampilan fitur pengelolaan agenda",
        true,
      ],
      [
        "dokumentasi.webp",
        "Pengujian aplikasi",
        "Dokumentasi pengujian atau revisi",
        true,
      ],
    ]),
    private: true,
  },
  {
    scope: "Proyek internal · Akses terbatas",
    goal: "Mendukung pengelolaan data aset dan modernisasi antarmuka aplikasi.",
    role: [
      "Mengembangkan aplikasi berbasis Laravel.",
      "Menyesuaikan tampilan dengan kebutuhan sistem pengelolaan aset.",
    ],
    flow: [
      "Pengguna",
      "Antarmuka Laravel",
      "Logika aplikasi",
      "Database",
      "Informasi aset",
    ],
    steps: [
      "Identifikasi kebutuhan",
      "Pengembangan modul",
      "Pengujian fungsi",
      "Penyesuaian antarmuka",
    ],
    media: media("aset", [
      ["dashboard", "Dashboard aset", "Gunakan data dummy"],
      ["master-data", "Master Data", "Tampilan pengelolaan data"],
      ["kib", "Kartu Inventaris Barang", "Tampilan modul yang diizinkan"],
    ]),
    private: true,
  },
  {
    scope: "Proyek internal · Akses terbatas",
    goal: "Mendukung pemantauan parameter pengolahan dan distribusi air.",
    role: [
      "Riset dan pengembangan data logger untuk flow meter, totalizer, VSD, reservoir, tekanan dan kualitas air.",
      "Integrasi dan kalibrasi sensor, pengujian, validasi data dan dokumentasi teknis.",
    ],
    flow: [
      "Sensor / perangkat ukur",
      "Akuisisi data (data logger)",
      "Pemrosesan data",
      "Transmisi / penyimpanan",
      "Monitoring",
    ],
    steps: [
      "Survei dan identifikasi kebutuhan",
      "Integrasi perangkat / sensor",
      "Kalibrasi dan pengujian",
      "Validasi data dan dokumentasi",
    ],
    media: media("industrial-iot", [
      ["device", "Perangkat data logger", "Foto perangkat yang diizinkan"],
      ["calibration", "Kalibrasi sensor", "Dokumentasi pengujian"],
      [
        "installation",
        "Instalasi lapangan",
        "Foto kegiatan tanpa informasi sensitif",
      ],
      [
        "dashboard",
        "Dashboard monitoring",
        "Tampilan dengan data yang disamarkan",
      ],
      ["flowchart", "Flowchart aktual", "Diagram alur yang telah disetujui"],
      ["architecture", "Diagram sistem", "Arsitektur yang telah disetujui"],
    ]),
    private: true,
  },
  {
    scope: "Proyek akademik",
    goal: "Memantau akuarium ikan cupang melalui ThingsBoard.",
    role: [
      "Mengembangkan sistem pemantauan berbasis IoT.",
      "Memanfaatkan ThingsBoard untuk visualisasi data.",
    ],
    flow: [
      "Sensor",
      "Perangkat IoT",
      "Koneksi data",
      "ThingsBoard",
      "Pemantauan",
    ],
    steps: [
      "Pembacaan parameter",
      "Pengiriman data",
      "Visualisasi pada dashboard",
    ],
    media: media("smart-aquarium", [
      ["prototype", "Prototipe akuarium", "Foto hasil proyek"],
      ["dashboard", "ThingsBoard", "Tampilan dashboard"],
      ["flowchart", "Flowchart", "Alur aktual perangkat"],
    ]),
  },
  {
    scope: "Proyek akademik",
    goal: "Memantau kelembapan tanah dan suhu serta melakukan pengendalian otomatis.",
    role: [
      "Mengembangkan sistem pemantauan berbasis IoT.",
      "Menghubungkan pembacaan sensor, pengendalian otomatis dan pemantauan web.",
    ],
    flow: [
      "Sensor suhu / kelembapan",
      "Pengolahan data",
      "Logika pengendalian",
      "Aktuator / web monitoring",
    ],
    steps: [
      "Pembacaan sensor",
      "Evaluasi kondisi",
      "Pengendalian otomatis",
      "Pemantauan melalui web",
    ],
    media: media("smart-garden", [
      ["prototype", "Prototipe Smart Garden", "Foto perangkat"],
      ["dashboard", "Dashboard web", "Tampilan pemantauan"],
      ["flowchart", "Flowchart", "Diagram alur aktual"],
    ]),
  },
  {
    scope: "Freelance · Desain grafis",
    goal: "Mendukung kebutuhan identitas visual bisnis dan UMKM.",
    role: ["Merancang logo, kartu nama, banner dan spanduk."],
    flow: ["Brief klien", "Konsep visual", "Desain", "Revisi", "Finalisasi"],
    steps: ["Memahami kebutuhan", "Membuat konsep", "Menyesuaikan desain"],
    media: media("nexus", [
      ["logo", "Desain logo", "Karya yang diizinkan"],
      ["branding", "Identitas visual", "Dokumentasi desain"],
    ]),
  },
];
const experienceStudies = [
  {
    name: "Perumda Tirta Kencana Kota Samarinda",
    label: "Jul 2026 – Sekarang",
    scope: "Karyawan kontrak · Pengembangan Web & IoT",
    goal: "Mendukung pengembangan aplikasi internal dan pemeliharaan perangkat monitoring.",
    role: [
      "Mengembangkan SIPENA dan Sistem Informasi Aset.",
      "Riset, instalasi dan troubleshooting data logger.",
      "Pemasangan dan perbaikan CCTV di area IPA.",
      "Mengikuti pelatihan pengembangan SCADA di IPA Gunung Lipan.",
    ],
    steps: [
      "Analisis kebutuhan pengguna",
      "Pengembangan dan revisi aplikasi",
      "Penanganan kendala perangkat",
      "Pelatihan dan pengembangan kompetensi",
    ],
    related: [0, 1, 2],
    media: media("pdam-contract", [
      [
        "web-development",
        "Pengembangan aplikasi",
        "Dokumentasi kegiatan pengembangan",
      ],
      ["data-logger", "Pemeliharaan data logger", "Dokumentasi lapangan"],
      ["scada-training", "Pelatihan SCADA", "Dokumentasi pelatihan"],
      ["cctv", "Kegiatan CCTV", "Dokumentasi kegiatan yang diizinkan"],
    ]),
    private: true,
  },
  {
    name: "Perumda Tirta Kencana Kota Samarinda",
    label: "Des 2025 – Jun 2026",
    scope: "Program Magang Kemnaker · IoT & Data Logger",
    goal: "Pengembangan dan pengujian perangkat monitoring untuk operasional pengolahan serta distribusi air.",
    role: [
      "Pengembangan data logger untuk flow meter, totalizer, VSD, reservoir, tekanan dan kualitas air.",
      "Kalibrasi sensor, pengujian perangkat dan validasi data.",
      "Survei konsep data logger DMA berbasis panel surya.",
      "Pemeliharaan CCTV serta presentasi hasil kepada tim teknis.",
    ],
    steps: [
      "Riset dan survei lapangan",
      "Integrasi dan kalibrasi",
      "Instalasi serta validasi",
      "Dokumentasi dan presentasi",
    ],
    related: [2],
    media: media("pdam-internship", [
      [
        "field-survey",
        "Survei lapangan",
        "Kegiatan observasi dan analisis kebutuhan",
      ],
      [
        "flow-meter",
        "Flow meter & totalizer",
        "Dokumentasi pengembangan data logger",
      ],
      [
        "reservoir",
        "Monitoring reservoir",
        "Dokumentasi kegiatan yang diizinkan",
      ],
      [
        "water-quality",
        "Kalibrasi kualitas air",
        "Pengujian sensor pH / turbiditas",
      ],
      ["testing", "Pengujian dan validasi", "Dokumentasi pekerjaan teknis"],
      ["presentation", "Presentasi hasil", "Dokumentasi presentasi kepada tim"],
    ]),
    private: true,
  },
  {
    name: "PT United Tractors Tbk",
    label: "Feb – Mei 2025",
    scope: "IT Intern · Site Loa Janan Sanga",
    goal: "Mendukung pemeliharaan aplikasi dan pengembangan fitur monitoring operasional.",
    role: [
      "Mendukung pemeliharaan aplikasi internal.",
      "Berkolaborasi dalam integrasi database.",
      "Terlibat dalam pengembangan fitur monitoring.",
      "Menyusun dokumentasi teknis dan SOP.",
    ],
    steps: [
      "Identifikasi kebutuhan",
      "Dukungan pengembangan",
      "Dokumentasi dan evaluasi",
    ],
    related: [],
    media: media("united-tractors", [
      [
        "dokumentasi_ut.webp",
        "Kegiatan magang Pembuatan Aplikasi UTrack",
        "Dokumentasi Pembuatan Aplikasi UTrack berbasis IoT",
        true,
      ],
      [
        "dokumentasi_ut2.webp",
        "Kegiatan magang Pembuatan Aplikasi EZTagihan",
        "Dokumentasi Pembuatan Aplikasi EZTagihan untuk operasional vendor",
        true,
      ],
    ]),
    private: true,
  },
  {
    name: "Nexus Design Co.",
    label: "2023 – 2024",
    scope: "Freelance Graphic Designer",
    goal: "Pengembangan karya visual untuk kebutuhan bisnis dan UMKM.",
    role: ["Merancang logo, kartu nama, banner dan spanduk."],
    steps: ["Brief", "Desain", "Revisi dan finalisasi"],
    related: [5],
    media: media("nexus", [
      ["logo", "Desain logo", "Karya yang diizinkan"],
      ["branding", "Identitas visual", "Dokumentasi desain"],
    ]),
  },
];
