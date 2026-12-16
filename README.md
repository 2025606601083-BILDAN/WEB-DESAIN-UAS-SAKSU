(# SAKSU – Salon Kelompok Satu

Website booking salon (prototype) mengikuti tampilan anatasalon.id sesuai design.md.
Dibuat dengan HTML5, CSS3, dan JavaScript dasar tanpa framework.

## Cara membuka
Buka `index.html` di browser. Koneksi internet hanya dipakai untuk font Montserrat.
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

## Struktur
- `css/style.css` gaya dasar (tidak diubah), `css/pages.css` gaya halaman baru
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

