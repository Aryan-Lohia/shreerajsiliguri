function renderHome(){
  const catTrack = byId("catTrack");
  if (catTrack){
    catTrack.innerHTML = TYPES.map((t, i) =>
      '<a class="poster" href="' + catalogueHref(t.id) + '"><img src="' + t.img + '" alt="' + esc(t.name) + ' (illustrative preview)" decoding="async"><span class="num">' + String(i+1).padStart(2,"0") + '</span><span class="go" aria-hidden="true">' + ARROW + '</span><span class="cap"><h3>' + esc(t.name) + '</h3><span class="cnt">' + countOf(t.id) + " product lines</span></span></a>"
    ).join("");
  }

  const homeChips = byId("homeChips");
  if (homeChips){
    homeChips.innerHTML = ["chairs","tables","sofas","beds","decor"].map(id =>
      '<a href="' + catalogueHref(id) + '"><span>' + esc(tName(id)) + '</span><span aria-hidden="true">→</span></a>'
    ).join("");
  }
  const sleepChips = byId("sleepChips");
  if (sleepChips){
    sleepChips.innerHTML = ["Orthopaedic","Memory foam","Latex","Spring","Coir"].map(n =>
      '<a href="' + catalogueHref("sleep", n) + '"><span>' + esc(n) + ' mattresses</span><span aria-hidden="true">→</span></a>'
    ).join("");
  }

  const pcars = byId("pcars");
  if (pcars){
    pcars.innerHTML = FEATURED.map(id => {
      const items = CATALOG.filter(p => p.type === id);
      return '<div class="pcar-block"><div class="wrap"><div class="pcar-head"><h3>' + esc(tName(id)) + "<small>" + items.length + " lines</small></h3>" +
        '<div class="pcar-tools"><a class="seeall" href="' + catalogueHref(id) + '">View all →</a>' +
        '<div class="arrows"><button class="arr" type="button" data-prev="pc-' + id + '" aria-label="Previous ' + esc(tName(id)) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m15 6-6 6 6 6"/></svg></button><button class="arr" type="button" data-next="pc-' + id + '" aria-label="Next ' + esc(tName(id)) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 6 6 6-6 6"/></svg></button></div></div></div></div>' +
        '<div class="carousel" id="pc-' + id + '">' + items.map(tile).join("") + "</div></div>";
    }).join("");
  }
}

document.addEventListener("catalog:ready", renderHome);
