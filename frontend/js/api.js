const BASE = "http://localhost:3002/api";

export async function checkHealth() {
  try {
    const r = await fetch(`${BASE}/health`, { signal: AbortSignal.timeout(2000) });
    return await r.json();
  } catch {
    return { status: "offline", ai: "offline" };
  }
}

export async function generateCanvas(idea) {
  const r = await fetch(`${BASE}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(idea),
    signal: AbortSignal.timeout(60000),
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({ error: r.statusText }));
    throw new Error(err.error || "Generation failed");
  }
  return r.json();
}

export function buildDemoData(idea) {
  const name = idea.name || "YourStartup";
  const industry = idea.industry || "Technology";
  return {
    idea,
    canvas: {
      keyPartners: ["Cloud infrastructure provider (AWS/GCP)", "Key distribution partners", "Technology API providers", "Industry association networks"],
      keyActivities: ["Core product development & iteration", "Customer acquisition & growth", "Data analysis & AI model training", "Partnership management"],
      keyResources: ["Engineering & product team", "Proprietary technology platform", "User data & insights", "Brand & community"],
      valuePropositions: [`Solves: ${idea.problem || "key user problem"} efficiently`, "10x better experience than existing solutions", "Saves users significant time and money", `Purpose-built for ${idea.audience || "target users"}`],
      customerRelationships: ["Self-serve onboarding with guided setup", "In-app help & automated support", "Community forum & user groups", "Regular product updates & changelog"],
      channels: ["App Store & Play Store", "SEO & content marketing", "Social media & influencer partnerships", "Referral & word-of-mouth program"],
      customerSegments: [idea.audience || "Primary target segment", "Early adopters & power users", "Enterprise & B2B segment (Year 2+)", "Adjacent market opportunities"],
      costStructure: ["Engineering & product team (55%)", "Cloud infrastructure & APIs (15%)", "Marketing & user acquisition (22%)", "Operations & overhead (8%)"],
      revenueStreams: [idea.revenueModel || "Primary subscription revenue", "Premium tier & add-ons", "Enterprise licensing (Year 2)", "Data & API monetization (Year 3)"],
    },
    swot: {
      strengths: ["Strong product-market fit for identified problem", "First-mover advantage in niche", "Lean team with high execution speed"],
      weaknesses: ["Limited brand recognition at launch", "Dependency on key technology partners", "Requires sustained marketing investment to scale"],
      opportunities: [`Growing ${industry} market with tailwinds`, "Underserved segments ripe for disruption", "AI/automation can dramatically reduce unit costs"],
      threats: ["Well-funded incumbents could copy core feature", "Regulatory changes in target market", "Customer acquisition cost inflation"],
    },
    market: {
      tam: { value: "8.5B", description: `Total global ${industry} market opportunity`, reasoning: "Based on global industry reports and comparable market data" },
      sam: { value: "850M", description: "Serviceable market in your target geography and segment", reasoning: "10% of TAM adjusted for geographic and demographic focus" },
      som: { value: "17M", description: "Realistic 3-year capture at 2% market penetration", reasoning: "2% SAM capture assuming strong execution and adequate funding" },
      tamPercent: 100, samPercent: 10, somPercent: 2,
    },
    financials: {
      months: Array.from({length:36},(_,i)=>{const d=new Date(2025,i,1);return d.toLocaleDateString("en",{month:"short",year:"2-digit"})}),
      revenue: Array.from({length:36},(_,i)=>Math.round(20000*Math.pow(1.15,i))),
      costs: Array.from({length:36},(_,i)=>Math.round(250000+i*12000)),
      breakEvenMonth: 20,
      currency: "INR",
      keyAssumptions: ["Monthly growth rate of 15% after initial traction", "Fixed costs grow linearly as team scales", "Break-even at ~20 months with seed funding"],
    },
    insight: {
      score: 7,
      verdict: "Promising with caveats",
      topRisk: "Customer acquisition cost may be higher than projected without strong organic channels",
      topOpportunity: `The ${industry} space has strong tailwinds — timing is favorable for a focused niche player`,
      firstStep: "Validate willingness to pay with 10 real customer conversations before writing a single line of code",
      similarCompanies: ["Notion", "Linear", "Loom"],
    },
  };
}
