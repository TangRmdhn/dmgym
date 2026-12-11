# DM Fitness: Wireframe Operasional

Wireframe statis berbahasa Indonesia untuk operasional gym multi-cabang. Antarmuka mencakup dashboard, member, check-in, POS, jadwal kelas, laporan, dan pengaturan.

## Demo

Semua nama, transaksi, jadwal, dan angka di halaman adalah data simulasi. Tidak ada backend, penyimpanan permanen, pemrosesan pembayaran, pemindaian QR, atau integrasi WhatsApp.

## Menjalankan lokal

```sh
npm ci
npm run dev
```

`npm run dev` menjalankan server statis tanpa dependency di `http://127.0.0.1:4173/`. `index.html` juga dapat dibuka langsung dari filesystem karena sprite ikon ditanam di halaman.

Perintah lain:

```sh
npm test    # node --test, termasuk guard copy dan ikon
npm run lint
```

## Sistem visual

Arah visual "Ink & Steel": shell ink, kanvas netral dingin, garis tipis sebagai struktur, aksi utama solid ink, dan gold hanya untuk status aktif. Token ada di `assets/tokens.css`, komponen di `assets/components.css`, dan aturan lengkap di [`DESIGN.md`](DESIGN.md). Katalog komponen dapat dibuka di `assets/asset-preview.html`. [`design-directions.md`](design-directions.md) adalah catatan historis yang digantikan sistem aktif.

## GitHub Pages

Setelah workflow **Deploy DM Gym wireframe to GitHub Pages** aktif, setiap push ke `main` menerbitkan `index.html`, JavaScript, CSS, dan aset statis. Proposal dan berkas sandbox tidak termasuk dalam deployment.

## Lisensi dan brand

Logo DM Fitness di `assets/dm-fitness-logo.jpg` disertakan sebagai aset yang diberikan pemilik proyek. Palet dan aturan UI adalah eksplorasi wireframe, bukan pedoman brand resmi.
