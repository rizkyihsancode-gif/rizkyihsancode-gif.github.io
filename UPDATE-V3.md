# V3 — Pelatihan & Pengembangan Profesional

Salin achievements.js dan achievements.css ke root project V2, sejajar dengan index.html. Jika index.html lokal belum diubah sejak V2, boleh gunakan index.html yang tersedia. Jika sudah diubah, jangan timpa; tambahkan dua baris ini:

Di head, setelah case-studies.css:
<link rel="stylesheet" href="achievements.css">

Di bawah, tepat sebelum script.js:
<script src="achievements.js"></script>

Jangan hapus script case-studies.js. Foto profil, dokumentasi, CV, style.css, script.js, case-studies.js dan case-studies.css tidak perlu diganti. Kartu menggunakan bagian pendidikan/pelatihan V2 yang sudah ada.

Untuk menambah sertifikat asli: buat assets/certificates/, salin hanya bukti yang boleh dipublikasikan, lalu edit data training di achievements.js. Tambahkan properti issuer, year, certificate sesuai bukti. Contoh (isi penerbit dan tahun sesuai sertifikat):
{ title: 'Junior Web Programmer', category: 'Web Development', icon: 'code', certificate: 'assets/certificates/junior-web-programmer.pdf' }

Tautan Lihat sertifikat muncul jika properti certificate diisi. Pastikan file benar-benar ada; link membuka tab baru. Tanpa file, kartu hanya ditandai Pelatihan, bukan sertifikasi terverifikasi. Jangan unggah dokumen dengan data sensitif atau tanpa izin ke repository public.

Uji dengan Live Server. git status, git add achievements.css achievements.js index.html, git commit -m "feat: add training achievement cards", git push origin main. Tambahkan hanya file bukti yang memang akan dipublikasikan jika ada.
