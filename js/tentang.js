(taruh kodingan yang dikasih disini)
/* tentang.js — form Customer Service (simulasi): validasi lalu simpan ke LocalStorage */
(() => {
  const dlg = document.getElementById('dlgPesan');
  const form = document.getElementById('formPesan');
  const $ = (id) => document.getElementById(id);
  document.getElementById('btnCS').addEventListener('click', () => dlg.showModal());

  const aturan = {
    pNama: (v) => (v.length >= 3 ? '' : 'Isi nama minimal 3 huruf.'),
    pKontak: (v) => (/^\S+@\S+\.\S+$/.test(v) || /^(\+62|62|0)8\d{8,12}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Isi email atau nomor WhatsApp yang valid.'),
    pIsi: (v) => (v.length >= 10 ? '' : 'Tulis pesan minimal 10 karakter.')
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let pertama = null;
    Object.keys(aturan).forEach((id) => {
      const salah = aturan[id]($(id).value.trim());
      $('err-' + id).textContent = salah;
      $(id).setAttribute('aria-invalid', salah ? 'true' : 'false');
      if (salah && !pertama) pertama = $(id);
    });
    if (pertama) { pertama.focus(); return; }
    const daftar = Saksu.baca(KUNCI.pesan, []);
    daftar.push({ nama: $('pNama').value.trim(), kontak: $('pKontak').value.trim(), isi: $('pIsi').value.trim(), waktu: new Date().toISOString() });
    Saksu.simpan(KUNCI.pesan, daftar);
    form.reset();
    dlg.close();
    Saksu.toast('Pesan tersimpan. Ini simulasi, belum dikirim ke server.');
  });
})();
