# SAKSU – Salon Kelompok Satu

Website booking salon (prototype) mengikuti tampilan anatasalon.id sesuai design.md.
Dibuat dengan HTML5, CSS3, JavaScript dasar, dan framework **Tailwind CSS** (lihat bagian Framework di bawah).

## Cara membuka
Buka `index.html` di browser. Framework Tailwind CSS tersimpan lokal di `vendor/tailwind-play.js`, jadi tata letak tetap tampil tanpa internet. Font Montserrat masih diambil dari Google Fonts; tanpa internet browser memakai font cadangan dan tampilannya sedikit berbeda.
Kalau LocalStorage diblokir saat membuka lewat file://, jalankan `python -m http.server` di folder ini lalu buka http://localhost:8000.

## Halaman
| File | Isi |
|---|---|
| `index.html` | Beranda: slider, tentang singkat, layanan, Why Saksu, testimoni |
| `layanan.html` | Katalog treatment per kategori, pencarian, carousel, modal detail, tombol tambah ke booking |
| `promosi.html` | Daftar promo, status dihitung dari tanggal hari ini |
| `booking.html` | 14 cabang, form booking, validasi, promo, ringkasan harga |
| `konfirmasi.html` | Bukti booking berkode, cetak, batalkan, riwayat dengan filter status |
| `tentang.html` | Cerita Saksu, kontak, form Customer Service, catatan privasi |

## Beranda: slider hero
4 slide gambar (Beauty Begins Here, Women Treatment, Men Treatment, K-Perm), pindah otomatis tiap 6 detik. Bisa digeser dengan jari atau mouse, tombol panah, titik, atau tombol panah keyboard. Berhenti saat disorot atau difokus, dan tidak berpindah otomatis jika perangkat memilih "kurangi gerakan".

## Framework: Tailwind CSS
**Dipilih: Tailwind CSS v3 (Play, tersimpan lokal di `vendor/tailwind-play.js` agar aman dibuka offline).** Alasan dibanding Bootstrap:

| Pertimbangan | Tailwind CSS | Bootstrap 5 |
|---|---|---|
| Efek ke tampilan yang sudah jadi | Hanya utilitas, tidak membawa gaya komponen. Dengan `preflight: false` tidak ada reset yang ikut berubah, jadi visual tetap sama. | Membawa gaya sendiri (Reboot, tombol, kartu, form, navbar). Harus ditimpa banyak CSS agar tetap bergaya pill, krem, dan abu seperti sekarang. |
| Kecocokan dengan desain | Token design.md (warna, jarak 4/16/20/32/104px, ukuran huruf 15px) dipetakan di `tailwind.config.js`, misalnya `py-lg`, `gap-sm`, `text-body`, `bg-beige`. | Skala jarak dan breakpoint bawaan (kelipatan 0,25 rem, 576/768/992) tidak sama dengan token desain. |
| Mode gelap | Warna memakai variabel CSS yang sama, jadi mode gelap tetap otomatis. | Perlu menyesuaikan variabel tema Bootstrap. |
| Pengerjaan | Bisa dipasang bertahap per elemen. | Cenderung mengganti markup ke komponen Bootstrap, sehingga tampilan ikut berubah. |

**Yang dikerjakan Tailwind** (markup statis di keenam halaman): container (`mx-auto max-w-page px-sm`), padding bagian (`py-lg`), grid dan flex (`grid`, `grid-cols-*`, `flex`, `gap-*`, `items-*`, `justify-*`), responsif (`sm:`, `md:`, `lg:`), jarak, ukuran huruf, warna, border, dan varian `hover:`, `group-hover:`, `print:`. Kerangka header (bar dan nav), footer, beranda, booking, promosi, tentang, dan konfirmasi sudah memakai utilitas.

**Yang tetap CSS kustom** (alasannya tidak bisa atau tidak praktis dengan utilitas): token dan mode gelap, slider hero dan fade, dropdown menu, dialog, gaya form dan status validasi, poster promo, kartu yang dibuat lewat JavaScript (`.item`, `.bcard`, `.promo`, `.daftar`), serta gambar latar yang memakai variabel CSS.

**Pemeriksaan:** tampilan sebelum dan sesudah dibandingkan per piksel pada 6 halaman di lebar 375, 768, dan 1280 (termasuk mode gelap), ditambah dropdown menu, dialog, dan tampilan cetak. Hasilnya sama. Satu-satunya selisih adalah 1 piksel di halaman Layanan tanpa perbedaan warna yang terlihat.

Catatan: Tailwind Play cocok untuk tugas dan prototype. Untuk produksi, sebaiknya Tailwind dikompilasi dengan CLI agar file CSS-nya statis.

## Struktur
- `vendor/tailwind-play.js` framework Tailwind CSS lokal (offline)
- `js/tailwind.config.js` konfigurasi Tailwind (token warna, jarak, ukuran huruf dari design.md)
- `css/style.css` token desain, reset, dan komponen; `css/pages.css` komponen halaman (CSS kustom)
- `js/data.js` data cabang, treatment, promo
- `js/main.js` fungsi bersama (LocalStorage, tema gelap, menu, badge keranjang, toast, slider)
- `js/layanan.js`, `js/promosi.js`, `js/booking.js`, `js/konfirmasi.js`, `js/tentang.js` logika tiap halaman
- `img/` semua foto

## Data di LocalStorage
`saksu_booking` (daftar booking), `saksu_keranjang` (treatment pilihan), `saksu_tema` (light/dark), `saksu_pesan` (pesan Customer Service).

## Aturan booking
- Satu slot (cabang + tanggal + jam) maksimal 2 booking aktif; membatalkan booking melepas slot.
- Booking maksimal 60 hari ke depan.
- Kode promo `WAXING` (Senin–Kamis, 40% waxing saja atau 50% jika bersama treatment lain) dan `ONEDAY30` (11 November 2026, sudah berakhir).

Harga, durasi, nomor telepon, alamat cabang, dan ulasan pelanggan (Rina A., Dimas P., Sinta W.) adalah data contoh.
