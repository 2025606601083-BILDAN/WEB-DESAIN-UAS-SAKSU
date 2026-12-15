/* booking.js — pilih cabang, isi form, hitung ringkasan, validasi, simpan ke LocalStorage */
(() => {
  const $ = (id) => document.getElementById(id);
  const form = $('formBooking');
  const param = new URLSearchParams(location.search);
  const FOTO_CABANG = (c) => (c.foto === false ? null : `img/b-${c.slug}.jpg`);

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const hariIni = new Date();
  const maks = new Date(); maks.setDate(maks.getDate() + 60);
  $('tanggal').min = iso(hariIni);
  $('tanggal').max = iso(maks);

  const SALAH = {}; // id isian -> pesan kesalahan
  const semuaBooking = () => Saksu.baca(KUNCI.booking, []);
  const terisi = (cabang, tgl, jam) =>
    semuaBooking().filter((b) => b.status !== 'dibatalkan' && b.cabang === cabang && b.tanggal === tgl && b.jam === jam).length;

  /* ---------- cabang ---------- */
  const pin = '<svg viewBox="0 0 40 40"><path d="M20 36s12-10.500 12-20a12 12 0 0 0-24 0c0 9.500 12 20 12 20Z"/><circle cx="20" cy="16" r="4"/></svg>';
  $('cabang').innerHTML = '<option value="">Pilih cabang</option>' + CABANG.map((c) => `<option value="${c.slug}">${c.nama}</option>`).join('');
  $('bgrid').innerHTML = CABANG.map((c) => {
    const foto = FOTO_CABANG(c);
    return `<li><button type="button" class="bcard" data-slug="${c.slug}" aria-pressed="false">
      <span class="bt"${foto ? ` style="background-image:url(${foto})"` : ''}>${foto ? '' : pin}</span>
      <span class="bn">${c.nama}</span><span class="bd">See Details →</span></button></li>`;
  }).join('');

  const dlg = $('dlgCabang');
  let dlgSlug = null;
  $('bgrid').addEventListener('click', (e) => {
    const b = e.target.closest('.bcard');
    if (!b) return;
    const c = Saksu.cariCabang(b.dataset.slug);
    dlgSlug = c.slug;
    const foto = FOTO_CABANG(c);
    $('cabFoto').hidden = !foto;
    if (foto) $('cabFoto').style.backgroundImage = `url(${foto})`;
    $('cabNama').textContent = c.nama;
    $('cabInfo').innerHTML = `<li><span>Area</span><span>${c.area}, Jawa Barat</span></li>
      <li><span>Telepon</span><span>08xx xxxx xxxx</span></li>
      <li><span>Jam buka</span><span>09.00 – 20.00</span></li>`;
    dlg.showModal();
  });
  $('cabPilih').addEventListener('click', () => {
    dlg.close();
    pilihCabang(dlgSlug);
    $('form').scrollIntoView({ behavior: 'smooth' });
  });

  function pilihCabang(slug) {
    $('cabang').value = slug || '';
    document.querySelectorAll('.bcard').forEach((b) => {
      const on = b.dataset.slug === slug;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    isiJam();
    ringkas();
  }
  $('cabang').addEventListener('change', () => pilihCabang($('cabang').value));

  /* ---------- treatment (sinkron dengan daftar dari halaman layanan) ---------- */
  const terpilihAwal = new Set(Saksu.keranjang());
  $('treatmentBox').innerHTML = Object.keys(KATEGORI).map((k) => `
    <fieldset class="grup"><legend>${KATEGORI[k].judul}</legend>
    ${TREATMENT.filter((t) => t.kat === k).map((t) => `
      <label class="cek"><input type="checkbox" name="treatment" value="${t.id}"${terpilihAwal.has(t.id) ? ' checked' : ''}>
      <span>${t.nama}</span><small>${Saksu.rupiah(t.harga)}</small></label>`).join('')}
    </fieldset>`).join('');
  $('treatmentBox').addEventListener('change', () => {
    Saksu.setKeranjang(dipilih().map((t) => t.id));
    if (SALAH.treatmentBox) periksa(); else ringkas();
  });
  const dipilih = () => [...form.querySelectorAll('[name=treatment]:checked')].map((i) => Saksu.cariTreatment(i.value));

  /* ---------- jam: slot penuh atau sudah lewat dinonaktifkan ---------- */
  function isiJam() {
    const sel = $('jam'), lama = sel.value;
    const cab = $('cabang').value, tgl = $('tanggal').value;
    const sekarang = iso(hariIni) === tgl ? hariIni.getHours() : -1;
    sel.innerHTML = '<option value="">Pilih jam</option>' + JAM_BUKA.map((j) => {
      const lewat = Number(j.slice(0, 2)) <= sekarang;
      const penuh = cab && tgl && terisi(cab, tgl, j) >= KAPASITAS_SLOT;
      return `<option value="${j}"${lewat || penuh ? ' disabled' : ''}>${j}${penuh ? ' (penuh)' : lewat ? ' (lewat)' : ''}</option>`;
    }).join('');
    if ([...sel.options].some((o) => o.value === lama && !o.disabled)) sel.value = lama;
  }
  $('tanggal').addEventListener('change', () => { isiJam(); ringkas(); });
  $('jam').addEventListener('change', ringkas);

  /* ---------- promo & ringkasan ---------- */
  function hitungPromo(items) {
    const kode = $('promo').value.trim().toUpperCase();
    if (!kode) return { kode: '', diskon: 0, pesan: '' };
    const p = PROMO[kode];
    if (!p) return { kode, diskon: 0, pesan: 'Kode promo tidak dikenal.', gagal: true };
    const r = p.hitung(items, $('tanggal').value);
    if (r.err) return { kode, diskon: 0, pesan: r.err, gagal: true };
    return { kode, diskon: r.diskon, pesan: `${p.judul}: potongan ${r.persen}% berhasil dipakai.` };
  }

  function ringkas() {
    const items = dipilih();
    const sub = items.reduce((t, i) => t + i.harga, 0);
    const pr = hitungPromo(items);
    const cab = Saksu.cariCabang($('cabang').value);
    $('promoPesan').textContent = pr.pesan;
    $('promoPesan').classList.toggle('gagal', !!pr.gagal);
    $('sumCabang').textContent = cab ? cab.nama : 'Belum dipilih';
    const tgl = $('tanggal').value;
    $('sumJadwal').textContent = tgl && $('jam').value
      ? `${new Date(tgl + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${$('jam').value}`
      : 'Belum dipilih';
    $('sumItems').innerHTML = items.length
      ? items.map((i) => `<li><span>${i.nama}</span><span>${Saksu.rupiah(i.harga)}</span></li>`).join('')
      : '<li class="kosong">Belum ada treatment dipilih</li>';
    $('sumDiskon').textContent = pr.diskon ? '− ' + Saksu.rupiah(pr.diskon) : '–';
    $('sumTotal').textContent = Saksu.rupiah(sub - pr.diskon);
    return { items, sub, pr };
  }
  $('promo').addEventListener('input', ringkas);
  $('promoBtn').addEventListener('click', ringkas);

  /* ---------- validasi ---------- */
  function tandai(id, pesan) {
    const e = $('err-' + id);
    if (e) e.textContent = pesan || '';
    const inp = $(id);
    if (inp) inp.setAttribute('aria-invalid', pesan ? 'true' : 'false');
    if (pesan) SALAH[id] = pesan; else delete SALAH[id];
  }

  function periksa() {
    const { items, pr } = ringkas();
    const hp = $('hp').value.replace(/[\s-]/g, '');
    tandai('cabang', $('cabang').value ? '' : 'Pilih salah satu cabang.');
    tandai('nama', $('nama').value.trim().length >= 3 ? '' : 'Isi nama lengkap minimal 3 huruf.');
    tandai('hp', /^(\+62|62|0)8\d{8,12}$/.test(hp) ? '' : 'Isi nomor WhatsApp yang valid, contoh 0812 3456 7890.');
    tandai('email', !$('email').value || /^\S+@\S+\.\S+$/.test($('email').value) ? '' : 'Format email belum benar.');
    const tgl = $('tanggal').value;
    tandai('tanggal', !tgl ? 'Pilih tanggal kunjungan.' : tgl < iso(hariIni) ? 'Tanggal sudah lewat.' : tgl > iso(maks) ? 'Booking maksimal 60 hari ke depan.' : '');
    const jam = $('jam').value;
    tandai('jam', !jam ? 'Pilih jam kunjungan.' : $('cabang').value && terisi($('cabang').value, tgl, jam) >= KAPASITAS_SLOT ? 'Jam ini sudah penuh, pilih jam lain.' : '');
    tandai('treatmentBox', items.length ? '' : 'Pilih minimal satu treatment.');
    tandai('promo', pr.gagal ? pr.pesan : '');
    return Object.keys(SALAH).length === 0;
  }

  function buatKode() {
    const huruf = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const ada = new Set(semuaBooking().map((b) => b.kode));
    let k;
    do {
      k = 'SKS-' + iso(hariIni).slice(2).replace(/-/g, '') + '-' + Array.from({ length: 4 }, () => huruf[Math.floor(Math.random() * huruf.length)]).join('');
    } while (ada.has(k));
    return k;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!periksa()) {
      const pertama = Object.keys(SALAH)[0];
      const target = pertama === 'treatmentBox' ? $(pertama).querySelector('input') : $(pertama);
      if (target) target.focus();
      Saksu.toast('Periksa lagi isian yang ditandai.');
      return;
    }
    const { items, sub, pr } = ringkas();
    const b = {
      kode: buatKode(), dibuat: new Date().toISOString(), status: 'aktif',
      cabang: $('cabang').value, nama: $('nama').value.trim(), hp: $('hp').value.trim(), email: $('email').value.trim(),
      tanggal: $('tanggal').value, jam: $('jam').value, catatan: $('catatan').value.trim(),
      items: items.map((i) => ({ id: i.id, nama: i.nama, harga: i.harga, durasi: i.durasi })),
      subtotal: sub, promo: pr.kode && !pr.gagal ? pr.kode : '', diskon: pr.diskon, total: sub - pr.diskon
    };
    if (!Saksu.simpan(KUNCI.booking, [...semuaBooking(), b])) {
      Saksu.toast('Browser menolak penyimpanan data. Coba buka lewat server lokal atau browser lain.');
      return;
    }
    Saksu.setKeranjang([]);
    location.href = 'konfirmasi.html?kode=' + encodeURIComponent(b.kode);
  });

  // validasi ulang saat isian diubah setelah pernah salah
  form.addEventListener('input', (e) => { if (SALAH[e.target.id]) periksa(); });

  /* ---------- nilai awal dari alamat (?cabang=…&promo=…) ---------- */
  if (param.get('promo') && PROMO[param.get('promo').toUpperCase()]) $('promo').value = param.get('promo').toUpperCase();
  isiJam();
  pilihCabang(Saksu.cariCabang(param.get('cabang')) ? param.get('cabang') : '');
})();

