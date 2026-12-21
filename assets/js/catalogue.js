const state = { type: "all", q: "", mode: "all" };

function readParams(){
  const params = new URLSearchParams(location.search);
  const type = (params.get("type") || "all").toLowerCase();
  state.type = TYPES.some(t => t.id === type) ? type : "all";
  state.q = (params.get("q") || "").trim();
  const mode = (params.get("mode") || "all").toLowerCase();
  state.mode = ["all","retail","bulk"].includes(mode) ? mode : "all";
}

function writeParams(){
  const params = new URLSearchParams();
  if (state.type !== "all") params.set("type", state.type);
  if (state.q) params.set("q", state.q);
  if (state.mode !== "all") params.set("mode", state.mode);
  const qs = params.toString();
  history.replaceState(null, "", "./catalogue.html" + (qs ? "?" + qs : ""));
}

function matches(p){
  if (state.type !== "all" && p.type !== state.type) return false;
  if (state.mode === "bulk" && !p.bulk) return false;
  if (state.mode === "retail" && /b2b/i.test(p.buyer)) return false;
  if (state.q){
    const hay = [p.name, p.models, p.material, p.cat, p.range, tName(p.type)].join(" ").toLowerCase();
    if (!state.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return true;
}

function renderPills(){
  const pills = byId("pills");
  if (!pills) return;
  pills.innerHTML = '<button class="pill' + (state.type === "all" ? " on" : "") + '" type="button" data-type="all">All types <small>' + CATALOG.length + "</small></button>" +
    TYPES.map(t => '<button class="pill' + (state.type === t.id ? " on" : "") + '" type="button" data-type="' + t.id + '">' + esc(t.name) + " <small>" + countOf(t.id) + "</small></button>").join("");
}

function renderCatalogue(){
  const root = byId("catalogGrid");
  if (!root) return;
  const list = CATALOG.filter(matches);
  const countText = byId("countText");
  if (countText){
    countText.innerHTML = "Showing <b>" + list.length + "</b> of <b>" + CATALOG.length + "</b> product lines" +
      (state.type !== "all" ? " in <b>" + esc(tName(state.type)) + "</b>" : "") +
      (state.q ? ' for “<b>' + esc(state.q) + "</b>”" : "");
  }
  document.querySelectorAll(".seg button").forEach(b => b.classList.toggle("on", b.dataset.mode === state.mode));
  const search = byId("catSearch");
  if (search && search.value !== state.q) search.value = state.q;
  renderPills();

  if (!list.length){
    root.innerHTML = '<div class="empty">No product lines match. Try another word or reset the filters.</div>';
    return;
  }

  const groups = (state.type === "all" ? TYPES : TYPES.filter(t => t.id === state.type))
    .map(t => ({ t, items: list.filter(p => p.type === t.id) }))
    .filter(g => g.items.length);

  root.innerHTML = groups.map(g =>
    '<section class="type-block" id="type-' + g.t.id + '"><h2>' + esc(g.t.name) + "</h2><p class=\"type-lead\">" + esc(g.t.short) + " · " + g.items.length + " lines</p>" +
    '<div class="grid">' + g.items.map(tile).join("") + "</div></section>"
  ).join("");
}

function initCatalogue(){
  readParams();
  renderCatalogue();

  byId("pills").addEventListener("click", e => {
    const p = e.target.closest(".pill");
    if (!p) return;
    state.type = p.dataset.type;
    writeParams();
    renderCatalogue();
  });
  document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
    state.mode = b.dataset.mode;
    writeParams();
    renderCatalogue();
  }));
  byId("catSearch").addEventListener("input", e => {
    state.q = e.target.value.trim();
    writeParams();
    renderCatalogue();
  });
  byId("resetBtn").addEventListener("click", () => {
    state.type = "all";
    state.q = "";
    state.mode = "all";
    writeParams();
    renderCatalogue();
  });

  if (state.q || state.type !== "all"){
    const tools = document.querySelector(".tools");
    if (tools) tools.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }
}

document.addEventListener("catalog:ready", initCatalogue);
