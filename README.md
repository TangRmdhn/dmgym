# DM Fitness: Operasional

Prototype statis berbahasa Indonesia untuk operasional gym multi-cabang. Antarmuka mencakup dashboard, member, check-in, POS, jadwal kelas, laporan, dan pengaturan. Dibangun dengan React dan Vite.

## Demo

Nama, transaksi, jadwal, dan angka pada aplikasi adalah contoh. Perubahan berlaku di sesi browser saja. Tidak ada backend, penyimpanan permanen, pemrosesan pembayaran, pemindaian QR, atau integrasi WhatsApp.

Pemilih cabang menyediakan ringkasan jumlah member dan pendapatan yang tersedia untuk Veteran, Gajah Mada, dan Setiabudi. Rincian operasional selain Veteran belum tersedia.

Navigasi dapat diciutkan menjadi rail ikon pada layar 1200px ke atas. Di bawah 1024px navigasi menjadi drawer.

## Menjalankan lokal

```sh
npm ci
npm run dev
```

`npm run dev` menjalankan Vite di `http://127.0.0.1:5173/dmgym/`. Hasil build memakai jalur yang sama untuk GitHub Pages.

Perintah lain:

```sh
npm test    # node --test, termasuk guard copy dan ikon
npm run lint
npm run build # hasil statis ada di dist/
npm run preview # tinjau hasil build lokal
```

## Sistem visual

Arah visual "Ink & Steel": shell ink, kanvas netral dingin, garis tipis sebagai struktur, aksi utama solid ink, dan gold hanya untuk status aktif. Token ada di `assets/tokens.css`, komponen di `assets/components.css`, dan aturan lengkap di [`DESIGN.md`](DESIGN.md). Katalog komponen dapat dibuka di `assets/asset-preview.html`. [`design-directions.md`](design-directions.md) adalah catatan historis yang digantikan sistem aktif.

## GitHub Pages

Workflow **Deploy DM Gym wireframe to GitHub Pages** membangun `dist/`, lalu menerbitkan hasil statis ke GitHub Pages. Proposal dan berkas sandbox tidak termasuk dalam deployment.

## Lisensi dan brand

Logo DM Fitness di `assets/dm-fitness-logo.jpg` disertakan sebagai aset yang diberikan pemilik proyek. Palet dan aturan UI adalah eksplorasi wireframe, bukan pedoman brand resmi.
