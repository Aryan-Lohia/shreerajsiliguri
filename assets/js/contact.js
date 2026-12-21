function fillTypeSelect(){
  const sel = byId("qType");
  if (!sel) return;
  sel.innerHTML = TYPES.map(t => '<option value="' + esc(t.id) + '">' + esc(t.name) + "</option>").join("") +
    '<option value="mixed">Mixed / multiple types</option>';
}

function buildMessage(){
  const kind = (document.querySelector('input[name="qKind"]:checked') || {}).value || "retail";
  const typeId = byId("qType").value;
  const typeName = typeId === "mixed" ? "Mixed / multiple types" : tName(typeId);
  const item = byId("qItem").value.trim();
  const qty = byId("qQty").value.trim();
  const area = byId("qArea").value.trim();
  const note = byId("qNote").value.trim();
  const heading = kind === "bulk"
    ? "Hello Shree Raj Siliguri, I would like a bulk / institutional quote."
    : "Hello Shree Raj Siliguri, I would like a retail enquiry.";
  let m = heading + "\nEnquiry type: " + (kind === "bulk" ? "Bulk / Institutional" : "Retail") + "\nProduct type: " + typeName;
  if (item) m += "\nProduct / model: " + item;
  if (qty) m += "\nApproximate quantity: " + qty;
  if (area) m += "\nArea: " + area;
  if (note) m += "\nNotes: " + note;
  return m;
}

function refreshPreview(){
  const out = byId("qPreview");
  if (out) out.textContent = buildMessage();
}

function initContact(){
  fillTypeSelect();
  const params = new URLSearchParams(location.search);
  const type = params.get("type");
  if (type && TYPES.some(t => t.id === type) && byId("qType")) byId("qType").value = type;
  ["qKindRetail","qKindBulk","qType","qItem","qQty","qArea","qNote"].forEach(id => {
    const el = byId(id);
    if (el) el.addEventListener("input", refreshPreview);
    if (el) el.addEventListener("change", refreshPreview);
  });
  refreshPreview();
  const send = byId("qSend");
  if (send){
    send.addEventListener("click", () => {
      window.open(waLink(buildMessage()), "_blank", "noopener,noreferrer");
    });
  }
}

document.addEventListener("catalog:ready", initContact);
