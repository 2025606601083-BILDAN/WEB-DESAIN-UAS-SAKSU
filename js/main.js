/* main.js — dipakai semua halaman: penyimpanan, tema gelap, menu, keranjang, toast, slider beranda */
const Saksu = (() => {
  const baca = (k, awal) => {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : awal; } catch (e) { return awal; }
  };
  const simpan = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  };
  const rupiah = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');
  const cariTreatment = (id) => TREATMENT.find((t) => t.id === id);
  const cariCabang = (slug) => CABANG.find((c) => c.slug === slug);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* keranjang: id treatment yang akan dibawa ke halaman booking */
  const keranjang = () => baca(KUNCI.keranjang, []).filter((id) => cariTreatment(id));
  function setKeranjang(daftar) { simpan(KUNCI.keranjang, daftar); tampilBadge(); }
  function tampilBadge() {
    const b = document.getElementById('cartCount');
    if (!b) return;
    const n = keranjang().length;
    b.textContent = n;
    b.hidden = n === 0;
  }

  /* toast kecil untuk umpan balik setelah aksi */
  let timerToast;
  function toast(teks) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.append(el);
    }
    el.textContent = teks;
    el.classList.add('show');
    clearTimeout(timerToast);
    timerToast = setTimeout(() => el.classList.remove('show'), 2800);
  }

  /* dialog: tombol [data-tutup] dan klik di luar kotak menutup dialog */
  function pasangDialog(dlg) {
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-tutup]')) dlg.close(); });
  }

  function tema() {
    return document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  function mulai() {
    // tema gelap
    const tombolTema = document.getElementById('temaBtn');
    const labelTema = () => tombolTema && tombolTema.setAttribute('aria-pressed', tema() === 'dark');
    labelTema();
    if (tombolTema) tombolTema.addEventListener('click', () => {
      const baru = tema() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = baru;
      simpan(KUNCI.tema, baru);
      labelTema();
    });

    // menu cabang
    const menu = document.getElementById('cabangMenu');
    if (menu) menu.innerHTML = CABANG.map((c) => `<li><a href="booking.html?cabang=${c.slug}#form">${c.nama}</a></li>`).join('');

    // tandai menu aktif
    const halaman = document.body.dataset.halaman;
    document.querySelectorAll('nav [data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === halaman));

    tampilBadge();
    document.querySelectorAll('dialog').forEach(pasangDialog);
    slider();
  }

  /* slider hero beranda: 4 gambar. Otomatis tiap 6 detik,
     bisa digeser dengan jari atau mouse, panah di layar, titik, dan tombol panah keyboard. */
  function slider() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const slide = [...hero.querySelectorAll('.slide')];
    const titik = document.getElementById('dots');
    const kurangGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sekarang = 0, jam, jeda = false;
    slide.forEach((_, k) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Slide ' + (k + 1));
      b.onclick = () => pergi(k);
      titik.append(b);
    });
    function pergi(n) {
      sekarang = (n + slide.length) % slide.length;
      slide.forEach((s, k) => {
        const aktif = k === sekarang;
        s.classList.toggle('on', aktif);
        s.inert = !aktif;
        titik.children[k].setAttribute('aria-current', aktif);
      });
      putar();
    }
    function putar() {
      clearTimeout(jam);
      if (kurangGerak || jeda) return;
      jam = setTimeout(() => pergi(sekarang + 1), Number(slide[sekarang].dataset.durasi) || 6000);
    }
    function tahan(nilai) { jeda = nilai; nilai ? clearTimeout(jam) : putar(); }
    document.getElementById('prev').onclick = () => pergi(sekarang - 1);
    document.getElementById('next').onclick = () => pergi(sekarang + 1);
    hero.addEventListener('mouseenter', () => tahan(true));
    hero.addEventListener('mouseleave', () => tahan(false));
    hero.addEventListener('focusin', () => tahan(true));
    hero.addEventListener('focusout', () => tahan(false));
    hero.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') pergi(sekarang - 1);
      if (e.key === 'ArrowRight') pergi(sekarang + 1);
    });

    // geser kiri/kanan (sentuh maupun mouse)
    let x0 = null, y0 = 0, digeser = false;
    hero.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; digeser = false; });
    hero.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { digeser = true; pergi(sekarang + (dx < 0 ? 1 : -1)); }
    });
    hero.addEventListener('pointercancel', () => { x0 = null; });
    hero.addEventListener('click', (e) => { if (digeser) { e.preventDefault(); e.stopPropagation(); digeser = false; } }, true);
    pergi(0);
  }

  document.addEventListener('DOMContentLoaded', mulai);
  return { baca, simpan, rupiah, cariTreatment, cariCabang, esc, keranjang, setKeranjang, toast, pasangDialog, tampilBadge };
})();

