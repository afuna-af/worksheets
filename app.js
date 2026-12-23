{
  const T = window.TOKO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rp = (n) => "Rp" + Number(n).toLocaleString("id-ID");
  const state = { kat: "Semua", jen: "Semua", q: "", urut: "pop" };
  const kats = (p) => [].concat(p.kategori || []);
  const metaKat = (p) => [...kats(p).filter((k) => k !== "TK" && k !== "SD"), p.jenjang].join(" · ");

  /* ---------- Pelacakan (GA4 + Meta Pixel), hanya jika ID diisi ---------- */
  const track = (name, p = {}) => {
    try {
      if (window.gtag) gtag("event", name, p);
      if (window.fbq) {
        const map = { view_item: "ViewContent", begin_checkout: "InitiateCheckout", generate_lead: "Lead", contact: "Contact" };
        fbq("track", map[name] || name, { content_name: p.item_name, value: p.value, currency: "IDR" });
      }
    } catch (e) {}
  };
  if (T.ga4) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(T.ga4);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", T.ga4);
  }
  if (T.metaPixel) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", T.metaPixel);
    fbq("track", "PageView");
  }

  /* ---------- Link: bawa kode UTM/afiliasi dari iklan ke halaman bayar ---------- */
  const withUtm = (url) => {
    try {
      const u = new URL(url);
      new URLSearchParams(location.search).forEach((v, k) => {
        if (/^(utm_|ref|aff|coupon|fbclid|gclid)/i.test(k) && !u.searchParams.has(k)) u.searchParams.set(k, v);
      });
      return u.toString();
    } catch (e) { return url; }
  };
  const wa = (text) => "https://wa.me/" + encodeURIComponent(T.whatsapp) + "?text=" + encodeURIComponent(text);

  /* ---------- Sampul worksheet digambar otomatis ---------- */
  const icons = {
    abc: '<text x="200" y="196" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="92" font-weight="700" fill="#fff">ABC</text>',
    angka: '<text x="200" y="196" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="84" font-weight="700" fill="#fff">1+2</text>',
    globe: '<circle cx="200" cy="162" r="52" fill="none" stroke="#fff" stroke-width="10"/><path d="M148 162h104M200 110c-30 30-30 74 0 104M200 110c30 30 30 74 0 104" fill="none" stroke="#fff" stroke-width="8"/>',
    daun: '<path d="M150 210c0-70 50-100 110-100 0 70-40 110-110 100z" fill="#fff"/><path d="M150 210l70-70" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
    pensil: '<g transform="rotate(-35 200 160)"><rect x="140" y="140" width="120" height="34" fill="#fff"/><path d="M260 140l36 17-36 17z" fill="#ffe2b8"/><rect x="124" y="140" width="18" height="34" fill="#ffd1dc"/></g>',
    bulan: '<path d="M232 104a62 62 0 1 0 0 116a50 50 0 1 1 0-116z" fill="#fff"/><path d="M262 118l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill="#ffc928"/>',
    jam: '<circle cx="200" cy="160" r="58" fill="#fff"/><path d="M200 160v-38M200 160l26 16" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><circle cx="200" cy="160" r="7" fill="currentColor"/>',
    cuaca: '<circle cx="168" cy="140" r="34" fill="#ffc928"/><path d="M180 196h70a28 28 0 0 0 0-56a40 40 0 0 0-76 10a24 24 0 0 0 6 46z" fill="#fff"/>',
    senyum: '<circle cx="200" cy="160" r="58" fill="#fff"/><circle cx="180" cy="148" r="7" fill="currentColor"/><circle cx="220" cy="148" r="7" fill="currentColor"/><path d="M174 176q26 24 52 0" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
    profesi: '<rect x="146" y="130" width="108" height="76" rx="10" fill="#fff"/><path d="M180 130v-14a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v14" fill="none" stroke="#fff" stroke-width="9"/><rect x="146" y="158" width="108" height="8" fill="currentColor" opacity=".35"/>',
    tumpuk: '<rect x="134" y="104" width="120" height="100" rx="8" fill="#fff" opacity=".5" transform="rotate(-8 194 154)"/><rect x="146" y="112" width="120" height="100" rx="8" fill="#fff" opacity=".75" transform="rotate(4 206 162)"/><rect x="140" y="116" width="120" height="100" rx="8" fill="#fff"/><path d="M158 146h84M158 166h84M158 186h50" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
  };
  const cover = (p) => p.foto ? `<img class="foto" src="${esc(p.foto)}" alt="Sampul ${esc(p.judul)}" loading="lazy">` : coverSvg(p);
  const coverSvg = (p) => `
    <svg viewBox="0 0 400 300" role="img" aria-label="Sampul ${esc(p.judul)}" style="color:${esc(p.warna)}">
      <rect width="400" height="300" fill="${esc(p.warna)}"/>
      <g opacity=".13" fill="#fff"><circle cx="350" cy="40" r="80"/><circle cx="30" cy="290" r="70"/></g>
      <rect x="70" y="250" width="260" height="12" rx="6" fill="#000" opacity=".12"/>
      ${icons[p.ikon] || icons.abc}
      <text x="200" y="262" text-anchor="middle" font-family="Nunito,sans-serif" font-size="20" font-weight="800" fill="#fff" opacity=".92">${esc(p.jenjang)} · ${esc(p.halaman)} halaman</text>
    </svg>`;

  const prev = (p) => (Array.isArray(p.preview) ? p.preview.filter(Boolean) : []);
  const soon = (p) => !p.checkout && !p.viaWa;
  const waMinta = (p) => wa(`Halo admin ${T.nama}, saya mau minta "${p.judul}" ya.`);
  const buyUrl = (p) => (p.viaWa ? waMinta(p) : withUtm(p.checkout));
  const soonWa = (p) => wa(`Halo admin, tolong kabari saya kalau "${p.judul}" sudah tersedia ya.`);
  const priceHtml = (p) => {
    if (!p.harga) return "Gratis";
    const off = p.hargaCoret > p.harga ? Math.round((1 - p.harga / p.hargaCoret) * 100) : 0;
    return `${rp(p.harga)}${off ? ` <s>${rp(p.hargaCoret)}</s><span class="off">-${off}%</span>` : ""}`;
  };

  /* ---------- Teks toko ---------- */
  document.title = T.nama;
  for (const id of ["nama-toko", "foot-nama", "foot-nama2"]) $(id).textContent = T.nama;
  $("tagline").textContent = T.tagline;
  $("deskripsi").textContent = T.deskripsi;
  $("tahun").textContent = new Date().getFullYear();
  $("foot-wa").href = wa("Halo admin " + T.nama + ", saya mau tanya.");
  $("wa-float").href = wa("Halo admin " + T.nama + ", saya mau tanya soal worksheet.");
  $("foot-ig").href = T.instagram || "#";
  $("foot-email").textContent = T.email || "";
  $("demo-note").hidden = !T.demo;
  for (const id of ["foot-wa", "wa-float"]) $(id).addEventListener("click", () => track("contact"));

  /* ---------- Promo + hitung mundur ---------- */
  if (T.promo && T.promo.teks) {
    const end = T.promo.berakhir ? new Date(T.promo.berakhir) : null;
    const tick = () => {
      if (!end) return;
      const ms = end - Date.now();
      if (ms <= 0) { $("promo").hidden = true; clearInterval(timer); return; }
      const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      const pad = (n) => String(n).padStart(2, "0");
      $("promo-timer").textContent = `berakhir ${d ? d + " hari " : ""}${pad(h)}:${pad(m)}:${pad(s)}`;
    };
    $("promo-teks").textContent = T.promo.teks;
    $("promo").hidden = !!end && end <= Date.now();
    const timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- Worksheet gratis ---------- */
  if (T.gratis && T.gratis.judul) {
    $("gratis-judul").textContent = T.gratis.judul;
    $("gratis-isi").textContent = T.gratis.isi;
    const gp = T.produk.find((p) => p.id === T.gratis.produk);
    if (gp && prev(gp).length) { $("gratis-lihat").hidden = false; $("gratis-lihat").dataset.open = gp.id; }
    if (T.gratis.viaWa) {
      $("gratis-link").href = wa(`Halo admin ${T.nama}, saya mau minta "${T.gratis.judul}" ya.`);
      $("gratis-link").textContent = "Minta lewat WhatsApp";
    } else if (T.gratis.link) $("gratis-link").href = withUtm(T.gratis.link);
    else {
      const g = $("gratis-link");
      g.removeAttribute("href");
      g.setAttribute("aria-disabled", "true");
      g.classList.add("off");
      g.textContent = "Segera hadir";
    }
    $("gratis-link").addEventListener("click", () => track("generate_lead"));
  } else {
    $("gratis").hidden = true;
    $("hero-gratis").hidden = true;
  }

  /* ---------- Filter chip ---------- */
  const chips = (el, list, key) => {
    const all = ["Semua", ...list];
    el.innerHTML = all.map((c) => `<button type="button" class="chip" data-v="${esc(c)}" aria-pressed="${c === state[key]}">${esc(c)}</button>`).join("");
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      state[key] = b.dataset.v;
      el.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === b));
      render();
    });
  };
  chips($("chip-kat"), T.kategori, "kat");
  if (T.jenjang && T.jenjang.length) chips($("chip-jen"), T.jenjang, "jen");
  else $("chip-jen").hidden = true;

  /* ---------- Katalog ---------- */
  const filtered = () => {
    const q = state.q.trim().toLowerCase();
    let list = T.produk.filter((p) =>
      (state.kat === "Semua" || kats(p).includes(state.kat)) &&
      (state.jen === "Semua" || p.jenjang === state.jen) &&
      (!q || [p.judul, p.ringkas, ...kats(p), p.jenjang, ...(p.isi || [])].join(" ").toLowerCase().includes(q))
    );
    if (state.urut === "murah") list = [...list].sort((a, b) => a.harga - b.harga);
    if (state.urut === "mahal") list = [...list].sort((a, b) => b.harga - a.harga);
    return list;
  };
  const render = () => {
    const list = filtered();
    $("grid").innerHTML = list.map((p) => `
      <article class="card">
        <button class="cover${p.foto ? " has-foto" : ""}" type="button" data-open="${esc(p.id)}" aria-label="Lihat detail ${esc(p.judul)}">
          ${cover(p)}${soon(p) ? `<span class="tag soon">Segera hadir</span>` : p.label ? `<span class="tag">${esc(p.label)}</span>` : ""}
          ${prev(p).length ? `<span class="peek">Lihat ${prev(p).length} halaman contoh</span>` : ""}
        </button>
        <div class="card-b">
          <p class="meta">${esc(metaKat(p))} · <span class="a4tag">Cetak A4</span></p>
          <h3>${esc(p.judul)}</h3>
          <p class="r">${esc(p.ringkas)}</p>
          <div class="price">${priceHtml(p)}</div>
          <div class="row">
            <button class="btn ghost" type="button" data-open="${esc(p.id)}">${prev(p).length ? "Lihat isi" : "Detail"}</button>
            ${soon(p) ? `<a class="btn sun" href="${esc(soonWa(p))}" target="_blank" rel="noopener">Kabari saya</a>`
              : `<a class="btn" href="${esc(buyUrl(p))}" target="_blank" rel="noopener" data-buy="${esc(p.id)}">${p.harga ? "Beli" : p.viaWa ? "Minta via WA" : "Ambil gratis"}</a>`}
          </div>
        </div>
      </article>`).join("");
    $("kosong").hidden = list.length > 0;
  };
  $("cari").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  $("urut").addEventListener("change", (e) => { state.urut = e.target.value; render(); });

  /* ---------- Detail produk (bisa dibagikan: alamat#p-idproduk) ---------- */
  const dlg = $("detail");
  const zdlg = $("zoom");
  let cur = { imgs: [], i: 0, judul: "" };

  /* ---------- Galeri contoh halaman ---------- */
  const gallery = (p) => {
    const imgs = prev(p);
    cur = { imgs, i: 0, judul: p.judul };
    if (!imgs.length) return cover(p);
    return `<div class="gal">
      <div class="gal-track" id="gal-track" tabindex="0" aria-label="Contoh halaman ${esc(p.judul)}">
        ${imgs.map((src, i) => `<figure><button type="button" class="zoom-btn" data-zoom="${i}" aria-label="Perbesar halaman contoh ${i + 1}">
          <img src="${esc(src)}" alt="Contoh halaman ${i + 1} dari ${esc(p.judul)}" loading="${i ? "lazy" : "eager"}" draggable="false"></button></figure>`).join("")}
      </div>
      ${imgs.length > 1 ? `<button type="button" class="gal-nav prev" data-step="-1" aria-label="Halaman sebelumnya">‹</button>
      <button type="button" class="gal-nav next" data-step="1" aria-label="Halaman berikutnya">›</button>` : ""}
      <p class="gal-count"><span id="gal-n">1</span> / ${imgs.length} halaman contoh · ketuk untuk memperbesar</p>
    </div>`;
  };
  const goGal = (i) => {
    const t = $("gal-track");
    if (!t) return;
    cur.i = Math.max(0, Math.min(cur.imgs.length - 1, i));
    t.children[cur.i].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };
  const showZoom = (i) => {
    cur.i = Math.max(0, Math.min(cur.imgs.length - 1, i));
    $("z-img").src = cur.imgs[cur.i];
    $("z-img").alt = `Contoh halaman ${cur.i + 1} dari ${cur.judul}`;
    $("z-n").textContent = `${cur.i + 1} / ${cur.imgs.length}`;
    if (!zdlg.open) zdlg.showModal();
  };
  document.addEventListener("scroll", (e) => {
    if (e.target.id !== "gal-track") return;
    const t = e.target;
    cur.i = Math.round(t.scrollLeft / t.clientWidth);
    $("gal-n").textContent = cur.i + 1;
  }, true);
  dlg.addEventListener("click", (e) => {
    const s = e.target.closest("[data-step]");
    if (s) goGal(cur.i + Number(s.dataset.step));
    const z = e.target.closest("[data-zoom]");
    if (z) showZoom(Number(z.dataset.zoom));
  });
  zdlg.addEventListener("click", (e) => {
    const s = e.target.closest("[data-zstep]");
    if (s) showZoom(cur.i + Number(s.dataset.zstep));
    else if (e.target === zdlg) zdlg.close();
  });
  zdlg.addEventListener("close", () => goGal(cur.i));
  addEventListener("keydown", (e) => {
    if (!cur.imgs.length || !/Arrow(Left|Right)/.test(e.key)) return;
    const d = e.key === "ArrowRight" ? 1 : -1;
    if (zdlg.open) showZoom(cur.i + d);
    else if (dlg.open) goGal(cur.i + d);
  });
  document.addEventListener("contextmenu", (e) => { if (e.target.closest(".gal, #zoom")) e.preventDefault(); });
  const byId = (id) => T.produk.find((p) => p.id === id);
  const openDetail = (id, push = true) => {
    const p = byId(id);
    if (!p) return;
    $("d-cover").innerHTML = gallery(p);
    $("d-meta").textContent = `${metaKat(p)} · ${p.halaman} halaman PDF ukuran A4`;
    $("d-judul").textContent = p.judul;
    $("d-ringkas").textContent = p.ringkas;
    $("d-isi").innerHTML = (p.isi || []).map((x) => `<li>${esc(x)}</li>`).join("");
    $("d-harga").innerHTML = priceHtml(p);
    $("d-beli").href = soon(p) ? soonWa(p) : buyUrl(p);
    $("d-beli").textContent = soon(p) ? "Segera hadir · kabari saya via WhatsApp" : p.harga ? "Beli sekarang" : p.viaWa ? "Minta gratis lewat WhatsApp" : "Ambil gratis sekarang";
    $("d-wa").hidden = !!p.viaWa;
    $("d-fine").textContent = p.viaWa ? "File dikirim admin lewat chat WhatsApp." : "Setelah bayar, file langsung bisa diunduh di layar dan link-nya dikirim ke WhatsApp Anda.";
    $("d-beli").classList.toggle("sun", soon(p));
    if (soon(p)) delete $("d-beli").dataset.buy; else $("d-beli").dataset.buy = p.id;
    $("d-wa").href = wa(`Halo admin, saya tertarik dengan "${p.judul}" (${rp(p.harga)}). Boleh tanya dulu?`);
    if (!dlg.open) dlg.showModal();
    if (push && location.hash !== "#p-" + id) history.replaceState(null, "", "#p-" + id);
    track("view_item", { item_id: p.id, item_name: p.judul, value: p.harga, currency: "IDR" });
  };
  dlg.addEventListener("close", () => {
    if (location.hash.startsWith("#p-")) history.replaceState(null, "", location.pathname + location.search);
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $("d-wa").addEventListener("click", () => track("contact"));

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) return openDetail(o.dataset.open);
    const b = e.target.closest("[data-buy]");
    if (b) {
      const p = byId(b.dataset.buy);
      if (p) track("begin_checkout", { item_id: p.id, item_name: p.judul, value: p.harga, currency: "IDR" });
    }
  });
  const fromHash = () => {
    const m = location.hash.match(/^#p-(.+)$/);
    if (m) openDetail(decodeURIComponent(m[1]), false);
  };
  addEventListener("hashchange", fromHash);

  /* ---------- Testimoni (hanya tampil jika diisi) ---------- */
  if (T.testimoni && T.testimoni.length) {
    $("testimoni").hidden = false;
    $("testi-grid").innerHTML = T.testimoni.map((t) => `
      <figure><blockquote>${esc(t.teks)}</blockquote>
      <figcaption>${esc(t.nama)}<span>${esc(t.peran || "")}</span></figcaption></figure>`).join("");
  }

  /* ---------- FAQ ---------- */
  $("faq-list").innerHTML = (T.faq || []).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  /* ---------- Ekspor daftar produk ---------- */
  addEventListener("claude:export", (e) => e.detail.setRows("#grid", T.produk.map((p) => ({
    Produk: p.judul, Kategori: kats(p).join(", "), Jenjang: p.jenjang, Harga: rp(p.harga), Halaman: p.halaman, "Link beli": p.checkout,
  }))));

  render();
  fromHash();
}
