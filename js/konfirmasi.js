/* konfirmasi.js — bukti booking berkode + riwayat booking di perangkat ini */
(() => {
  const $ = (id) => document.getElementById(id);
  const kode = new URLSearchParams(location.search).get('kode');
  const semua = () => Saksu.baca(KUNCI.booking, []);
  let saring = 'semua';
  let kodeBatal = null;

  const tanggalPanjang = (t) => new Date(t + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const namaCabang = (slug) => (Saksu.cariCabang(slug) || { nama: slug }).nama;
  const labelStatus = (s) => (s === 'dibatalkan' ? 'Dibatalkan' : 'Aktif');

  function bukti() {
    const b = semua().find((x) => x.kode === kode);
    $('bukti').hidden = !b;
    if (!b) {
      $('kosong').hidden = false;
      $('kosongTeks').textContent = kode ? `Kode ${kode} tidak ditemukan di perangkat ini.` : 'Belum ada booking yang tersimpan di perangkat ini.';
      return;
    }
    $('kosong').hidden = true;
    document.title = `Bukti ${b.kode} – Saksu`;
    $('bKode').textContent = b.kode;
    $('bStatus').textContent = labelStatus(b.status);
    $('bStatus').dataset.status = b.status;
    $('bJudul').textContent = b.status === 'dibatalkan' ? 'Booking dibatalkan' : 'Booking berhasil';
    $('bInfo').innerHTML = `
      <div><dt>Nama</dt><dd>${Saksu.esc(b.nama)}</dd></div>
      <div><dt>WhatsApp</dt><dd>${Saksu.esc(b.hp)}</dd></div>
      <div><dt>Cabang</dt><dd>${Saksu.esc(namaCabang(b.cabang))}</dd></div>
      <div><dt>Jadwal</dt><dd>${tanggalPanjang(b.tanggal)}, ${b.jam}</dd></div>
      ${b.catatan ? `<div><dt>Catatan</dt><dd>${Saksu.esc(b.catatan)}</dd></div>` : ''}`;
    $('bItems').innerHTML = b.items.map((i) => `<li><span>${Saksu.esc(i.nama)}<small>${i.durasi} menit</small></span><span>${Saksu.rupiah(i.harga)}</span></li>`).join('');
    $('bDiskonBaris').hidden = !b.diskon;
    $('bPromo').textContent = b.promo ? `Promo ${b.promo}` : 'Diskon';
    $('bDiskon').textContent = '− ' + Saksu.rupiah(b.diskon);
    $('bTotal').textContent = Saksu.rupiah(b.total);
    $('bBatal').hidden = b.status === 'dibatalkan';
  }

  function riwayat() {
    const daftar = semua().filter((b) => saring === 'semua' || b.status === saring).sort((a, b) => b.dibuat.localeCompare(a.dibuat));
    $('riwayatKosong').hidden = daftar.length > 0;
    $('riwayatKosong').textContent = semua().length ? 'Tidak ada booking dengan status ini.' : 'Riwayat masih kosong.';
    $('riwayat').innerHTML = daftar.map((b) => `
      <li class="${b.kode === kode ? 'now' : ''}">
        <a href="konfirmasi.html?kode=${encodeURIComponent(b.kode)}"><b>${b.kode}</b>
        <span>${namaCabang(b.cabang)} &middot; ${tanggalPanjang(b.tanggal)}, ${b.jam}</span></a>
        <span class="chip" data-status="${b.status}">${labelStatus(b.status)}</span>
      </li>`).join('');
  }

  document.querySelectorAll('[data-saring]').forEach((b) => b.addEventListener('click', () => {
    saring = b.dataset.saring;
    document.querySelectorAll('[data-saring]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    riwayat();
  }));

  $('bCetak').addEventListener('click', () => window.print());
  $('bBatal').addEventListener('click', () => { kodeBatal = kode; $('batalKode').textContent = kode; $('dlgBatal').showModal(); });
  $('batalYa').addEventListener('click', () => {
    const data = semua().map((b) => (b.kode === kodeBatal ? { ...b, status: 'dibatalkan' } : b));
    Saksu.simpan(KUNCI.booking, data);
    $('dlgBatal').close();
    Saksu.toast('Booking dibatalkan, slot jam dilepas.');
    bukti();
    riwayat();
  });

  bukti();
  riwayat();
})();

