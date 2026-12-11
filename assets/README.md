# DM Gym — UI Assets (Arah A)

Paket aset visual dasar untuk prototype HTML statis. Arah A memakai navigasi charcoal, konten warm white, dan aksen gold yang terinspirasi dari screenshot brand DM Fitness yang diberikan pengguna.

## Isi

- `dm-fitness-logo.jpg` — logo DM Fitness resmi yang diberikan pengguna; sumber raster 777×777 dengan latar gelap.
- `brand-mark.svg` — monogram placeholder untuk referensi/demo saja; bukan logo resmi dan tidak perlu dipakai jika memakai logo asli.
- `icons.svg` — sprite ikon outline untuk navigasi dan aksi umum.
- `tokens.css` — token warna, tipografi, ukuran, radius, elevasi, dan focus state.
- `components.css` — class dasar tombol dengan hierarchy/hover/focus states, status chip, input, kartu, sidebar, dan tabel.
- `asset-preview.html` — halaman katalog untuk meninjau aset dan state komponen di browser.

## Catatan brand dan lisensi

Gunakan `dm-fitness-logo.jpg` sebagai logo yang diberikan pemilik brand. File ini berlatar gelap, jadi letakkan pada permukaan charcoal atau gelap agar latarnya menyatu. `brand-mark.svg` hanya placeholder konsep. Warna UI tetap interpretasi dari materi brand dan perlu divalidasi terhadap pedoman resmi bila tersedia.

## Pemakaian

Buka `asset-preview.html` langsung di browser untuk melihat warna, ikon, dan komponen. Untuk halaman aplikasi, sertakan:

```html
<link rel="stylesheet" href="assets/tokens.css" />
<link rel="stylesheet" href="assets/components.css" />
```

Sprite SVG dapat dipakai secara lokal:

```html
<svg class="icon" aria-hidden="true">
  <use href="assets/icons.svg#icon-members"></use>
</svg>
```

Font tidak diambil dari CDN; fallback memakai font sistem untuk demo yang bisa dibuka offline.

## Aksesibilitas

- Gunakan teks label pada status, bukan warna saja.
- Tombol kuning menggunakan teks charcoal.
- Gunakan elemen `button`/`a` sesuai fungsinya dan pertahankan focus ring.
- Hormati `prefers-reduced-motion`.

## Status

Fondasi aset dan komponen demo, belum merupakan implementasi aplikasi/backend.
