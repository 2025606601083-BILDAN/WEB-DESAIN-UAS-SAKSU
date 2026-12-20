# SAKSU – Salon Kelompok Satu (mengambil studi kasus no 6)

Website booking salon (prototype) mengikuti tampilan anatasalon.id sesuai token desain proyek.
Dibuat dengan HTML5, CSS3, JavaScript dasar, dan framework **Tailwind CSS** 

## Kelompok 1 — Kelas STI3B 

Daftar anggota kelompok:

1. Bildan Ferly Nugraha 2025606601083
2. Indah Zahrotul Aini 2025606601031
3. Silmi Uzma 2025606601065
4. Muhammad Adnan Rizki Abdillah 2025606601082
5. Affan Cahya Sadio 2025606601052

## Cara membuka
Buka `index.html` di browser. Tailwind sudah dikompilasi menjadi `css/tailwind.css`, jadi tata letak tampil tanpa internet. Hanya font Montserrat yang dimuat dari Google Fonts (tanpa font itu, tampil dengan font sistem).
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
| `cabang.html` | Detail cabang (`?cabang=emong`): hero foto, alamat, jam buka, Book Now, Get Direction, tab Women/Men, "Get your Treatment." dan "The Menu" (sidebar, harga Weekday/Weekend, foto) |

## Beranda: slider hero
4 slide gambar (Beauty Begins Here, Women Treatment, Men Treatment, K-Perm), pindah otomatis tiap 6 detik. Bisa digeser dengan jari atau mouse, tombol panah, titik, atau tombol panah keyboard. Berhenti saat disorot atau difokus, dan tidak berpindah otomatis jika perangkat memilih "kurangi gerakan".

## Framework: Tailwind CSS
**Dipilih: Tailwind CSS v3 (dikompilasi dengan CLI, tanpa Play CDN).**

## Struktur
- `tailwind.config.js` dan `src/tailwind.css` sumber build Tailwind (token warna, jarak, ukuran huruf dari token desain proyek); hasilnya `css/tailwind.css`
- `css/style.css` token desain, reset, dan komponen; `css/pages.css` komponen halaman (CSS kustom)
- `js/data.js` data cabang, treatment, promo
- `js/main.js` fungsi bersama (LocalStorage, tema gelap, menu, badge keranjang, toast, slider)
- `js/cabang.js` halaman detail cabang
- `js/layanan.js`, `js/promosi.js`, `js/booking.js`, `js/konfirmasi.js`, `js/tentang.js` logika tiap halaman
- `img/` semua foto (WebP + JPG), `img/treatment/` foto tiap treatment

## Data di LocalStorage
`saksu_booking` (daftar booking), `saksu_keranjang` (treatment pilihan), `saksu_tema` (light/dark), `saksu_pesan` (pesan Customer Service).

## Aturan booking
- Satu slot (cabang + tanggal + jam) maksimal 2 booking aktif; membatalkan booking melepas slot.
- Booking maksimal 60 hari ke depan.
- Kode promo `WAXING` (Senin–Kamis, 40% waxing saja atau 50% jika bersama treatment lain) dan `ONEDAY30` (11 November 2026, sudah berakhir).

Harga, durasi, nomor telepon, alamat cabang, dan ulasan pelanggan (Rina A., Dimas P., Sinta W.) adalah data contoh.
