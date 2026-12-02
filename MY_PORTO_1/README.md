# Rizky Ihsan — Portfolio Website

Website statis, tanpa framework, tanpa npm, dan tanpa database. Tidak membutuhkan koneksi internet kecuali ketika membuka tautan eksternal.

## Menjalankan
1. Ekstrak ZIP.
2. Buka `index.html` di browser, atau buka folder ini di VS Code dan jalankan Live Server.
3. Tombol matahari/bulan pada navbar mengubah tema. Tema default: dark.

## Struktur
- `index.html` — struktur, profil, pengalaman kerja, pendidikan, kontak, tautan.
- `style.css` — tema, layout responsif, keyframes animasi.
- `script.js` — data skill/proyek, animasi scroll, typing, filter, modal, pengaturan tema dan menu.
- `assets/profile.webp` — foto profil asli.
- `assets/cv.pdf` — CV versi lengkap sebelumnya; perbarui nama perguruan tinggi dan informasi lain yang masih belum lengkap sebelum dipublikasikan.

## Mengedit
- Ubah deskripsi atau kontak di HTML. Email juga digunakan pada fitur copy di JS.
- Tambah/edit objek di array `skills` dan `projects` pada JS.
- Warna: CSS `:root` dan `html[data-theme=light]`.
- Kecepatan floating: CSS `@keyframes float` dan `animation-duration` pada `.float-icon` / `.skill-icon`.
- Animasi saat scroll: IntersectionObserver di JS, `.reveal` di CSS.
- Visual proyek berupa ilustrasi SVG, bukan screenshot nyata. Ganti dengan screenshot yang diizinkan perusahaan jika tersedia.
- Tidak ada form backend; tombol kontak membuka aplikasi email pengguna.
- Periksa izin publikasi kode/visual proyek internal, serta kompetensi sebelum memasang situs di hosting publik.

## Hosting
Upload isi folder (bukan ZIP) ke folder web hosting statis, atau gunakan GitHub Pages dari repositori pilihan. `index.html` harus berada di root publikasi. Situs ini belum dipublikasikan.
