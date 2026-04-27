let chartInstance = null;

export function renderFinancials(financials) {
  const canvas = document.getElementById("finChart");
  if (!canvas) return;
  if (chartInstance) { chartInstance.destroy(); chartInstance = null; }

  const { months, revenue, costs, breakEvenMonth, keyAssumptions, currency } = financials;
  const symbol = currency === "INR" ? "₹" : "$";

  function fmtVal(v) {
    if (v >= 10000000) return symbol + (v / 10000000).toFixed(1) + "Cr";
    if (v >= 100000) return symbol + (v / 100000).toFixed(1) + "L";
    if (v >= 1000) return symbol + (v / 1000).toFixed(0) + "k";
    return symbol + v;
  }

  const profit = revenue.map((r, i) => r - costs[i]);

  chartInstance = new Chart(canvas, {
    type: "line",
    data: {
      labels: months,
      datasets: [
        { label: "Revenue", data: revenue, borderColor: "#166534", backgroundColor: "rgba(22,101,52,0.05)", borderWidth: 2.5, pointRadius: 0, fill: true, tension: 0.4 },
        { label: "Costs", data: costs, borderColor: "#991b1b", borderWidth: 2, pointRadius: 0, fill: false, tension: 0.4 },
        { label: "Profit/Loss", data: profit, borderColor: "#1d4ed8", borderWidth: 1.5, pointRadius: 0, fill: false, tension: 0.4, borderDash: [5, 4] },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#fff",
          borderColor: "#dddbd2",
          borderWidth: 1,
          titleColor: "#9c9b93",
          bodyColor: "#18170f",
          padding: 10,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${fmtVal(Math.round(ctx.parsed.y))}`,
          },
        },
        annotation: breakEvenMonth ? {
          annotations: {
            breakEven: {
              type: "line",
              xMin: breakEvenMonth - 1,
              xMax: breakEvenMonth - 1,
              borderColor: "#22c55e",
              borderWidth: 1.5,
              borderDash: [4, 3],
              label: { content: "Break-even", display: true, position: "start", font: { size: 10 } },
            },
          },
        } : {},
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: "#9c9b93", font: { size: 10 }, maxTicksLimit: 12 },
        },
        y: {
          grid: { color: "rgba(0,0,0,0.04)" },
          border: { display: false },
          ticks: { color: "#9c9b93", font: { size: 10 }, callback: v => fmtVal(v) },
        },
      },
    },
  });

  const aEl = document.getElementById("finAssumptions");
  if (aEl && keyAssumptions) {
    aEl.innerHTML = (keyAssumptions).map(a =>
      `<div class="fin-assumption"><span>→</span><span>${a}</span></div>`
    ).join("");
  }
}

export function destroyChart() {
  if (chartInstance) { chartInstance.destroy(); chartInstance = null; }
}
