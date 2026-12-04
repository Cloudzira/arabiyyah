ARABIYYAH - Belajar Bahasa Arab
Struktur:
  index.html            halaman utama
  css/style.css         gaya tampilan
  js/data.js            data kurikulum (level, pelajaran, materi)
  js/app.js             aplikasi (tampilan, kuis, hadiah, sertifikat)
  sw.js, manifest.webmanifest, icons/   PWA (bisa dipasang dan dipakai offline)
  _headers              aturan cache untuk Cloudflare Pages

Deploy ke Cloudflare Pages:
1. Workers & Pages > Create > Pages > Upload assets (atau Connect to Git).
2. Build command: kosong. Output directory: / (root).
3. Buka lewat HTTPS, lalu pasang ke layar utama.
Setelah mengubah file, naikkan nama cache di sw.js (arabiyyah-v6 -> v7) agar pengguna menerima versi baru.
Materi diubah di js/data.js.
