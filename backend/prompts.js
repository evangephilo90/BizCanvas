function buildCanvasPrompt(idea) {
  return `You are a world-class startup strategist and business model expert.

A founder has shared their startup idea. Generate a complete Business Model Canvas for it.

STARTUP DETAILS:
- Name: ${idea.name}
- Industry: ${idea.industry}
- Problem: ${idea.problem}
- Solution: ${idea.solution}
- Target Audience: ${idea.audience}
- Revenue Model: ${idea.revenueModel}
- Location/Market: ${idea.market || "India"}

Return ONLY a valid JSON object with this exact structure (no markdown, no explanation):
{
  "keyPartners": ["item1", "item2", "item3"],
  "keyActivities": ["item1", "item2", "item3"],
  "keyResources": ["item1", "item2", "item3"],
  "valuePropositions": ["item1", "item2", "item3", "item4"],
  "customerRelationships": ["item1", "item2", "item3"],
  "channels": ["item1", "item2", "item3"],
  "customerSegments": ["item1", "item2", "item3"],
  "costStructure": ["item1 (X%)", "item2 (X%)", "item3 (X%)", "item4 (X%)"],
  "revenueStreams": ["item1", "item2", "item3"]
}

Each array must have 3-5 items. Be specific to this startup, not generic. Use real company names where relevant (e.g. AWS, Razorpay, Stripe).`;
}

function buildSwotPrompt(idea) {
  return `You are a sharp startup analyst. Generate a SWOT analysis for this startup idea.

STARTUP: ${idea.name}
INDUSTRY: ${idea.industry}
PROBLEM: ${idea.problem}
SOLUTION: ${idea.solution}
AUDIENCE: ${idea.audience}
REVENUE MODEL: ${idea.revenueModel}
MARKET: ${idea.market || "India"}

Return ONLY a valid JSON object (no markdown, no explanation):
{
  "strengths": ["specific strength 1", "specific strength 2", "specific strength 3"],
  "weaknesses": ["specific weakness 1", "specific weakness 2", "specific weakness 3"],
  "opportunities": ["specific opportunity 1", "specific opportunity 2", "specific opportunity 3"],
  "threats": ["specific threat 1", "specific threat 2", "specific threat 3"]
}

Be brutally honest and specific to this exact idea. Not generic business advice.`;
}

function buildMarketPrompt(idea) {
  return `You are a market research analyst specializing in startup market sizing.

Estimate the TAM, SAM, and SOM for this startup:

STARTUP: ${idea.name}
INDUSTRY: ${idea.industry}
PROBLEM: ${idea.problem}
AUDIENCE: ${idea.audience}
MARKET: ${idea.market || "India"}

Return ONLY a valid JSON object (no markdown, no explanation):
{
  "tam": {
    "value": "X.XB",
    "description": "one sentence explaining the total market",
    "reasoning": "how you calculated this"
  },
  "sam": {
    "value": "XXXM",
    "description": "one sentence explaining the serviceable market",
    "reasoning": "how you calculated this"
  },
  "som": {
    "value": "XXM",
    "description": "one sentence explaining realistic capture in 3 years",
    "reasoning": "how you calculated this"
  },
  "tamPercent": 100,
  "samPercent": 15,
  "somPercent": 2
}

Use realistic numbers. Value format: use B for billions (e.g. "4.2B"), M for millions (e.g. "420M"), K for thousands.`;
}

function buildFinancialsPrompt(idea) {
  return `You are a startup CFO creating a 3-year financial model.

Create a realistic monthly financial projection for this startup:

STARTUP: ${idea.name}
INDUSTRY: ${idea.industry}
REVENUE MODEL: ${idea.revenueModel}
AUDIENCE: ${idea.audience}
MARKET: ${idea.market || "India"}

Assumptions to make:
- Start from month 1 (product launch)
- Costs are higher than revenue for the first 12-18 months (typical startup burn)
- Revenue grows exponentially as product-market fit is found
- Show realistic break-even point

Return ONLY a valid JSON object (no markdown, no explanation):
{
  "months": ["Jan 25", "Feb 25", "Mar 25", "Apr 25", "May 25", "Jun 25", "Jul 25", "Aug 25", "Sep 25", "Oct 25", "Nov 25", "Dec 25", "Jan 26", "Feb 26", "Mar 26", "Apr 26", "May 26", "Jun 26", "Jul 26", "Aug 26", "Sep 26", "Oct 26", "Nov 26", "Dec 26", "Jan 27", "Feb 27", "Mar 27", "Apr 27", "May 27", "Jun 27", "Jul 27", "Aug 27", "Sep 27", "Oct 27", "Nov 27", "Dec 27"],
  "revenue": [array of 36 numbers in rupees/dollars],
  "costs": [array of 36 numbers in rupees/dollars],
  "breakEvenMonth": number (1-36, the month revenue first exceeds costs),
  "currency": "INR",
  "keyAssumptions": ["assumption 1", "assumption 2", "assumption 3"]
}

Revenue and costs must be realistic integers. Early months: revenue 10k-100k, costs 200k-500k. By month 36: revenue should be 5-20x costs for a successful scenario.`;
}

function buildInsightPrompt(idea) {
  return `You are a startup mentor who has seen thousands of ideas. Give a direct, honest assessment.

STARTUP: ${idea.name}
PROBLEM: ${idea.problem}
SOLUTION: ${idea.solution}
AUDIENCE: ${idea.audience}
REVENUE MODEL: ${idea.revenueModel}

Return ONLY a valid JSON object (no markdown, no explanation):
{
  "score": 7,
  "verdict": "Promising with caveats",
  "topRisk": "One sentence about the single biggest risk",
  "topOpportunity": "One sentence about the single biggest opportunity",
  "firstStep": "The most important first action this founder should take this week",
  "similarCompanies": ["Company1", "Company2", "Company3"]
}

Score is 1-10. Verdict options: "Strong idea", "Promising with caveats", "Needs refinement", "High risk territory". Be direct and honest.`;
}

module.exports = { buildCanvasPrompt, buildSwotPrompt, buildMarketPrompt, buildFinancialsPrompt, buildInsightPrompt };
