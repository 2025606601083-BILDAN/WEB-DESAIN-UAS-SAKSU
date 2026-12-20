# SAKSU – Salon Kelompok Satu

Website booking salon (prototype) mengikuti tampilan anatasalon.id sesuai token desain proyek.
Dibuat dengan HTML5, CSS3, JavaScript dasar, dan framework **Tailwind CSS** (lihat bagian Framework di bawah).

## Kelompok 1 — Kelas B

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
**Dipilih: Tailwind CSS v3 (dikompilasi dengan CLI, tanpa Play CDN).** Alasan dibanding Bootstrap:

| Pertimbangan | Tailwind CSS | Bootstrap 5 |
|---|---|---|
| Efek ke tampilan yang sudah jadi | Hanya utilitas, tidak membawa gaya komponen. Dengan `preflight: false` tidak ada reset yang ikut berubah, jadi visual tetap sama. | Membawa gaya sendiri (Reboot, tombol, kartu, form, navbar). Harus ditimpa banyak CSS agar tetap bergaya pill, krem, dan abu seperti sekarang. |
| Kecocokan dengan desain | Token desain proyek (warna, jarak 4/16/20/32/104px, ukuran huruf 15px) dipetakan di `tailwind.config.js`, misalnya `py-lg`, `gap-sm`, `text-body`, `bg-beige`. | Skala jarak dan breakpoint bawaan (kelipatan 0,25 rem, 576/768/992) tidak sama dengan token desain. |
| Mode gelap | Warna memakai variabel CSS yang sama, jadi mode gelap tetap otomatis. | Perlu menyesuaikan variabel tema Bootstrap. |
| Pengerjaan | Bisa dipasang bertahap per elemen. | Cenderung mengganti markup ke komponen Bootstrap, sehingga tampilan ikut berubah. |

**Yang dikerjakan Tailwind** (markup statis di keenam halaman): container (`mx-auto max-w-page px-sm`), padding bagian (`py-lg`), grid dan flex (`grid`, `grid-cols-*`, `flex`, `gap-*`, `items-*`, `justify-*`), responsif (`sm:`, `md:`, `lg:`), jarak, ukuran huruf, warna, border, dan varian `hover:`, `group-hover:`, `print:`. Kerangka header (bar dan nav), footer, beranda, booking, promosi, tentang, dan konfirmasi sudah memakai utilitas.

**Yang tetap CSS kustom** (alasannya tidak bisa atau tidak praktis dengan utilitas): token dan mode gelap, slider hero dan fade, dropdown menu, dialog, gaya form dan status validasi, poster promo, kartu yang dibuat lewat JavaScript (`.item`, `.bcard`, `.promo`, `.daftar`), serta gambar latar yang memakai variabel CSS.

**Pemeriksaan:** tampilan sebelum dan sesudah dibandingkan per piksel pada 6 halaman di lebar 375, 768, dan 1280 (termasuk mode gelap), ditambah dropdown menu, dialog, dan tampilan cetak. Hasilnya sama. Satu-satunya selisih adalah 1 piksel di halaman Layanan tanpa perbedaan warna yang terlihat.

**Build ulang Tailwind** (hanya perlu bila menambah kelas utilitas baru di HTML/JS):
`npx tailwindcss@3 -c tailwind.config.js -i src/tailwind.css -o css/tailwind.css --minify`

## Perbaikan terbaru
1. **Gambar terpotong**: banner layanan, tentang, dan booking memakai rasio 16:9 (3:2 di HP) dengan tinggi minimal 420px di desktop dan posisi gambar per kategori. Slider beranda punya posisi khusus untuk layar HP.
2. **Detail cabang** (mengikuti mockup): klik cabang (menu Cabang maupun kartu di halaman Booking) membuka `cabang.html?cabang=<slug>`. Isinya hero foto bersudut bulat dengan nama, alamat, jam buka, telepon, tombol Book Now dan Get Direction; tab Women/Men; "Get your Treatment." tiga kolom (Hair, Face, Body); lalu "The Menu" dengan sidebar yang bisa diklik untuk lompat ke treatment, tabel harga Weekday/Weekend, tombol Book Treatment (memasukkan treatment ke daftar booking dan membuka `booking.html?cabang=<slug>#form`), tautan Lihat Treatment Lainnya, dan foto treatment 16:9 di kanan. Data dari `js/data.js`; harga memakai harga treatment yang sudah ada (Weekday dan Weekend sama). Tab Men menyembunyikan Hair Up Styling dan Sanggul (`TREATMENT_MEN_KECUALI` di `js/data.js`). Mode gelap didukung.
3. **Lighthouse**: gambar WebP (dengan fallback JPG), ukuran sesuai tampil, preload gambar hero, Tailwind lokal, font dan script tidak memblokir render, kontras warna, urutan heading, dan tinggi tempat gambar tetap agar tidak ada layout shift.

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
