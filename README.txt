ARABIYYAH - Belajar Bahasa Arab (v1.0, build 9)

STRUKTUR
  index.html            halaman utama
  css/style.css         gaya tampilan
  js/data.js            data kurikulum (level, pelajaran, materi)
  js/app.js             aplikasi (tampilan, kuis, hadiah, sertifikat, suara, cadangan)
  sw.js, manifest.webmanifest, icons/   PWA (bisa dipasang dan dipakai offline)
  _headers              header keamanan + aturan cache (Cloudflare Pages)
  robots.txt            izin perayap mesin pencari

DEPLOY KE CLOUDFLARE PAGES
1. Workers & Pages > Create > Pages > Upload assets (atau Connect to Git).
2. Build command: kosong. Output directory: / (root).
3. Buka lewat HTTPS, lalu pasang ke layar utama.
Setiap kali mengubah file, naikkan nama cache di sw.js (arabiyyah-v11 -> v12)
agar pengguna menerima versi baru. Materi diubah di js/data.js.

CATATAN BUILD 10
- Ikon navigasi SVG bertema; footer Kurniapedia di tab Profil.
- Pilihan tema Terang / Gelap / Otomatis di Profil (disimpan di localStorage 'arabiyyah-theme').

CATATAN PERUBAHAN BUILD 8
- Perbaikan CSS: tombol (.btn) dan pilihan jawaban (.opt) sebelumnya tampil 13px
  tebal normal karena deklarasi font tidak valid; kini 16px/800 dan 17px/600.
- Pengecoh kuis kini sejenis (kata dengan kata, kalimat dengan kalimat) dan
  diambil dari unit yang sama atau materi yang sudah dipelajari, bukan unit
  yang belum dibuka.
- Jawaban pada soal mencocokkan kini langsung tersimpan.
- Koreksi isi: tip unit Keluarga, Kata Perintah, Wazan; هَلْ dipindah dari Kata
  Sambung ke Kata Tanya; sitasi Garuda ditulis lengkap (Syarifah, 2020).
- Teks Tentang/Privasi disesuaikan dengan fitur nyata (klaim mode gelap dihapus).
- Baru: tombol suara (Web Speech API, hanya muncul bila perangkat punya suara
  Arab), kode cadangan/pemulihan progres, petunjuk pasang untuk iOS, berbagi
  sertifikat di PWA terpasang, penyimpanan permanen.
- Aksesibilitas: lang="ar" pada teks Arab, aria-live pada umpan balik, <main>,
  focus ring, hormati prefers-reduced-motion, <noscript>.
- Keamanan: CSP dan header keamanan lain di _headers.
- Manifest: id, categories, ikon "any" dan "maskable" dipisah.

CEK SEBELUM LAUNCH
[ ] Tinjauan materi oleh penutur/pengajar Arab (aplikasi menyatakan belum ditinjau pakar)
[ ] Uji di iPhone (Safari + terpasang di layar utama) dan Android (Chrome)
[ ] Uji tombol suara di beberapa perangkat (tidak semua punya suara Arab)
[ ] Pasang domain kustom + pastikan "Always Use HTTPS" aktif di Cloudflare
[ ] Tambahkan og:image (1200x630) dengan URL absolut setelah domain tetap
[ ] Verifikasi sitasi di bagian Dasar Materi dengan buku yang Anda pegang
[ ] Siapkan kanal laporan kekeliruan materi (form/email/WhatsApp)
