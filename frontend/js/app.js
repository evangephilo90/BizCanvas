import { checkHealth, generateCanvas, buildDemoData } from "./api.js";
import { renderCanvas } from "./canvas.js";
import { renderSwot } from "./swot.js";
import { renderFinancials } from "./financials.js";
import { exportToPDF } from "./export.js";

let currentStep = 1;
const TOTAL_STEPS = 4;
let resultData = null;
let apiOnline = false;

const loadingMessages = [
  "Analyzing your idea with Claude AI...",
  "Building Business Model Canvas...",
  "Running SWOT analysis...",
  "Estimating market size...",
  "Modeling 3-year financials...",
];

// ── INIT ──────────────────────────────────────────────────
async function init() {
  const health = await checkHealth();
  apiOnline = health.status === "ok" && health.ai === "connected";
  updateStatusDot(apiOnline);

  wireForm();
  wireNav();
  wireTabs();
  wireRadioCards();
}

// ── STATUS ────────────────────────────────────────────────
function updateStatusDot(online) {
  const dot = document.getElementById("statusDot");
  const txt = document.getElementById("statusText");
  if (dot) dot.className = "status-dot" + (online ? " online" : "");
  if (txt) txt.textContent = online ? "Claude AI connected" : "Demo mode (add API key)";
}

// ── FORM WIRING ───────────────────────────────────────────
function wireForm() {
  document.getElementById("nextBtn1")?.addEventListener("click", () => goStep(2));
  document.getElementById("nextBtn2")?.addEventListener("click", () => goStep(3));
  document.getElementById("nextBtn3")?.addEventListener("click", () => goStep(4));
  document.getElementById("backBtn2")?.addEventListener("click", () => goStep(1));
  document.getElementById("backBtn3")?.addEventListener("click", () => goStep(2));
  document.getElementById("backBtn4")?.addEventListener("click", () => goStep(3));
  document.getElementById("generateBtn")?.addEventListener("click", handleGenerate);
}

function wireNav() {
  document.getElementById("backToForm")?.addEventListener("click", showLanding);
  document.getElementById("exportPdfBtn")?.addEventListener("click", handleExport);
  document.getElementById("newIdeaBtn")?.addEventListener("click", showLanding);
}

function wireTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab_" + tab)?.classList.add("active");
    });
  });
}

function wireRadioCards() {
  document.querySelectorAll(".radio-card").forEach(card => {
    card.addEventListener("click", () => {
      const name = card.dataset.group;
      document.querySelectorAll(`.radio-card[data-group="${name}"]`).forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      const input = card.querySelector("input");
      if (input) input.checked = true;
    });
  });
}

// ── STEP NAVIGATION ───────────────────────────────────────
function goStep(step) {
  if (step > currentStep && !validateStep(currentStep)) return;
  currentStep = step;

  document.querySelectorAll(".form-step").forEach((el, i) => {
    el.classList.toggle("active", i + 1 === step);
  });

  document.querySelectorAll(".step-bar").forEach((bar, i) => {
    bar.className = "step-bar" + (i + 1 < step ? " done" : i + 1 === step ? " active" : "");
  });

  const counter = document.getElementById("stepCounter");
  if (counter) counter.textContent = `Step ${step} of ${TOTAL_STEPS}`;

  updateReviewPanel();
}

function validateStep(step) {
  const required = {
    1: ["ideaName", "ideaIndustry"],
    2: ["ideaProblem", "ideaSolution"],
    3: [],
    4: [],
  };
  const fields = required[step] || [];
  let valid = true;
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el && !el.value.trim()) {
      el.style.borderColor = "#fca5a5";
      setTimeout(() => el.style.borderColor = "", 2000);
      valid = false;
    }
  });
  if (!valid) showToast("Please fill in all required fields");
  return valid;
}

function getFormData() {
  const get = id => document.getElementById(id)?.value?.trim() || "";
  const getRadio = name => document.querySelector(`input[name="${name}"]:checked`)?.value || "";
  return {
    name: get("ideaName"),
    industry: get("ideaIndustry"),
    problem: get("ideaProblem"),
    solution: get("ideaSolution"),
    audience: get("ideaAudience"),
    revenueModel: get("ideaRevenue") || getRadio("revenueType"),
    market: get("ideaMarket") || "India",
    stage: get("ideaStage") || getRadio("stageType"),
  };
}

function updateReviewPanel() {
  if (currentStep !== 4) return;
  const data = getFormData();
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val || "—"; };
  set("rev_name", data.name);
  set("rev_industry", data.industry);
  set("rev_problem", data.problem);
  set("rev_solution", data.solution);
  set("rev_audience", data.audience);
  set("rev_revenue", data.revenueModel);
  set("rev_market", data.market);
}

// ── GENERATE ──────────────────────────────────────────────
async function handleGenerate() {
  const idea = getFormData();
  if (!idea.name || !idea.problem) { showToast("Please fill in your idea name and problem statement"); goStep(1); return; }

  showLoading();

  try {
    let data;
    if (apiOnline) {
      data = await generateCanvas(idea);
    } else {
      await new Promise(r => setTimeout(r, 2800));
      data = buildDemoData(idea);
      showToast("Demo mode — connect API for real AI analysis");
    }
    resultData = data;
    hideLoading();
    showResult(data);
  } catch (err) {
    hideLoading();
    showError(err.message || "Generation failed. Please try again.");
    console.error(err);
  }
}

// ── RENDER RESULT ─────────────────────────────────────────
function showResult(data) {
  document.getElementById("landingPage").style.display = "none";
  document.getElementById("resultPage").style.display = "block";
  window.scrollTo(0, 0);

  const { idea, canvas, swot, market, financials, insight } = data;

  document.getElementById("resultIdeaName").textContent = idea.name;
  document.getElementById("resultIndustry").textContent = idea.industry;

  // Insight strip
  const score = insight.score || 7;
  const scoreEl = document.getElementById("insightScore");
  if (scoreEl) {
    scoreEl.textContent = score;
    scoreEl.style.color = score >= 7 ? "#166534" : score >= 5 ? "#92400e" : "#991b1b";
  }
  const verdictEl = document.getElementById("insightVerdict");
  if (verdictEl) {
    verdictEl.textContent = insight.verdict || "";
    verdictEl.className = "score-verdict " + (score >= 7 ? "verdict-good" : score >= 5 ? "verdict-mid" : "verdict-low");
    verdictEl.style.background = score >= 7 ? "#dcfce7" : score >= 5 ? "#fef3c7" : "#fee2e2";
    verdictEl.style.color = score >= 7 ? "#166534" : score >= 5 ? "#92400e" : "#991b1b";
  }
  setText("insightRisk", insight.topRisk);
  setText("insightOpportunity", insight.topOpportunity);
  setText("insightFirstStep", insight.firstStep);

  // Metrics
  setText("metTAM", "$" + (market.tam?.value || "—"));
  setText("metSAM", "$" + (market.sam?.value || "—"));
  setText("metSOM", "$" + (market.som?.value || "—"));
  setText("metBreakEven", (financials.breakEvenMonth || "—") + " mo");

  // Similar companies
  const simEl = document.getElementById("similarCompanies");
  if (simEl && insight.similarCompanies) {
    simEl.innerHTML = insight.similarCompanies.map(c => `<span class="similar-chip">${c}</span>`).join("");
  }

  // Render all sections
  renderCanvas(canvas);
  renderSwot(swot);
  renderMarket(market);
  renderFinancials(financials);
}

function renderMarket(market) {
  const bars = [
    { id: "tamBar", pct: market.tamPercent || 100, color: "#1d4ed8" },
    { id: "samBar", pct: market.samPercent || 10, color: "#166534" },
    { id: "somBar", pct: market.somPercent || 2, color: "#92400e" },
  ];
  bars.forEach(({ id, pct, color }) => {
    const el = document.getElementById(id);
    if (el) { el.style.width = pct + "%"; el.style.background = color; }
  });

  setText("tamVal", "$" + (market.tam?.value || "—"));
  setText("samVal", "$" + (market.sam?.value || "—"));
  setText("somVal", "$" + (market.som?.value || "—"));
  setText("tamDesc", market.tam?.description || "");
  setText("samDesc", market.sam?.description || "");
  setText("somDesc", market.som?.description || "");
}

// ── EXPORT ────────────────────────────────────────────────
async function handleExport() {
  if (!resultData) return;
  showToast("Generating PDF...");
  try {
    await exportToPDF(resultData);
    showToast("PDF downloaded!");
  } catch (e) {
    showToast("PDF export failed — try again");
    console.error(e);
  }
}

// ── LOADING ───────────────────────────────────────────────
let loadingInterval = null;

function showLoading() {
  const overlay = document.getElementById("loadingOverlay");
  if (overlay) overlay.classList.add("active");

  const steps = document.querySelectorAll(".loading-step");
  let idx = 0;
  steps.forEach(s => s.className = "loading-step");

  loadingInterval = setInterval(() => {
    steps.forEach((s, i) => {
      s.className = "loading-step" + (i < idx ? " done" : i === idx ? " active" : "");
    });
    idx = (idx + 1) % (steps.length + 1);
  }, 600);
}

function hideLoading() {
  clearInterval(loadingInterval);
  const overlay = document.getElementById("loadingOverlay");
  if (overlay) overlay.classList.remove("active");
}

// ── UTILS ─────────────────────────────────────────────────
function showLanding() {
  document.getElementById("landingPage").style.display = "block";
  document.getElementById("resultPage").style.display = "none";
  window.scrollTo(0, 0);
}

function showError(msg) {
  const el = document.getElementById("errorBox");
  if (el) { el.textContent = msg; el.style.display = "block"; setTimeout(() => el.style.display = "none", 5000); }
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val || "—";
}

init().catch(console.error);
