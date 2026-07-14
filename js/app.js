/* =========================================================
   BHaY — app.js
   Spoločné komponenty (hlavička, menu, päta) + logika stránok.
   Bez frameworkov.
   ========================================================= */

/* ---------- KONFIGURÁCIA ZNAČKY ---------- */
const BHAY = {
  instagram: "https://instagram.com/bhay_brand", // TODO: overiť správny profil (viď SPEC §9)
  igHandle: "@bhay",
  dataUrl: relRoot() + "data/items.json",
};

/* zisti koreň (kvôli podstránkam v podpriečinkoch by sa dalo rozšíriť) */
function relRoot() { return ""; }

/* ---------- POMOCNÍCI ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

function fmtPrice(item) {
  const val = `${item.price} €`;
  return item.priceFrom ? `od ${val}` : val;
}
function statusLabel(item) {
  if (item.sold) return "PREDANÉ";
  return item.status === "made_to_order" ? "NA OBJEDNÁVKU" : "POSLEDNÝ KUS";
}
function itemUrl(item) { return `kus.html#${item.lot}`; }

/* Kľúč kusu z URL — z hashu (odolné voči redirectom) aj zo staršieho ?lot= */
function itemKeyFromUrl() {
  const hash = decodeURIComponent(location.hash.replace(/^#/, "")).replace(/^lot=/, "").trim();
  if (hash) return hash;
  const p = new URLSearchParams(location.search);
  return p.get("lot") || p.get("slug") || "";
}

/* ---------- DÁTA ---------- */
let ITEMS_CACHE = null;
async function loadItems() {
  if (ITEMS_CACHE) return ITEMS_CACHE;
  const res = await fetch(BHAY.dataUrl);
  if (!res.ok) throw new Error("Nepodarilo sa načítať items.json");
  ITEMS_CACHE = await res.json();
  return ITEMS_CACHE;
}

/* =========================================================
   HLAVIČKA + BEŽIACI PÁS
   ========================================================= */
function renderHeader() {
  const mount = $("#site-header");
  if (!mount) return;
  const marqueeText = "JEDEN KUS · JEDENKRÁT · ";
  const span = `<span>${marqueeText.repeat(8)}</span>`;
  mount.innerHTML = `
    <header class="header wrap">
      <button class="header__menu" type="button" data-menu-open aria-haspopup="dialog" aria-expanded="false">
        <span class="burger" aria-hidden="true"><span></span><span></span><span></span></span>
        <span class="label">MENU</span>
      </button>
      <a class="header__logo" href="index.html" aria-label="BHaY — domov">BHaY</a>
      <a class="header__ig" href="${BHAY.instagram}" target="_blank" rel="noopener">INSTAGRAM&nbsp;↗</a>
    </header>
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">${span}${span}</div>
    </div>`;
}

/* =========================================================
   MENU (overlay)
   ========================================================= */
function renderMenu(count) {
  const mount = $("#site-menu");
  if (!mount) return;
  mount.innerHTML = `
    <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
      <div class="menu__scrim" data-menu-close></div>
      <nav class="menu__panel" aria-label="Hlavné menu">
        <button class="menu__close" type="button" data-menu-close>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <line x1="0" y1="0" x2="22" y2="22" stroke="#fff" stroke-width="2"/>
            <line x1="22" y1="0" x2="0" y2="22" stroke="#fff" stroke-width="2"/>
          </svg>
          ZAVRIEŤ
        </button>
        <div class="menu__nav">
          <div class="menu__collection">
            <a href="index.html">KOLEKCIA</a>
            <span class="menu__num">${String(count).padStart(2, "0")}</span>
          </div>
          <p class="menu__tags">HOTOVÉ · NA OBJEDNÁVKU</p>
          <a href="o-znacke.html">O ZNAČKE</a>
          <a href="ako-merat.html">AKO MERAŤ</a>
          <a href="${BHAY.instagram}" target="_blank" rel="noopener">KONTAKT</a>
        </div>
        <div class="menu__foot">
          <a href="${BHAY.instagram}" target="_blank" rel="noopener">INSTAGRAM&nbsp;↗</a>
          <p>ODPOVEĎ DO 24 H</p>
          <p>© ${new Date().getFullYear()} BHaY / SK</p>
        </div>
      </nav>
    </div>`;

  const menu = $("#menu");
  const opener = $("[data-menu-open]");
  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("is-open"));
    opener?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    $(".menu__close", menu)?.focus();
  };
  const close = () => {
    menu.classList.remove("is-open");
    opener?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    setTimeout(() => { menu.hidden = true; }, 300);
    lastFocus?.focus();
  };
  opener?.addEventListener("click", open);
  $$("[data-menu-close]", menu).forEach(b => b.addEventListener("click", close));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("is-open")) close(); });
}

/* =========================================================
   PÄTA
   ========================================================= */
function renderFooter() {
  const mount = $("#site-footer");
  if (!mount) return;
  mount.innerHTML = `
    <footer class="footer">
      <svg class="footer__logo" viewBox="0 0 1440 620" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
        <text x="720" y="520" text-anchor="middle"
              font-size="560" font-weight="800" letter-spacing="20"
              fill="none" stroke="#FFF" stroke-width="3">BHaY</text>
      </svg>
      <div class="footer__content">
        <h2 class="footer__h">NAPÍŠ MI.</h2>
        <p class="footer__note">ODPOVEDÁM DO 24 HODÍN.</p>
        <a class="footer__cta" href="${BHAY.instagram}" target="_blank" rel="noopener">INSTAGRAM ↗</a>
        <nav class="footer__links" aria-label="Päta">
          <a href="index.html">KOLEKCIA</a>
          <a href="ako-merat.html">AKO MERAŤ</a>
          <a href="pristupnost.html">PRÍSTUPNOSŤ</a>
        </nav>
        <p class="footer__copy">© ${new Date().getFullYear()} BHaY / SK</p>
      </div>
    </footer>`;
}

/* =========================================================
   SPOLOČNÝ ŠTART CHROME
   ========================================================= */
async function initChrome() {
  renderHeader();
  renderFooter();
  let count = 0;
  try { count = (await loadItems()).filter(i => !i.sold).length; } catch (_) {}
  renderMenu(count);
}

/* =========================================================
   KARTA (pre mriežku)
   ========================================================= */
function cardHTML(item) {
  const cls = item.sold ? "card is-sold" : "card";
  return `
    <a class="${cls}" href="${itemUrl(item)}">
      <div class="card__media">
        <img src="${item.photos[0]}" alt="${item.name}" loading="lazy">
        <span class="badge">${statusLabel(item)}</span>
      </div>
      <div class="card__foot">
        <span class="card__lot">LOT ${item.lot}</span>
        <span class="card__name h">${item.name.toUpperCase()}</span>
        <span class="card__price">${fmtPrice(item)}</span>
      </div>
    </a>`;
}

/* =========================================================
   DOMOV — mriežka + filtre
   ========================================================= */
async function initHome() {
  const grid = $("#grid");
  if (!grid) return;
  const items = await loadItems();
  const countEl = $("#meta-count");
  if (countEl) countEl.textContent = `${items.length} KUSOV`;

  const params = new URLSearchParams(location.search);
  let active = params.get("f") || "all";
  if (!["all", "available", "made_to_order"].includes(active)) active = "all";

  const draw = () => {
    const list = items.filter(i => active === "all" ? true : i.status === active);
    grid.innerHTML = list.map(cardHTML).join("");
  };
  $$(".filter").forEach(btn => {
    const val = btn.dataset.filter;
    btn.setAttribute("aria-pressed", String(val === active));
    btn.addEventListener("click", () => {
      active = val;
      $$(".filter").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === active)));
      draw();
    });
  });
  draw();
}

/* =========================================================
   STRÁNKA VECI
   ========================================================= */
const MEASURE_LABELS = {
  pas: "PÁS", boky: "BOKY", sed: "SED",
  vnutorna_dlzka: "VNÚTORNÁ DĹŽKA", sirka_nohavice: "ŠÍRKA NOHAVICE",
  hrudnik: "HRUDNÍK", dlzka: "DĹŽKA", ramena: "RAMENÁ", rukav: "RUKÁV",
};
const OPTION_LABELS = { zaklad: "ZÁKLAD", motiv: "MOTÍV", termin: "TERMÍN" };

async function initProduct() {
  const root = $("#product");
  if (!root) return;
  const items = await loadItems();
  renderProduct(items);
  // prepínanie medzi kusmi (ĎALŠIE KUSY) mení len #hash — prekresli
  window.addEventListener("hashchange", () => { renderProduct(items); window.scrollTo(0, 0); });
}

function renderProduct(items) {
  const root = $("#product");
  const key = itemKeyFromUrl();
  const item = items.find(i => i.lot === key || i.slug === key) || items[0];
  document.body.classList.remove("has-buybar");

  document.title = `${item.name} — BHaY`;

  const madeToOrder = item.status === "made_to_order";
  const buyLabel = madeToOrder ? "CHCEM TAKÝ KUS ↗" : "CHCEM TENTO KUS ↗";
  const crumb = `KOLEKCIA / ${(item.category || "").toUpperCase()}`;

  /* — galéria — */
  const thumbs = item.photos.map((src, i) =>
    `<button class="thumb${i === 0 ? " is-active" : ""}" data-i="${i}" aria-label="Fotka ${i + 1}">
       <img src="${src}" alt="${item.name} — náhľad ${i + 1}" loading="lazy"></button>`).join("");
  const slides = item.photos.map((src, i) =>
    `<div class="gallery__main">
       <img src="${src}" alt="${item.name} — fotka ${i + 1}">
       ${i === 0 ? `<span class="badge">${statusLabel(item)}</span>` : ""}
     </div>`).join("");

  const gallery = `
    <div class="gallery">
      <div class="gallery__scroll" id="gscroll">${slides}
        <span class="gallery__counter" id="gcounter">1/${item.photos.length}</span>
      </div>
      <div class="gallery__thumbs">${thumbs}</div>
    </div>`;

  /* — blok detailov: miery alebo možnosti — */
  let detailBlock = "";
  if (item.type === "shoes" && item.options) {
    const rows = Object.entries(item.options).map(([k, v]) =>
      `<div class="miery__row"><dt>${OPTION_LABELS[k] || k.toUpperCase()}</dt><dd>${v}</dd></div>`).join("");
    detailBlock = `
      <div class="miery">
        <p class="miery__label">ČO SI VIEŠ VYBRAŤ</p>
        <hr class="miery__rule">
        <dl style="margin:0">${rows}</dl>
        <a class="miery__link" href="ako-merat.html">AKO MERAŤ ↗</a>
        <p>Veľkosť sedí podľa tvojej páry.</p>
      </div>`;
  } else if (item.measurements) {
    const label = madeToOrder ? "MIERY ZÁKLADU (CM)" : "MIERY TOHTO KUSU (CM)";
    const rows = Object.entries(item.measurements).map(([k, v]) =>
      `<div class="miery__row"><dt>${MEASURE_LABELS[k] || k.toUpperCase()}</dt><dd>${v}</dd></div>`).join("");
    const matRow = item.material
      ? `<div class="miery__row"><dt>MATERIÁL</dt><dd>${item.material.toUpperCase()}</dd></div>` : "";
    detailBlock = `
      <div class="miery">
        <p class="miery__label">${label}</p>
        <hr class="miery__rule">
        <dl style="margin:0">${rows}${matRow}</dl>
        <a class="miery__link" href="ako-merat.html">AKO MERAŤ ↗</a>
        <p>Porovnaj s kusom, ktorý ti sedí.</p>
      </div>`;
  }

  const info = `
    <div class="info">
      <p class="info__crumbs">${crumb}</p>
      <h1 class="info__title">${item.name.toUpperCase()}</h1>
      <div class="info__row">
        <span class="info__lot">LOT ${item.lot}</span>
        <span class="info__price">${fmtPrice(item)}</span>
      </div>
      <hr class="info__rule">
      <p class="info__desc">${item.description || ""}</p>
      <div class="buy">
        <a class="buy__btn" href="${BHAY.instagram}" target="_blank" rel="noopener">${buyLabel}</a>
        <p class="buy__hint">NAPÍŠEŠ NA INSTAGRAM · ODPOVEĎ DO 24 H</p>
      </div>
      ${detailBlock}
    </div>`;

  root.innerHTML = gallery + info;

  /* thumbs → hlavná fotka (desktop) */
  const scroll = $("#gscroll");
  $$(".thumb", root).forEach(t => t.addEventListener("click", () => {
    const i = Number(t.dataset.i);
    $$(".thumb", root).forEach(x => x.classList.remove("is-active"));
    t.classList.add("is-active");
    const slide = scroll.children[i];
    if (slide) slide.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  }));
  /* counter pri swipe (mobil) */
  const counter = $("#gcounter");
  if (scroll && counter) {
    scroll.addEventListener("scroll", () => {
      const i = Math.round(scroll.scrollLeft / scroll.clientWidth);
      counter.textContent = `${Math.min(i + 1, item.photos.length)}/${item.photos.length}`;
    }, { passive: true });
  }

  /* lepkavá lišta kúpy (mobil) */
  const bar = $("#buybar");
  if (bar && !item.sold) {
    bar.innerHTML = `
      <span class="buybar__price">${fmtPrice(item)}</span>
      <a class="buybar__btn" href="${BHAY.instagram}" target="_blank" rel="noopener">${buyLabel}</a>`;
    document.body.classList.add("has-buybar");
  }

  /* ĎALŠIE KUSY */
  const more = $("#more-grid");
  if (more) {
    const others = items.filter(i => i.lot !== item.lot).slice(0, 3);
    more.innerHTML = others.map(cardHTML).join("");
  }
}

/* =========================================================
   AKO MERAŤ — prepínanie záložiek
   ========================================================= */
function initTabs() {
  const tabs = $$(".tab");
  if (!tabs.length) return;
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t => t.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");
    $$(".measure").forEach(p => { p.hidden = p.id !== tab.dataset.tab; });
  }));
}

/* =========================================================
   BOOT
   ========================================================= */
document.addEventListener("DOMContentLoaded", async () => {
  await initChrome();
  initHome();
  initProduct();
  initTabs();
});
