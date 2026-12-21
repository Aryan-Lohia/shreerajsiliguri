const TYPES = [
  {id:"chairs", name:"Chairs & Seating", short:"Plastic, dining, office, kids & outdoor chairs, stools", img:"./assets/images/v2-chairs.jpg"},
  {id:"tables", name:"Tables & Dining", short:"Dining sets, centre, study & office tables, TV units", img:"./assets/images/v2-tables.jpg"},
  {id:"sofas", name:"Sofas & Recliners", short:"Sofas, sofa sets, sofa-cum-beds, recliners", img:"./assets/images/v2-sofas.jpg"},
  {id:"beds", name:"Beds, Wardrobes & Storage", short:"Beds, wardrobes, cabinets, shoe racks, almirahs", img:"./assets/images/v2-beds.jpg"},
  {id:"sleep", name:"Mattresses, Pillows & Sleep", short:"Ortho, foam, latex, spring & coir mattresses, pillows", img:"./assets/images/v2-sleep.jpg"},
  {id:"decor", name:"Home Decor & Furnishings", short:"Decor, bedding, kitchen, bath & home utility", img:"./assets/images/v2-decor.jpg"},
  {id:"office", name:"Office, School & Hospital", short:"Office, education, healthcare & public seating", img:"./assets/images/v2-office.jpg"},
  {id:"crates", name:"Crates, Pallets & Cold Chain", short:"Crates, bins, pallets, ice boxes, fish tubs", img:"./assets/images/v2-crates.jpg"},
  {id:"racking", name:"Warehouse Racking & MHE", short:"Racking, shelving, pallet trucks, forklifts", img:"./assets/images/v2-racking.jpg"},
  {id:"waste", name:"Waste, Road Safety & Packaging", short:"Bins, barricades, PP boards, packaging, kitchen", img:"./assets/images/v2-waste.jpg"}
];

const TYPE_GROUPS = [
  {name:"Home & Living", ids:["chairs","tables","sofas","beds","decor"]},
  {name:"Sleep", ids:["sleep"]},
  {name:"Institutional & Office", ids:["office"]},
  {name:"Industrial & Storage", ids:["crates","racking","waste"]}
];

const FEATURED = ["chairs","sofas","beds","sleep","office","crates"];
const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.1-.3 3.6a11 11 0 0 0 4.4 4.2c1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2z"/></svg>';
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

const byId = id => document.getElementById(id);
const tMeta = id => TYPES.find(t => t.id === id) || {id, name:id, short:"", img:"./assets/images/v2-hero.jpg"};
const tName = id => tMeta(id).name;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const page = document.body.dataset.page || "";

let CATALOG = [];

function waLink(msg){
  return "https://wa.me/" + String(WHATSAPP_NUMBER).replace(/[^0-9X]/gi, "") + "?text=" + encodeURIComponent(msg);
}
function productMsg(p){
  return "Hello Shree Raj Siliguri, I am interested in Nilkamal " + p.name + " (" + tName(p.type) + "). Please share today's price and availability in Siliguri.";
}
const GENERAL = {
  general: "Hello Shree Raj Siliguri, I would like to enquire about Nilkamal products. Please share details.",
  price: "Hello Shree Raj Siliguri, I would like the best price on Nilkamal products. Please share details.",
  visit: "Hello Shree Raj Siliguri, I would like to visit your showroom. Please share the address and opening hours."
};

function priceLabel(p){
  const s = p.price || "";
  if (/quote-based/i.test(s)) return "Bulk Quote";
  if (/not captured|ask price/i.test(s)) return "Price on request";
  return s;
}

function countOf(id){ return CATALOG.filter(p => p.type === id).length; }

function tile(p){
  const pl = priceLabel(p);
  const quote = /quote|request/i.test(pl);
  const img = tMeta(p.type).img;
  return '<article class="tile t-' + esc(p.type) + '">' +
    '<div class="ph"><img src="' + img + '" alt="' + esc(tName(p.type)) + ' range (illustrative preview)" loading="lazy" decoding="async">' +
      (p.bulk ? '<span class="pill-bulk">Bulk friendly</span>' : "") +
    "</div>" +
    '<div class="tbody">' +
      '<div class="sub">' + esc(tName(p.type)) + " · " + esc(p.cat) + "</div>" +
      "<h4>" + esc(p.name) + "</h4>" +
      '<p class="price' + (quote ? " quote" : "") + '">' + esc(pl) + "</p>" +
      '<p class="models">' + esc(p.models) + "</p>" +
      '<p class="mat">' + esc(p.material) + "</p>" +
      '<div class="acts">' +
        '<a class="a-wa" target="_blank" rel="noopener noreferrer" href="' + waLink(productMsg(p)) + '" aria-label="WhatsApp inquiry for ' + esc(p.name) + '">' + WA_ICON + '<span class="lbl-full">WhatsApp</span><span class="lbl-short">WhatsApp</span></a>' +
        '<a class="a-nk" target="_blank" rel="noopener noreferrer" href="' + esc(p.url) + '" aria-label="View ' + esc(p.name) + ' on Nilkamal (opens in a new tab)"><span class="lbl-full">Nilkamal ↗</span><span class="lbl-short">Nilkamal ↗</span></a>' +
      "</div>" +
    "</div></article>";
}

function bindWa(){
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = waLink(GENERAL[a.dataset.wa] || GENERAL.general);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
}

function fillContactPlaceholders(){
  document.querySelectorAll("[data-contact]").forEach(el => {
    const key = el.dataset.contact;
    if (CONTACT[key]) el.textContent = CONTACT[key];
  });
}

function catalogueHref(type, q){
  const params = new URLSearchParams();
  if (type && type !== "all") params.set("type", type);
  if (q) params.set("q", q);
  const qs = params.toString();
  return "./catalogue.html" + (qs ? "?" + qs : "");
}

function renderMega(){
  const panel = byId("megaPanel");
  if (!panel) return;
  panel.innerHTML = TYPE_GROUPS.map(g =>
    '<div class="mega-group"><h3>' + esc(g.name) + "</h3>" +
    g.ids.map(id => {
      const t = tMeta(id);
      return '<a href="' + catalogueHref(id) + '"><span>' + esc(t.name) + "</span><small>" + countOf(id) + "</small></a>";
    }).join("") + "</div>"
  ).join("");
}

function renderFooterCols(){
  const home = byId("fcolHome");
  const biz = byId("fcolBiz");
  if (home) home.innerHTML = ["chairs","tables","sofas","beds","sleep","decor"].map(id => '<a href="' + catalogueHref(id) + '">' + esc(tName(id)) + "</a>").join("");
  if (biz) biz.innerHTML = ["office","crates","racking","waste"].map(id => '<a href="' + catalogueHref(id) + '">' + esc(tName(id)) + "</a>").join("");
}

function renderSheet(){
  const body = byId("sheetBody");
  if (!body) return;
  body.innerHTML = TYPE_GROUPS.map(g =>
    '<div class="sheet-group"><h3>' + esc(g.name) + "</h3>" +
    g.ids.map(id => {
      const t = tMeta(id);
      return '<a class="sheet-row" href="' + catalogueHref(id) + '"><img src="' + t.img + '" alt=""><div><b>' + esc(t.name) + "</b><small>" + esc(t.short) + '</small></div><span>' + countOf(id) + "</span></a>";
    }).join("") + "</div>"
  ).join("");
}

function setSheet(open){
  const sheet = byId("catSheet");
  const back = byId("sheetBackdrop");
  if (!sheet) return;
  sheet.classList.toggle("open", open);
  if (back) back.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
  const btn = byId("tabCats");
  if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
}

function setSearchSheet(open){
  const sheet = byId("searchSheet");
  const back = byId("sheetBackdrop");
  if (!sheet) return;
  sheet.classList.toggle("open", open);
  if (back) back.classList.toggle("open", open || (byId("catSheet") && byId("catSheet").classList.contains("open")));
  if (open) setTimeout(() => byId("mobileSearchInput") && byId("mobileSearchInput").focus(), reduceMotion ? 0 : 180);
}

function bindChrome(){
  const mega = byId("mega");
  const megaBtn = byId("megaBtn");
  if (mega && megaBtn){
    megaBtn.addEventListener("click", e => {
      e.stopPropagation();
      const o = mega.classList.toggle("open");
      megaBtn.setAttribute("aria-expanded", o ? "true" : "false");
    });
    document.addEventListener("click", () => {
      mega.classList.remove("open");
      megaBtn.setAttribute("aria-expanded", "false");
    });
    mega.addEventListener("click", e => e.stopPropagation());
  }

  const topSearch = byId("topSearch");
  if (topSearch){
    topSearch.addEventListener("submit", e => {
      e.preventDefault();
      const q = (byId("topSearchInput").value || "").trim();
      location.href = catalogueHref("", q);
    });
  }

  const tabCats = byId("tabCats");
  if (tabCats) tabCats.addEventListener("click", () => setSheet(true));
  const closeSheet = byId("closeSheet");
  if (closeSheet) closeSheet.addEventListener("click", () => setSheet(false));
  const back = byId("sheetBackdrop");
  if (back) back.addEventListener("click", () => { setSheet(false); setSearchSheet(false); });

  const openSearch = () => setSearchSheet(true);
  const mSearchBtn = byId("mSearchBtn");
  if (mSearchBtn) mSearchBtn.addEventListener("click", openSearch);
  const mobileSearch = byId("mobileSearch");
  if (mobileSearch){
    mobileSearch.addEventListener("submit", e => {
      e.preventDefault();
      const q = (byId("mobileSearchInput").value || "").trim();
      location.href = catalogueHref("", q);
    });
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape"){ setSheet(false); setSearchSheet(false); if (mega) mega.classList.remove("open"); }
  });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-prev],[data-next]");
    if (!b) return;
    const track = byId(b.dataset.prev || b.dataset.next);
    if (!track) return;
    const dir = b.dataset.prev ? -1 : 1;
    track.scrollBy({ left: dir * Math.max(240, track.clientWidth * 0.85), behavior: reduceMotion ? "auto" : "smooth" });
  });
}

async function loadCatalog(){
  const res = await fetch("./assets/data/catalog.json");
  if (!res.ok) throw new Error("Could not load catalogue data");
  const data = await res.json();
  if (!Array.isArray(data) || data.length !== 185) throw new Error("Catalogue data is incomplete");
  CATALOG = data;
}

function markCurrentNav(){
  document.querySelectorAll("[data-nav]").forEach(el => {
    if (el.dataset.nav === page) el.setAttribute("aria-current", "page");
  });
  document.querySelectorAll(".tabbar [data-tab]").forEach(el => {
    el.classList.toggle("on", el.dataset.tab === page || (page === "catalogue" && el.dataset.tab === "catalogue"));
  });
}

async function bootSite(){
  bindWa();
  fillContactPlaceholders();
  bindChrome();
  markCurrentNav();
  try {
    await loadCatalog();
    renderMega();
    renderFooterCols();
    renderSheet();
    document.dispatchEvent(new CustomEvent("catalog:ready"));
  } catch (err) {
    console.error(err);
    document.querySelectorAll("[data-catalog-root]").forEach(el => {
      el.innerHTML = '<p class="load-error">The catalogue could not be loaded. Please refresh the page.</p>';
    });
  }
}

document.addEventListener("DOMContentLoaded", bootSite);
