/* data.js — data dummy Saksu Salon (cabang, treatment, promo).
   Dipakai bersama oleh semua halaman; tidak ada isi yang diambil dari server. */

const KUNCI = {
  booking: 'saksu_booking',   // daftar booking yang tersimpan
  keranjang: 'saksu_keranjang', // id treatment yang dipilih sebelum booking
  tema: 'saksu_tema',         // 'light' | 'dark'
  pesan: 'saksu_pesan'        // pesan dari form Customer Service
};

const CABANG = [
  { slug: 'emong', nama: 'Saksu Emong', area: 'Emong' },
  { slug: 'setrasari', nama: 'Saksu Setrasari', area: 'Setrasari' },
  { slug: 'cihapit', nama: 'Saksu Cihapit', area: 'Cihapit' },
  { slug: 'gandapura54', nama: 'Saksu Gandapura 54', area: 'Gandapura' },
  { slug: 'pasirkaliki', nama: 'Saksu Pasirkaliki', area: 'Pasirkaliki' },
  { slug: 'banteng', nama: 'Saksu Banteng 32', area: 'Banteng' },
  { slug: 'gandapura73', nama: 'Saksu Gandapura 73', area: 'Gandapura' },
  { slug: 'soetta', nama: 'Saksu Soekarno Hatta', area: 'Soekarno Hatta' },
  { slug: 'arcamanik', nama: 'Saksu Arcamanik', area: 'Arcamanik' },
  { slug: 'mikomall', nama: 'Saksu Miko Mall', area: 'Miko Mall' },
  { slug: 'margacinta', nama: 'Saksu Margacinta', area: 'Margacinta' },
  { slug: 'bojongsoang', nama: 'Saksu Bojongsoang', area: 'Bojongsoang' },
  { slug: 'cimahi', nama: 'Saksu Cimahi', area: 'Cimahi' },
  { slug: 'padalarang', nama: 'Saksu Padalarang', area: 'Padalarang' }
];

/* info bersama semua cabang (data contoh, sama seperti yang dulu tampil di kartu cabang) */
const INFO_CABANG = { jam: '09.00 – 20.00', telepon: '08xx xxxx xxxx', kota: 'Jawa Barat' };
const alamatCabang = (c) => `${c.area}, ${INFO_CABANG.kota}`;
const petaUrl = (c) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Saksu Salon ' + c.area + ' Jawa Barat');
/* treatment yang ditampilkan di tab Men (sisanya tampil di tab Women) */
const TREATMENT_MEN_KECUALI = ['hair-up', 'sanggul'];

const KATEGORI = {
  hair: { judul: 'Hair Treatment', banner: 'hero-4', posisi: 'center 8%', alt: 'Tiga model dengan rambut ikal dan bergelombang hasil hair treatment Saksu' },
  face: { judul: 'Face Treatment', banner: 'hero-2', posisi: 'center 25%', alt: 'Dua model dengan kulit wajah segar hasil face treatment Saksu' },
  body: { judul: 'Body Treatment', banner: 'why', posisi: 'center 55%', alt: 'Ruang body treatment Saksu dengan bathtub dan tempat pijat' }
};

/* ikon garis sederhana untuk treatment yang belum punya foto */
const IKON = {
  gunting: '<svg viewBox="0 0 50 50"><circle cx="14" cy="38" r="5"/><circle cx="36" cy="38" r="5"/><path d="M17 34 34 8M33 34 16 8"/></svg>',
  wajah: '<svg viewBox="0 0 50 50"><ellipse cx="25" cy="25" rx="12" ry="16"/><path d="M19 22h2M29 22h2M20 32q5 4 10 0"/></svg>',
  batu: '<svg viewBox="0 0 50 50"><ellipse cx="25" cy="38" rx="16" ry="6"/><ellipse cx="25" cy="27" rx="11" ry="5"/><ellipse cx="25" cy="17" rx="6" ry="4"/></svg>',
  botol: '<svg viewBox="0 0 50 50"><rect x="15" y="22" width="20" height="22"/><rect x="21" y="12" width="8" height="10"/><path d="M25 12V5"/></svg>',
  tetes: '<svg viewBox="0 0 50 50"><path d="M25 6C18 17 14 23 14 30a11 11 0 0 0 22 0c0-7-4-13-11-24Z"/></svg>',
  daun: '<svg viewBox="0 0 50 50"><path d="M10 40C10 20 22 10 40 10c0 18-10 30-30 30Z"/><path d="M10 40 28 22"/></svg>'
};

/* harga (rupiah) dan durasi (menit) hanya contoh untuk simulasi */
const TREATMENT = [
  { id: 'haircut', kat: 'hair', nama: 'Haircut', durasi: 45, harga: 65000, foto: 'treatment/haircut', ikon: 'gunting',
    desk: 'Potong rambut sesuai bentuk wajah dan kebiasaan Anda, termasuk keramas dan blow dry rapi.' },
  { id: 'creambath', kat: 'hair', nama: 'Creambath', durasi: 60, harga: 85000, foto: 'treatment/creambath', ikon: 'daun',
    desk: 'Perawatan krim untuk rambut kering dan kusam, ditutup pijat kepala dan bahu yang menenangkan.' },
  { id: 'curly', kat: 'hair', nama: 'Curly', durasi: 120, harga: 350000, foto: 'treatment/curly', ikon: 'gunting',
    desk: 'Pembentukan ikal natural dengan hasil lembut dan mudah ditata sehari-hari.' },
  { id: 'hair-up', kat: 'hair', nama: 'Hair Up Styling', durasi: 60, harga: 150000, foto: 'treatment/hair-up-styling', ikon: 'gunting',
    desk: 'Tata rambut model sanggul modern atau ikat tinggi untuk acara pesta dan wisuda.' },
  { id: 'sanggul', kat: 'hair', nama: 'Sanggul', durasi: 75, harga: 175000, foto: 'treatment/sanggul', ikon: 'gunting',
    desk: 'Sanggul tradisional maupun modern lengkap dengan aksesori sederhana.' },
  { id: 'k-perm', kat: 'hair', nama: 'K-Perm', durasi: 150, harga: 650000, foto: 'treatment/k-perm', ikon: 'gunting',
    desk: 'Perm gaya Korea dengan gelombang halus yang tetap terlihat rapi saat rambut tumbuh.' },
  { id: 'facial-basic', kat: 'face', nama: 'Facial Basic', durasi: 60, harga: 120000, foto: 'treatment/facial', ikon: 'wajah',
    desk: 'Pembersihan wajah menyeluruh, ekstraksi ringan, masker, dan pijat wajah.' },
  { id: 'facial-acne', kat: 'face', nama: 'Acne Care Facial', durasi: 75, harga: 150000, foto: 'treatment/facial', ikon: 'wajah',
    desk: 'Perawatan untuk kulit berjerawat dengan produk yang menenangkan dan tidak membuat iritasi.' },
  { id: 'facial-glow', kat: 'face', nama: 'Brightening Facial', durasi: 75, harga: 175000, foto: 'treatment/totok-aura', ikon: 'wajah',
    desk: 'Membantu wajah tampak lebih cerah dan segar lewat serangkaian masker dan serum.' },
  { id: 'eyebrow', kat: 'face', nama: 'Eyebrow Shaping', durasi: 20, harga: 45000, foto: 'treatment/make-up', ikon: 'wajah',
    desk: 'Merapikan alis mengikuti bentuk alami wajah Anda.' },
  { id: 'back-therapy', kat: 'body', nama: 'Back Therapy', durasi: 45, harga: 110000, foto: 'treatment/back-therapy', ikon: 'daun',
    desk: 'Pijat punggung dan bahu untuk melepas pegal setelah seharian duduk atau bekerja.' },
  { id: 'foot-stone', kat: 'body', nama: 'Foot Stone Reflexy', durasi: 60, harga: 130000, foto: 'treatment/foot-stone', ikon: 'batu',
    desk: 'Refleksi kaki dengan batu hangat untuk melancarkan peredaran darah dan membuat kaki ringan.' },
  { id: 'manicure-pedicure', kat: 'body', nama: 'Manicure Pedicure', durasi: 75, harga: 140000, foto: 'treatment/manicure', ikon: 'botol',
    desk: 'Merawat kuku tangan dan kaki, termasuk perapian kutikula dan pelembap.' },
  { id: 'body-massage', kat: 'body', nama: 'Body Massage', durasi: 90, harga: 200000, foto: 'treatment/aromatherapy-massage', ikon: 'daun',
    desk: 'Pijat seluruh tubuh dengan tekanan yang bisa Anda atur bersama therapist.' },
  { id: 'body-scrub', kat: 'body', nama: 'Body Scrub', durasi: 60, harga: 160000, foto: 'treatment/ratus-angel', ikon: 'daun',
    desk: 'Lulur untuk mengangkat sel kulit mati sehingga kulit terasa halus.' },
  { id: 'waxing', kat: 'body', nama: 'Waxing', durasi: 30, harga: 90000, foto: 'treatment/waxing', ikon: 'tetes',
    desk: 'Penghilangan bulu per area dengan wax lembut. Tersedia promo setiap Senin sampai Kamis.' }
];

const JAM_BUKA = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];
const KAPASITAS_SLOT = 2; // maksimal booking aktif per cabang, tanggal, dan jam

/* Promo. Fungsi hitung() menerima item yang dipilih dan tanggal booking (YYYY-MM-DD),
   lalu mengembalikan {diskon, persen} atau {err} berisi alasan promo tidak bisa dipakai. */
const jumlahHarga = (items) => items.reduce((t, i) => t + i.harga, 0);

const PROMO = {
  WAXING: {
    judul: 'Waxing Promo',
    ket: 'Setiap Senin sampai Kamis. Diskon 40% untuk waxing saja, 50% jika waxing diambil bersama treatment lain.',
    aktif: () => { const h = new Date().getDay(); return h >= 1 && h <= 4; },
    pesanTidakAktif: 'Berlaku Senin sampai Kamis',
    hitung(items, tgl) {
      if (!tgl) return { err: 'Pilih tanggal booking dulu.' };
      const hari = new Date(tgl + 'T00:00:00').getDay();
      if (hari < 1 || hari > 4) return { err: 'Promo waxing hanya berlaku untuk tanggal Senin sampai Kamis.' };
      const wax = items.filter((i) => i.id === 'waxing');
      if (!wax.length) return { err: 'Tambahkan treatment Waxing untuk memakai promo ini.' };
      const persen = items.length > wax.length ? 50 : 40;
      return { persen, diskon: Math.round(jumlahHarga(wax) * persen / 100) };
    }
  },
  ONEYEARPROMO: {
    judul: 'Get One Year Limited Discount 30%',
    ket: 'Diskon 30% untuk semua treatment di semua cabang, selama setahun.',
    aktif: () => new Date().toISOString().slice(0, 10) <= '2027-01-11',
    pesanTidakAktif: 'Sudah berakhir',
    hitung(items, tgl) {
      if (tgl !== '2027-11-11') return { err: 'Promo ini hanya berlaku hingga 2027.' };
      return { persen: 30, diskon: Math.round(jumlahHarga(items) * 0.3) };
    }
  }
};
