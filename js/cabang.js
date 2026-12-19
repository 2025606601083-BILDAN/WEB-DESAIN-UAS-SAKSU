/* cabang.js — halaman detail cabang: hero, tab Women/Men, "Get your Treatment", dan "The Menu".
   Cabang dipilih lewat alamat: cabang.html?cabang=emong (&untuk=men). Data dari js/data.js. */
(() => {
  const $ = (id) => document.getElementById(id);
  const param = new URLSearchParams(location.search);
  const c = Saksu.cariCabang(param.get('cabang'));

  /* tanpa ?cabang yang valid: tampilkan daftar semua cabang */
  if (!c) {
    $('cbDetail').hidden = true;
    $('cbSemua').hidden = false;
    document.title = 'Pilih Cabang – Saksu';
    $('cbPilih').innerHTML = CABANG.map((x) => `<li><a class="bcard" href="cabang.html?cabang=${x.slug}">
      <span class="bt" style="background-image:url(img/b-${x.slug}.webp)"></span>
      <span class="bn">${x.nama}</span><span class="bd">See Details →</span></a></li>`).join('');
    return;
  }

  let untuk = param.get('untuk') === 'men' ? 'men' : 'women';
  const urut = Object.keys(KATEGORI);

  /* ---------- hero ---------- */
  document.title = `${c.nama} – Saksu`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = `${c.nama}: alamat, jam buka ${INFO_CABANG.jam}, daftar treatment dan harga. Booking online di Saksu ${c.area}.`;
  $('cbNama').textContent = c.nama;
  $('cbAlamat').textContent = alamatCabang(c);
  $('cbJam').textContent = INFO_CABANG.jam;
  $('cbTelp').textContent = INFO_CABANG.telepon;
  $('cbSrc').srcset = `img/b-${c.slug}.webp`;
  const foto = $('cbFoto');
  foto.src = `img/b-${c.slug}.jpg`;
  foto.alt = `Suasana ${c.nama}`;
  $('cbBook').href = `booking.html?cabang=${encodeURIComponent(c.slug)}#form`;
  $('cbArah').href = petaUrl(c);
  $('cbArah').setAttribute('aria-label', `Get Direction ke ${c.nama} (buka di tab baru)`);

  /* treatment yang tampil di tab aktif */
  const daftarUntuk = () => TREATMENT.filter((t) => untuk === 'women' || !TREATMENT_MEN_KECUALI.includes(t.id));

  /* ---------- Get your Treatment + The Menu ---------- */
  $('cbBuka').textContent = INFO_CABANG.jam + ' WIB';
  const IKON_KAT = {
    hair: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="M8 16.500 18 4M16 16.500 6 4"/></svg>',
    face: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="6" ry="8"/><path d="M9.500 11h.01M14.500 11h.01M9.500 15.500q2.500 2 5 0"/></svg>',
    body: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20c-3-1-6-4-6-9 3 0 5 1.500 6 4 1-2.500 3-4 6-4 0 5-3 8-6 9Z"/><path d="M12 15c0-3 0-6 0-9"/></svg>'
  };
  function gambar() {
    const semua = daftarUntuk();
    $('cbDaftar').innerHTML = urut.map((k) => {
      const isi = semua.filter((t) => t.kat === k);
      return isi.length ? `<div><h3>${IKON_KAT[k] || ''}${KATEGORI[k].judul}</h3><ul>${isi.map((t) => `<li><a href="#tm-${t.id}">${t.nama}</a></li>`).join('')}</ul></div>` : '';
    }).join('');

    $('cbSide').innerHTML = urut.map((k) => {
      const isi = semua.filter((t) => t.kat === k);
      return isi.length ? `<li class="grp" aria-hidden="true">${KATEGORI[k].judul}</li>` + isi.map((t) => `<li><a href="#tm-${t.id}" data-tm="tm-${t.id}">${t.nama}</a></li>`).join('') : '';
    }).join('');

    $('cbMenu').innerHTML = semua.map((t) => `
      <article class="tm" id="tm-${t.id}" aria-labelledby="h-${t.id}">
        <div>
          <p class="label">${KATEGORI[t.kat].judul}</p>
          <h3 id="h-${t.id}">${t.nama}</h3>
          <p>${t.desk}</p>
          <table class="harga">
            <caption class="sr-only">Harga ${t.nama} di ${c.nama}</caption>
            <thead><tr><th scope="col">Weekday</th><th scope="col">Weekend</th></tr></thead>
            <tbody><tr><td>${Saksu.rupiah(t.harga)}</td><td>${Saksu.rupiah(t.harga)}</td></tr></tbody>
          </table>
          <p class="catat">Durasi sekitar ${t.durasi} menit. Harga contoh, sama untuk Weekday dan Weekend.</p>
          <div class="aksi">
            <button class="btn" type="button" data-book="${t.id}">Book Treatment <span aria-hidden="true">→</span></button>
            <a class="lain" href="layanan.html?kategori=${t.kat}">Lihat Treatment Lainnya <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <picture><source type="image/webp" srcset="img/${t.foto}.webp">
          <img src="img/${t.foto}.jpg" width="800" height="450" loading="lazy" decoding="async" alt="Foto treatment ${t.nama}"></picture>
      </article>`).join('');
    pantau();
  }

  /* Book Treatment: masukkan treatment ke daftar booking (keranjang yang sama dengan halaman Layanan), lalu buka booking dengan cabang ini */
  $('cbMenu').addEventListener('click', (e) => {
    const b = e.target.closest('[data-book]');
    if (!b) return;
    const t = Saksu.cariTreatment(b.dataset.book);
    const isi = Saksu.keranjang();
    if (!isi.includes(t.id)) { isi.push(t.id); Saksu.setKeranjang(isi); }
    location.href = `booking.html?cabang=${encodeURIComponent(c.slug)}#form`;
  });

  /* sidebar menandai treatment yang sedang terlihat */
  let pengamat;
  function pantau() {
    if (pengamat) pengamat.disconnect();
    if (!('IntersectionObserver' in window)) return;
    const tautan = [...$('cbSide').querySelectorAll('a')];
    const tandai = (id) => tautan.forEach((a) => a.setAttribute('aria-current', a.dataset.tm === id));
    pengamat = new IntersectionObserver((daftar) => {
      const tampak = daftar.filter((d) => d.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (tampak) tandai(tampak.target.id);
    }, { rootMargin: '-20% 0px -65% 0px' });
    $('cbMenu').querySelectorAll('.tm').forEach((a) => pengamat.observe(a));
    if (tautan[0]) tandai(tautan[0].dataset.tm);
  }

  /* ---------- tab Women / Men ---------- */
  const tab = [...document.querySelectorAll('[data-untuk]')];
  function pasangTab() {
    tab.forEach((b) => {
      const on = b.dataset.untuk === untuk;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
    $('cbKonten').setAttribute('aria-labelledby', untuk === 'men' ? 'tabMen' : 'tabWomen');
  }
  tab.forEach((b, i) => {
    b.addEventListener('click', () => {
      untuk = b.dataset.untuk;
      const u = new URLSearchParams(location.search); u.set('untuk', untuk);
      history.replaceState(null, '', '?' + u.toString());
      pasangTab(); gambar();
    });
    b.addEventListener('keydown', (e) => {   // panah kiri/kanan memindah tab
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const lain = tab[(i + 1) % tab.length];
      lain.focus(); lain.click();
    });
  });
  pasangTab();
  gambar();
})();
