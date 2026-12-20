# Portofolio — Nayla Mufida Rachman

Website portofolio pribadi bertema **Galaxy Dark Mode** yang menampilkan profil, keahlian, proyek, sertifikasi, dan informasi kontak **Nayla Mufida Rachman** (Mahasiswa S1 Teknik Informatika, Universitas Sriwijaya).

## Fitur Utama
- **Desain Galaxy Dark Mode & Responsif:** Palet warna gelap bernuansa nebula ungu, biru bintang, pink magenta, dan indigo dengan tata letak yang menyesuaikan layar desktop maupun mobile (termasuk menu navigasi *hamburger*).
- **Filter Proyek Interaktif:** Penyaringan kategori proyek (*Semua*, *AI & Web*, *UI/UX*, *Java*) secara dinamis menggunakan JavaScript.
- **Pop-up (Modal) Detail Proyek:** Menampilkan deskripsi lengkap, peran, teknologi, dan poin utama tiap proyek (mendukung penutupan dengan tombol `Esc` atau klik area luar).
- **Salin Email & Validasi Form Kontak:** Tombol salin email satu klik dengan notifikasi *toast*, serta formulir kontak dengan validasi input yang langsung menyiapkan draf email.
- **Animasi Latar Ringan:** Efek bintang berkelip halus dengan dukungan `prefers-reduced-motion`.

## Teknologi yang Digunakan
- **HTML5 Semantik** (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
- **CSS3** (Custom Properties / CSS Variables, Flexbox, Grid, Media Queries)
- **Vanilla JavaScript** (data proyek dipisah ke file tersendiri agar modular)
- **Google Fonts** (`Space Grotesk` & `Plus Jakarta Sans`)

## Struktur Proyek
```text
portofolio-nayla/
├── index.html             # Struktur HTML semantik utama
├── css/
│   └── style.css          # Tema Galaxy Dark Mode & tata letak responsif
├── js/
│   ├── projects-data.js   # Data katalog proyek (terpisah dari logika)
│   └── main.js            # Logika bintang, navigasi, filter, modal, toast & form
├── assets/                # Folder aset pendukung (opsional)
└── README.md              # Dokumentasi proyek
