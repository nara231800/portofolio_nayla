// =========================================
// DATA PROYEK PORTOFOLIO
// Pisah data dari logika agar mudah ditambah/diubah
// tanpa mengutak-atik HTML atau main.js
// =========================================

const PROJECTS_DATA = [
  {
    id: "onboarding-buddy-ai",
    title: "Onboarding Buddy AI",
    categoryLabel: "AI & Web Workflow",
    categories: ["ai-web"],
    year: "2026",
    shortDescription:
      "Asisten virtual berbasis RAG yang membantu karyawan baru mencari panduan perangkat lunak internal secara akurat dari dokumen resmi.",
    fullDescription:
      "Capstone project program Hacktiv8 × IBM SkillsBuild yang mengolah dokumen panduan PDF menjadi basis data vektor untuk menjawab pertanyaan karyawan baru tanpa mengarang informasi (anti-halusinasi).",
    role: "Perancang alur RAG, konfigurasi embedding & prompt guardrails, serta dokumentasi GitHub.",
    tech: [
      "Langflow",
      "Google Gemini API",
      "DataStax Astra DB",
      "RAG",
      "Prompt Engineering"
    ],
    highlights: [
      "Flow 1 (Ingestion): membaca dokumen IT_Tools_Guide.pdf, memecah teks (Chunk Size 1000, Overlap 200), dan menyimpannya sebagai vektor 3072 dimensi di Astra DB.",
      "Flow 2 (Query & Response): pencarian semantik dilanjutkan generasi jawaban memakai gemini-3.5-flash-lite dengan Temperature 0.02.",
      "Guardrail prompt ketat agar asisten hanya menjawab dari isi dokumen dan menolak pertanyaan di luar cakupan secara sopan."
    ],
    repoUrl: "https://github.com/nara231800/onboarding-buddy-rag-langflow",
    repoLabel: "Lihat Repository GitHub ↗",
    statusNote: ""
  },
  {
    id: "laibo-library-system",
    title: "Laibo — Hybrid Library System",
    categoryLabel: "UI/UX & Konsep Sistem",
    categories: ["ui-ux"],
    year: "2026",
    shortDescription:
      "Konsep dan mockup antarmuka sistem perpustakaan digital hibrida (online & offline) untuk tugas kelompok Pengantar Teknologi Informasi.",
    fullDescription:
      "Perancangan sistem perpustakaan terpadu yang menjembatani kebutuhan layanan fisik dan akses digital dalam satu alur pengguna yang jelas, lengkap dengan makalah akademik dan materi presentasi.",
    role: "Penyusunan ide & konsep sistem, landasan teori, makalah, desain mockup UI/UX di Canva, dan presentasi kelompok.",
    tech: ["Canva", "UI/UX Design", "System Concept", "Flowchart"],
    highlights: [
      "Merancang konsep hibrida yang memadukan katalog daring dan pengelolaan peminjaman luring.",
      "Menyusun arsitektur halaman serta tampilan antarmuka prototipe yang mudah dipahami pengguna.",
      "Menyiapkan dokumentasi alur sistem, skenario pengujian, dan presentasi evaluasi proyek."
    ],
    repoUrl: "",
    repoLabel: "",
    statusNote: "Dokumentasi & prototipe dibuat menggunakan Canva untuk proyek kampus."
  },
  {
    id: "triplet-tictactoe-java",
    title: "TripleT — Game Tic-Tac-Toe Java",
    categoryLabel: "Java Console",
    categories: ["java"],
    year: "2026",
    shortDescription:
      "Game Tic-Tac-Toe 2 pemain berbasis konsol Java dengan papan array 2D, validasi input, pelacakan skor, dan fitur main ulang.",
    fullDescription:
      "Proyek akhir kelompok mata kuliah Pemrograman Komputer yang membangun permainan Tic-Tac-Toe interaktif di terminal tanpa library eksternal, fokus pada penguatan logika dasar array dan perulangan.",
    role: "Pengembangan logika papan permainan, validasi input, penyusunan pseudocode, dan presentasi proyek.",
    tech: ["Java", "Array 2D", "Scanner", "Looping & Validasi"],
    highlights: [
      "Menggunakan matriks 3×3 (array 2D) dan pengecekan menang baris, kolom, diagonal, serta seri (langkah == 9).",
      "Mencegah crash dan penimpaan sel lewat validasi batas koordinat dan pemeriksaan sel kosong.",
      "Mendukung loop main ulang (while), pencatatan skorX dan skorO, serta tampilan konsol konsisten (toUpperCase)."
    ],
    repoUrl: "",
    repoLabel: "",
    statusNote: "Proyek akhir semester mata kuliah Pemrograman Komputer."
  },
  {
    id: "kasir-java-gui",
    title: "Model UI Aplikasi Kasir (TransaksiFrame)",
    categoryLabel: "Java GUI & UI/UX",
    categories: ["java", "ui-ux"],
    year: "2026",
    shortDescription:
      "Perancangan antarmuka halaman transaksi aplikasi kasir (CRUD) berbasis Java Swing di NetBeans.",
    fullDescription:
      "Bagian perancangan antarmuka halaman transaksi (TransaksiFrame) pada proyek kelompok aplikasi kasir desktop agar alur input barang, keranjang belanja, dan total harga jelas bagi kasir.",
    role: "Perancang antarmuka halaman transaksi (TransaksiFrame.java & TransaksiFrame.form).",
    tech: ["Java Swing", "NetBeans GUI", "UI Prototyping", "CRUD Flow"],
    highlights: [
      "Menyusun field input kode barang (txtKodeBarang), jumlah (txtJumlah), dan tombol tambah ke keranjang (btnTambahKeranjang).",
      "Menampilkan tabel keranjang (tblKeranjang) berisi nama barang, harga, jumlah, dan subtotal otomatis.",
      "Melengkapi indikator total harga (lblTotalHarga) serta navigasi kembali (btnKembali) dan lanjut bayar (btnLanjutBayar)."
    ],
    repoUrl: "",
    repoLabel: "",
    statusNote: "Proyek kelompok semester 1 menggunakan NetBeans GUI Builder."
  }
];
