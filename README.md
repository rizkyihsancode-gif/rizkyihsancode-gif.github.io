# Rizky Ihsan — Portfolio Website

Website portofolio pribadi yang menampilkan profil profesional, keahlian, pengalaman kerja, proyek, dokumentasi teknis, serta pelatihan dan pengembangan kompetensi.

**Live Website:** [rizkyihsancode-gif.github.io](https://rizkyihsancode-gif.github.io/)

Website ini menggunakan HTML, CSS, dan Vanilla JavaScript tanpa framework, npm, backend, atau database. Pengembangan lokal tidak membutuhkan internet kecuali untuk membuka tautan eksternal.

## Fitur

- Dark dan Light Mode dengan penyimpanan preferensi tema.
- Responsive layout, sticky navbar, dan navigasi mobile.
- Floating icons, typing effect, dan scroll reveal.
- Filter proyek dan popup case study dengan galeri, diagram, dan workflow.
- Popup dokumentasi pengalaman kerja.
- Training & Achievements dengan ikon penghargaan dan tautan sertifikat opsional.
- Unduh CV serta tautan GitHub, LinkedIn, dan portofolio desain.

## Menjalankan secara lokal

1. Ekstrak ZIP atau clone repository.
2. Buka folder project di Visual Studio Code.
3. Pasang extension Live Server jika belum tersedia.
4. Klik kanan `index.html` > **Open with Live Server**, atau buka file tersebut langsung di browser.
5. Gunakan tombol matahari/bulan pada navbar untuk mengubah tema. Tema default: dark.

## Struktur project

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── case-studies.js
├── case-studies.css
├── achievements.js
├── achievements.css
├── README.md
├── UPDATE-V2.md
├── UPDATE-V3.md
└── assets/
    ├── profile.webp
    ├── cv.pdf
    ├── certificates/
    └── documentation/
        ├── sipena/
        ├── aset/
        ├── industrial-iot/
        ├── smart-aquarium/
        ├── smart-garden/
        ├── nexus/
        ├── pdam-contract/
        ├── pdam-internship/
        └── united-tractors/
```

Folder dokumentasi dan sertifikat dibuat sesuai kebutuhan.

| File | Fungsi |
| --- | --- |
| `index.html` | Struktur, profil, pengalaman, pendidikan, kontak, dan tautan |
| `style.css` | Tema, layout, responsivitas, dan animasi utama |
| `script.js` | Data skill/proyek, navigasi, filter, modal, tema, dan animasi |
| `case-studies.js` | Data detail proyek dan pengalaman kerja serta galeri |
| `case-studies.css` | Tampilan popup dan galeri dokumentasi |
| `achievements.js` | Data pelatihan dan tautan sertifikat |
| `achievements.css` | Tampilan dan animasi kartu pelatihan |
| `assets/` | Foto, CV, dokumentasi, dan sertifikat |

## Mengedit konten

- Profil, kontak, dan pendidikan: `index.html`. Email juga digunakan pada fitur copy di JS.
- Skill dan proyek: array `skills` dan `projects` di `script.js`.
- Detail proyek dan pengalaman kerja: `case-studies.js`.
- Pelatihan dan sertifikat: `achievements.js`.
- Warna: CSS `:root` dan `html[data-theme=light]`.
- Floating: `@keyframes float` dan `animation-duration` pada `.float-icon` / `.skill-icon`.
- Scroll reveal: `IntersectionObserver` di JS dan `.reveal` di CSS.
- Foto profil dan CV: sesuaikan file di `assets/` dengan path pada HTML.
- Visual proyek bawaan merupakan ilustrasi SVG, bukan screenshot asli. Gunakan screenshot yang telah mendapat izin publikasi.
- Tidak ada form backend; tombol kontak membuka aplikasi email pengguna.

### Menambah foto dokumentasi

Simpan foto, misalnya `assets/documentation/sipena/dashboard_sipena.webp`, lalu tambahkan atau edit entri pada `media('sipena', [...])` di `case-studies.js`:

```javascript
[
    'dashboard_sipena.webp',
    'Dashboard SIPENA',
    'Tampilan dashboard dengan data contoh.',
    true
],
```

Gunakan nama file dan ekstensi yang sama persis. Contoh ini memakai helper `media` versi terbaru yang mendukung WebP, JPG, JPEG, PNG, GIF, dan SVG; pada helper lama yang otomatis menambahkan `.webp`, gunakan nama tanpa ekstensi. Parameter `true` mengaktifkan tampilan gambar, bukan izin akses file.

### Menambah sertifikat

Simpan dokumen pada `assets/certificates/`, lalu tambahkan properti `certificate` pada objek pelatihan yang sesuai di `achievements.js`, misalnya:

```javascript
certificate: 'assets/certificates/junior-web-programmer.pdf'
```

Cantumkan penerbit dan tahun sesuai bukti yang tersedia. Uji tautan sebelum publikasi.

## Hosting gratis melalui GitHub Pages

GitHub Pages dapat mempublikasikan website statis tanpa server pribadi, Laravel, PHP, atau database. Setelah dipublikasikan, website dapat diakses melalui internet meskipun komputer pengembang dimatikan.

### 1. Persiapan

- Akun [GitHub](https://github.com/).
- [Git](https://git-scm.com/downloads) jika menggunakan terminal.
- Project telah berjalan dengan baik melalui Live Server.
- Semua aset yang akan diunggah sudah diperiksa dan aman dipublikasikan.

Periksa instalasi Git melalui terminal:

```bash
git --version
```

### 2. Buat repository baru

1. Login ke GitHub dan buka https://github.com/new.
2. Pilih akun sendiri pada **Owner**.
3. Isi **Repository name** dengan `USERNAME.github.io`, mengganti `USERNAME` dengan username GitHub sendiri. Contoh: `rizkyihsancode-gif.github.io`.
4. Isi deskripsi repository jika diperlukan.
5. Pilih **Public** agar GitHub Pages dapat digunakan pada akun GitHub Free.
6. Jika akan mengunggah project lokal yang sudah memiliki README, biarkan opsi inisialisasi README, .gitignore, dan lisensi tidak dipilih.
7. Klik **Create repository**.

Nama `USERNAME.github.io` menghasilkan URL utama `https://USERNAME.github.io/`. Repository biasa dapat menggunakan URL `https://USERNAME.github.io/NAMA-REPOSITORY/` setelah Pages diaktifkan.

### 3. Upload source code (pilih salah satu metode)

#### Metode A — Melalui browser GitHub

1. Buka repository yang baru dibuat.
2. Pilih **uploading an existing file** pada repository kosong, atau **Add file > Upload files** jika sudah ada file.
3. Buka folder project di komputer dan pilih seluruh isinya, bukan folder induk atau ZIP.
4. Tarik file dan folder `assets/` ke halaman upload.
5. Isi pesan commit, misalnya `Initial portfolio website`.
6. Klik **Commit changes** ke branch `main`.
7. Pastikan `index.html`, file CSS/JS, dan `assets/` berada di root repository.

#### Metode B — Melalui terminal Git (repository baru dan kosong)

Buka terminal VS Code pada folder project. Jika folder belum menjadi repository Git, jalankan:

```bash
git init
git status
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
git push -u origin main
```

Ganti `USERNAME` dengan username sendiri. Login melalui Git Credential Manager/browser apabila diminta. Jika identitas commit belum disetel, gunakan `git config user.name "Nama Kamu"` dan `git config user.email "email-kamu@example.com"`.

Jangan menjalankan `git init` atau `git remote add origin` ulang jika folder sudah terhubung. Jika repository GitHub sudah memiliki commit dari upload browser, gunakan `git clone` (lihat bagian pengembangan) agar riwayat tetap selaras.

### 4. Aktifkan GitHub Pages

1. Buka repository di GitHub.
2. Masuk ke **Settings > Pages**.
3. Pada **Build and deployment**, atur konfigurasi berikut.

| Pengaturan | Pilihan |
| --- | --- |
| Source | Deploy from a branch |
| Branch | `main` |
| Folder | `/ (root)` |
| Custom domain | Kosongkan jika belum memiliki domain sendiri |

4. Klik **Save**.
5. Pastikan **Enforce HTTPS** aktif (jika tersedia).

Untuk website ini tidak perlu membuat workflow GitHub Actions secara manual.

### 5. Periksa deployment dan buka website

- Buka tab **Actions** dan periksa workflow `pages build and deployment`.
- Pastikan proses terbaru berhasil (ikon centang hijau).
- Kembali ke **Settings > Pages**, lalu pilih **Visit site** atau alamat pada status publikasi.
- Uji melalui browser lain atau perangkat berbeda sebelum membagikan URL.

GitHub menyatakan perubahan dapat memerlukan hingga 10 menit untuk dipublikasikan setelah push. Jangan melakukan push ulang hanya karena perubahan belum langsung muncul.

Untuk project ini: https://rizkyihsancode-gif.github.io/

## Pengembangan dan update website melalui Git

Jika sebelumnya upload dilakukan melalui browser dan belum memiliki salinan repository lokal, clone sekali ke folder yang belum ada:

```bash
git clone https://github.com/rizkyihsancode-gif/rizkyihsancode-gif.github.io.git
cd rizkyihsancode-gif.github.io
code .
```

Untuk repository milik sendiri, sesuaikan URL clone. Salin perubahan lokal yang belum terunggah ke hasil clone dengan hati-hati; jangan hapus project lama sebelum memeriksa kelengkapan file.

### Workflow update rutin

Sebelum mulai mengedit, pastikan tidak ada perubahan lokal yang belum disimpan atau di-commit, kemudian sinkronkan:

```bash
git status
git pull origin main
```

Edit file melalui VS Code dan uji menggunakan Live Server. Setelah berhasil:

```bash
git status
git add .
git diff --cached --stat
git commit -m "feat: update portfolio documentation"
git push origin main
```

`git add .` memasukkan seluruh perubahan; periksa file yang akan di-commit agar tidak mengunggah data sensitif. Bisa juga menggunakan `git add README.md` atau nama file tertentu untuk update yang lebih terarah.

GitHub Pages akan melakukan deployment ulang dari branch `main`. Tidak perlu mengatur hosting kembali setiap kali melakukan update.

## Troubleshooting

| Masalah | Pemeriksaan / solusi |
| --- | --- |
| Website 404 | Pastikan Pages aktif, deployment berhasil, dan `index.html` berada di root publikasi. |
| Foto tidak muncul | Periksa folder `assets`, ejaan nama file, huruf besar/kecil, ekstensi, dan path. |
| Foto dokumentasi tidak muncul | Periksa helper `media`, nama file, dan parameter `true`. |
| CSS/JS tidak terbaca | Pastikan file sudah di-commit, path relatif benar, dan deployment terbaru berhasil. |
| Live Server terbaru, website online lama | Periksa commit, branch, remote, Actions, lalu lakukan hard refresh (`Ctrl + F5`). |
| `Everything up-to-date` | Periksa apakah perubahan sudah disimpan dan di-commit pada folder repository yang benar. |
| Push ditolak | Periksa remote dan autentikasi; sinkronkan riwayat sebelum push, jangan gunakan force push tanpa memahami dampaknya. |

Perintah diagnosis Git:

```bash
git status
git remote -v
git branch --show-current
git log -1 --oneline
```

Jika cache masih menampilkan file lama setelah deployment berhasil, gunakan parameter versi pada pemanggilan file CSS/JS yang berubah, misalnya `achievements.css?v=3.1` atau `case-studies.js?v=3.1` pada `index.html`.

## Keamanan dan privasi

Repository portofolio bersifat publik. Semua file yang diunggah dapat diakses publik, termasuk foto yang diberi `published: false`. Status `private: true` pada case study hanya penanda tampilan, bukan kontrol akses.

- Jangan mengunggah source code internal perusahaan tanpa izin.
- Jangan mengunggah kredensial, token, password, database, IP internal, atau dokumen rahasia.
- Gunakan screenshot dengan data dummy dan dokumentasi yang telah disetujui perusahaan.
- Periksa informasi pribadi pada CV dan sertifikat sebelum dipublikasikan, termasuk kelengkapan CV dan nama perguruan tinggi.
- Simpan repository proyek internal secara terpisah dengan akses yang sesuai kebijakan perusahaan.

## Referensi

- [GitHub Pages — Quickstart](https://docs.github.com/en/pages/quickstart)
- [GitHub Pages — Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pages — Creating a site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [GitHub — Adding locally hosted code](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)

---

Developed by **Muhammad Rizky Ihsan**.
