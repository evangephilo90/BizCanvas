export function renderCanvas(canvas) {
  const sections = [
    { id: "kp", key: "keyPartners", label: "Key Partners", cls: "" },
    { id: "ka", key: "keyActivities", label: "Key Activities", cls: "" },
    { id: "vp", key: "valuePropositions", label: "Value Propositions", cls: "vp" },
    { id: "cr", key: "customerRelationships", label: "Customer Relationships", cls: "" },
    { id: "cs", key: "customerSegments", label: "Customer Segments", cls: "cs" },
    { id: "kr", key: "keyResources", label: "Key Resources", cls: "" },
    { id: "ch", key: "channels", label: "Channels", cls: "" },
    { id: "cost", key: "costStructure", label: "Cost Structure", cls: "cost" },
    { id: "rev", key: "revenueStreams", label: "Revenue Streams", cls: "rev" },
  ];

  sections.forEach(({ id, key, label, cls }) => {
    const el = document.getElementById("bmc_" + id);
    if (!el) return;
    const items = canvas[key] || [];
    el.innerHTML = `
      <div class="bmc-cell-title">${label}</div>
      ${items.map(item => `<div class="bmc-item"><span class="bmc-dot"></span>${escHtml(item)}</div>`).join("")}
    `;
    if (cls) el.className = `bmc-cell ${cls}`;
  });
}

function escHtml(str) {
  return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}
