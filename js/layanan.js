/* layanan.js — katalog treatment: tab kategori, pencarian, carousel, modal detail, tambah ke daftar booking */
(() => {
  const param = new URLSearchParams(location.search);
  let kat = KATEGORI[param.get('kategori')] ? param.get('kategori') : 'hair';
  let kata = '';

  const el = {
    banner: document.getElementById('layBanner'),
    bannerSrc: document.getElementById('layBannerSrc'),
    bannerImg: document.getElementById('layBannerImg'),
    judul: document.getElementById('layJudul'),
    tab: document.querySelectorAll('[data-kat]'),
    cari: document.getElementById('cari'),
    track: document.getElementById('katalog'),
    kosong: document.getElementById('kosong'),
    dlg: document.getElementById('dlgItem'),
    gambar: document.getElementById('itemGambar'),
    nama: document.getElementById('itemNama'),
    desk: document.getElementById('itemDesk'),
    meta: document.getElementById('itemMeta'),
    aksi: document.getElementById('itemAksi')
  };

  const tile = (t) => t.foto
    ? `<span class="tile" style="background-image:url(img/${t.foto}.webp);background-position:${t.pos || 'center'}"></span>`
    : `<span class="tile ikon">${IKON[t.ikon]}</span>`;

  function gambar() {
    const k = KATEGORI[kat];
    el.banner.style.setProperty('--pos', k.posisi);
    el.bannerSrc.srcset = `img/${k.banner}-sm.webp 768w, img/${k.banner}.webp 1344w`;
    el.bannerImg.src = `img/${k.banner}.jpg`;
    el.bannerImg.alt = k.alt;
    el.judul.textContent = k.judul;
    document.title = `${k.judul} – Saksu`;
    el.tab.forEach((b) => b.setAttribute('aria-pressed', b.dataset.kat === kat));

    const daftar = TREATMENT.filter((t) => t.kat === kat && t.nama.toLowerCase().includes(kata));
    el.kosong.hidden = daftar.length > 0;
    el.track.innerHTML = daftar.map((t) => `
      <li><button class="item" data-id="${t.id}">${tile(t)}
        <h2 class="nm">${t.nama}</h2><span class="meta">${Saksu.rupiah(t.harga)} &middot; ${t.durasi} menit</span></button></li>`).join('');
    el.track.scrollLeft = 0;
  }

  function bukaDetail(id) {
    const t = Saksu.cariTreatment(id);
    if (!t) return;
    el.gambar.hidden = !t.foto;
    if (t.foto) { el.gambar.style.backgroundImage = `url(img/${t.foto}.webp)`; el.gambar.style.backgroundPosition = t.pos || 'center'; }
    el.nama.textContent = t.nama;
    el.desk.textContent = t.desk;
    el.meta.innerHTML = `<li><span>Harga mulai</span><span>${Saksu.rupiah(t.harga)}</span></li>
      <li><span>Durasi</span><span>${t.durasi} menit</span></li>
      <li><span>Kategori</span><span>${KATEGORI[t.kat].judul}</span></li>`;
    tombolAksi(t);
    el.dlg.showModal();
  }

  function tombolAksi(t) {
    const ada = Saksu.keranjang().includes(t.id);
    el.aksi.innerHTML = ada
      ? `<button class="btn" data-toggle="${t.id}">Hapus dari booking</button><a class="tautan" href="booking.html#form">Lanjut booking</a>`
      : `<button class="btn" data-toggle="${t.id}">Tambah ke booking</button>`;
  }

  el.aksi.addEventListener('click', (e) => {
    const b = e.target.closest('[data-toggle]');
    if (!b) return;
    const t = Saksu.cariTreatment(b.dataset.toggle);
    let isi = Saksu.keranjang();
    if (isi.includes(t.id)) { isi = isi.filter((x) => x !== t.id); Saksu.toast(`${t.nama} dihapus dari daftar booking`); }
    else { isi.push(t.id); Saksu.toast(`${t.nama} masuk daftar booking`); }
    Saksu.setKeranjang(isi);
    tombolAksi(t);
  });

  el.track.addEventListener('click', (e) => {
    const b = e.target.closest('.item');
    if (b) bukaDetail(b.dataset.id);
  });

  el.tab.forEach((b) => b.addEventListener('click', () => {
    kat = b.dataset.kat;
    history.replaceState(null, '', '?kategori=' + kat);
    gambar();
  }));

  el.cari.addEventListener('input', () => { kata = el.cari.value.trim().toLowerCase(); gambar(); });

  // panah carousel menggeser satu layar
  document.querySelectorAll('[data-geser]').forEach((b) => b.addEventListener('click', () => {
    el.track.scrollBy({ left: Number(b.dataset.geser) * el.track.clientWidth * 0.9, behavior: 'smooth' });
  }));

  // tautan dari beranda: layanan.html?item=haircut
  const awal = Saksu.cariTreatment(param.get('item'));
  if (awal) kat = awal.kat;
  gambar();
  if (awal) bukaDetail(awal.id);
})();
