/* promosi.js — status promo dihitung dari tanggal hari ini */
(() => {
  document.querySelectorAll('[data-promo]').forEach((kartu) => {
    const kode = kartu.dataset.promo;
    const p = PROMO[kode];
    const aktif = p.aktif();
    kartu.querySelector('.stat').textContent = aktif ? 'Bisa dipakai sekarang' : p.pesanTidakAktif;
    const tombol = kartu.querySelector('.btn');
    if (aktif) {
      tombol.href = `booking.html?promo=${kode}#form`;
    } else {
      tombol.removeAttribute('href');
      tombol.setAttribute('aria-disabled', 'true');
      tombol.textContent = 'Tidak tersedia';
    }
  });
})();

