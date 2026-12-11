# DM Fitness: Riwayat Arah Desain

Dokumen ini adalah catatan eksplorasi awal dan bukan spesifikasi visual terkini. Arah A/B/C dan rekomendasi di bawah telah digantikan oleh sistem **Ink & Steel**. Untuk aturan yang berlaku, gunakan [`DESIGN.md`](DESIGN.md) dan token di [`assets/tokens.css`](assets/tokens.css). Palet tetap konsep, bukan brand guideline resmi.

## Konteks produk

- **Produk:** sistem operasional gym dan sanggar senam multi-cabang.
- **Audiens demo:** pemilik, staf resepsionis/admin, dan trainer/instruktur.
- **Kesan:** mudah dipakai saat operasional sibuk, status member/transaksi jelas, nuansa gym kuat namun antarmuka admin tetap rapi.
- **Batas demo:** HTML/CSS/JS dan data fiktif; tidak ada backend, database, pembayaran, scan QR, atau WhatsApp nyata.
- **Perangkat:** dashboard operasional desktop/tablet; jadwal trainer dan ringkasan owner nyaman di ponsel.

## Referensi visual yang diterima

Screenshot akun/post Instagram yang dikirim pengguna menunjukkan pola visual yang konsisten:

- Latar konten dominan hitam/charcoal dengan foto gym yang kontras.
- Kuning keemasan/kuning terang dipakai untuk logo, headline, highlight, dan promosi.
- Putih untuk teks pendukung dan informasi.
- Ada aksen merah terang pada materi promosi, tetapi tidak dominan sebagai warna brand utama.
- Logo berbentuk lingkaran dengan wordmark “DM FITNESS”; warna emas/kuning di atas dasar gelap dan ring berwarna. Ini cukup menjadi referensi nuansa visual, tetapi bukan file logo transparan/resolusi tinggi untuk langsung dipakai pada UI.
- Materi Instagram memakai headline display yang tebal dan ekspresif; untuk dashboard kita pertahankan karakter tegas pada judul/angka, sambil memakai tipografi UI yang tenang dan mudah dibaca.

**Kesimpulan eksplorasi:** jangan gunakan lime/teal sebagai aksen brand. Palet konsep diperbarui ke charcoal + gold/yellow + warm white. Status aktif/peringatan/error tetap memakai warna semantik terpisah agar mudah dipahami.

## Arah A historis — DM Fitness sport-premium (paling sesuai dengan screenshot)

**Kepribadian:** kuat, energik, premium, berkarakter gym. Sidebar gelap mengikat identitas; area kerja tetap terang agar tabel dan angka mudah dibaca.

### Palet konsep

| Token       | Warna     | Penggunaan                                   |
| ----------- | --------- | -------------------------------------------- |
| `brand-950` | `#0D1012` | Sidebar, header gelap, wordmark              |
| `brand-900` | `#171A1B` | Panel/permukaan gelap sekunder               |
| `brand-800` | `#24272A` | Hover/outline di permukaan gelap             |
| `canvas`    | `#F4F3EF` | Latar konten hangat netral                   |
| `surface`   | `#FFFFFF` | Kartu dan tabel                              |
| `gold-500`  | `#F4C928` | Aksi utama, highlight dan indikator terpilih |
| `gold-600`  | `#D9AE12` | Hover/aksen lebih dalam                      |
| `gold-soft` | `#FFF5CC` | Latar badge/area sorotan lembut              |
| `text-900`  | `#202326` | Teks utama pada latar terang                 |
| `text-600`  | `#62676B` | Teks sekunder                                |
| `line`      | `#E6E4DD` | Border dan pemisah                           |
| `success`   | `#28744F` | Status aktif/berhasil                        |
| `warning`   | `#A45B12` | Segera jatuh tempo/perlu perhatian           |
| `danger`    | `#B33B36` | Expired/ditolak/error                        |

**Catatan kontras:** kuning terang bukan warna teks kecil di atas putih. Tombol kuning memakai teks charcoal; teks putih/kuning di atas gelap digunakan seperlunya. Badge status memakai label teks selain warna.

### Tipografi

- UI, tabel, form, navigasi: **Plus Jakarta Sans** (fallback sans-serif); gunakan 400–700 dengan hierarki yang disiplin.
- Angka dashboard: Plus Jakarta Sans 700 dengan angka tabular.
- Judul halaman: tegas dan sedikit rapat; tidak perlu memakai font poster dekoratif untuk label operasional.
- Untuk opsi offline, sertakan font file lokal atau gunakan fallback system; jangan bergantung pada koneksi CDN saat presentasi.

### Komponen

- **Primary button:** `#F4C928` dengan teks charcoal; tinggi 42–44 px; hover ke gold-600; focus ring jelas.
- **Secondary button:** putih, border `#D8D7D1`, teks gelap.
- **Dark button:** charcoal dengan teks putih; dipakai untuk aksi sekunder di area konten.
- **Danger:** merah hanya untuk tindakan destruktif/penolakan, bukan aksen dekorasi.
- **Input/search:** putih, border netral, tinggi 44 px, focus ring gold lembut.
- **Status chips:** label seperti Aktif, Segera habis, Expired; warna teks dan latar lembut yang kontras.
- **Cards:** radius 12 px, border halus, bayangan nyaris tak terlihat. Hindari glow dan gradien neon.
- **Sidebar:** gelap, logo/badge emas, menu aktif diberi aksen gold yang ringkas; navigasi selalu jelas.
- **Ikon:** satu keluarga line icon, misalnya Lucide; tanpa emoji sebagai ikon kontrol.

### Arah layout

Dashboard menggunakan sidebar charcoal dan kanvas warm white. Di header terdapat judul halaman, pilihan cabang, tanggal/konteks, dan avatar pengguna. Isi utama mengutamakan aktivitas yang harus dilakukan staf/owner: ringkasan operasional, kelas hari ini, member yang segera jatuh tempo, dan check-in terbaru. Hindari dashboard penuh kartu KPI yang seragam.

## Arah B historis — Clean enterprise dengan aksen gold

**Kepribadian:** lebih ringan dan corporate; struktur yang sama, sidebar charcoal, tetapi emas dipakai lebih hemat (tombol utama dan detail brand saja). Cocok jika calon klien menginginkan sistem admin yang lebih tenang daripada visual promosi Instagram.

- Latar `#F5F6F7`, surface putih, teks `#202326`, border `#E2E5E8`.
- Gold `#E8BD22` hanya untuk aksi utama/indikator aktif.
- Panel navigasi boleh tetap charcoal `#111416`; ini menjaga koneksi brand tanpa membuat seluruh aplikasi gelap.
- Tipografi Plus Jakarta Sans, tabel rapat tapi tetap lega.
- Risiko: apabila emas terlalu hemat dan tidak ada detail khas lain, kesan bisa kembali seperti dashboard SaaS generik.

## Arah C historis — Dark mode menyeluruh

**Kepribadian:** paling dekat dengan visual konten Instagram/poster gym.

- Canvas gelap `#0D1012`, surface `#171A1B`, teks putih hangat, gold `#F4C928` sebagai aksen.
- Status semantik menggunakan warna yang tetap jelas di dark surface.
- Cocok sebagai tampilan layar promo/monitor atau alternatif tema gelap.
- Risiko utama: tabel panjang, pencatatan transaksi, dan kerja resepsionis berjam-jam dapat lebih melelahkan; tidak saya rekomendasikan sebagai default sebelum diuji.

## Rekomendasi awal, sudah digantikan

Mulai dari **A: sidebar gelap + konten terang + gold/yellow sebagai aksi utama**. Ini menangkap identitas yang tampak di screenshot tanpa meniru poster promosi secara mentah. Pertahankan kontras dan keterbacaan tabel seperti sistem enterprise. C dapat dipertimbangkan sebagai tema alternatif nanti, bukan default tahap pertama.

## Struktur halaman yang akan memakai sistem ini

1. **App shell:** sidebar desktop, header dengan pilihan cabang, area konten. Di tablet/mobile, sidebar menjadi menu ringkas/drawer dan tindakan utama tetap terjangkau.
2. **Dashboard:** konteks cabang/tanggal, ringkasan operasional terpilih, jatuh tempo, check-in terbaru, kelas hari ini.
3. **Member:** pencarian, filter status/cabang, tabel fiktif dengan label status.
4. **Check-in:** pencarian besar, ringkasan member, status masa aktif/cabang, hasil check-in simulasi. QR hanya placeholder.
5. **Kasir/POS:** item, jumlah, total dan metode sebagai catatan pembayaran; UI menyatakan tidak memproses uang sungguhan.
6. **Jadwal kelas:** agenda, trainer, waktu, cabang dan kuota; tampilan list yang baik di ponsel.
7. **Laporan:** periode/cabang dan nilai contoh yang diberi label data simulasi.
8. Badge “Prototype demo · data simulasi” selalu terlihat.

## Token dan aturan konsistensi

- Spacing basis 4 px: `4, 8, 12, 16, 24, 32, 40`.
- Radius: input/button 8 px, card 12 px, modal 16 px.
- Tinggi kontrol: input 44 px; tombol 40–44 px; baris tabel minimum 52 px.
- Fokus keyboard: outline 2 px dengan offset 2 px.
- Status aktif/perhatian/expired selalu mempunyai teks; warna bukan satu-satunya pembeda.
- Animasi 120–180 ms dan menghormati `prefers-reduced-motion`.
- Gambar dari screenshot Instagram tidak dipakai ulang sebagai aset aplikasi tanpa aset asli/izin; gunakan logo asli bila pengguna dapat mengirim file yang lebih jelas/transparan.
- Data demo berupa nama, nomor telepon, transaksi, cabang, dan jadwal fiktif.

## Sumber dan batas kepastian

- Screenshot akun/post Instagram DM Fitness yang dikirim pengguna di percakapan ini. Warna adalah pembacaan visual dari screenshot, bukan hasil pengambilan sampel file sumber resolusi asli.
- https://www.skills.sh/anthropics/skills/frontend-design
- https://www.skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max
- https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines
- Proposal lokal: `Proposal-Penawaran-Jasa-DM-Gym.pdf` untuk konteks fitur, bukan guideline visual.

## Status

**Historis:** prototipe awal memakai pendekatan sport-premium. Implementasi saat ini memakai Ink & Steel: aksi solid ink, gold dibatasi untuk status aktif dan keyline, bentuk lebih rapat, serta garis tipis menggantikan elevasi kartu. Rujuk [`DESIGN.md`](DESIGN.md) untuk keputusan aktif.
