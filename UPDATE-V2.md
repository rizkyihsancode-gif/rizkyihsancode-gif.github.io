# Update v2 — Interactive Case Studies

## Instalasi pada repository yang sudah ada
1. Commit atau backup perubahan lokal sebelum menyalin file.
2. Salin `index.html`, `script.js`, `case-studies.js`, `case-studies.css` ke root project (sefolder dengan `style.css`). Versi ini berdasarkan source ZIP v1, jadi jika index.html atau script.js sudah diubah secara lokal, bandingkan dan gabungkan perubahan terlebih dahulu. Jangan timpa perubahan lokal begitu saja.
3. Pertahankan `style.css` dan folder assets milikmu. Pastikan `assets/profile.webp` ada.
4. Buka melalui Live Server. Uji tombol Explore case study dan Lihat dokumentasi pengalaman, tab-tab modal, gambar, tema, dan layar mobile. Tutup menggunakan X atau Escape.
5. Setelah benar, git status, git add index.html script.js case-studies.js case-studies.css, git commit -m "feat: add interactive project and experience case studies", git push origin main.

## Mengisi galeri
Semua entri foto awalnya nonaktif. Tidak ada foto dokumentasi asli yang dibundel. Gunakan file WebP yang sudah diizinkan, dengan nama huruf kecil sesuai daftar. Jangan unggah materi rahasia bahkan jika galeri belum aktif: repo portofolio public.

Contoh: buat `assets/documentation/industrial-iot/device.webp`. Di `case-studies.js`, cari entri berikut:
```js
['device','Perangkat data logger','Foto perangkat yang diizinkan']
```
Ubah menjadi:
```js
['device','Perangkat data logger','Foto perangkat yang diizinkan', true]
```
Tambahkan `true` hanya setelah file benar-benar tersedia dan aman dipublikasikan. Foto akan dapat diklik untuk diperbesar. Gunakan konversi WebP yang sebenarnya, bukan sekadar mengganti ekstensi JPG. Jika ingin format lain, ubah pembentuk path pada fungsi `media` atau gunakan nama file lengkap sesuai kebutuhan.

Daftar folder dokumentasi: sipena, aset, industrial-iot, smart-aquarium, smart-garden, nexus, pdam-contract, pdam-internship, united-tractors. Nama file per folder ada dalam `case-studies.js`.

Diagram blok dan urutan kerja adalah ilustrasi konseptual, bukan wiring, SOP, atau arsitektur produksi aktual. Ganti/validasi berdasarkan dokumentasi resmi yang diizinkan. Gunakan data dummy pada screenshot perusahaan. Tautan langsung repositori internal Aset dan IoT dihilangkan dari modal.

## Pengujian
Pemeriksaan sintaks Node.js untuk kedua file JS lulus. Pengujian browser otomatis belum dapat dijalankan karena browser lingkungan ini memblokir akses file lokal dan localhost. Uji melalui Live Server milikmu sebelum push.
