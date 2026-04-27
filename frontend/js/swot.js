const ICONS = { s: "✓", w: "✗", o: "→", t: "⚠" };
const LABELS = { s: "Strengths", w: "Weaknesses", o: "Opportunities", t: "Threats" };

export function renderSwot(swot) {
  const map = { s: swot.strengths, w: swot.weaknesses, o: swot.opportunities, t: swot.threats };
  Object.entries(map).forEach(([key, items]) => {
    const el = document.getElementById("swot_" + key);
    if (!el) return;
    el.innerHTML = `
      <div class="swot-title">${LABELS[key]}</div>
      ${(items || []).map(item => `<div class="swot-item"><span class="swot-icon">${ICONS[key]}</span><span>${escHtml(item)}</span></div>`).join("")}
    `;
  });
}

function escHtml(str) {
  return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}
