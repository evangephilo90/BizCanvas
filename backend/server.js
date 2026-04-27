require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Anthropic = require("@anthropic-ai/sdk");
const {
  buildCanvasPrompt,
  buildSwotPrompt,
  buildMarketPrompt,
  buildFinancialsPrompt,
  buildInsightPrompt,
} = require("./prompts");

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function hasKey() {
  return !!(process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== "your_api_key_here");
}

async function callClaude(prompt, maxTokens = 1500) {
  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: maxTokens,
    messages: [{ role: "user", content: prompt }],
  });
  const raw = response.content[0].text.trim();
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", ai: hasKey() ? "connected" : "missing_key" });
});

app.post("/api/generate", async (req, res) => {
  if (!hasKey()) return res.status(503).json({ error: "ANTHROPIC_API_KEY not configured" });

  const idea = req.body;
  if (!idea || !idea.name || !idea.problem) {
    return res.status(400).json({ error: "Missing required fields: name, problem" });
  }

  try {
    const [canvas, swot, market, financials, insight] = await Promise.all([
      callClaude(buildCanvasPrompt(idea), 1500),
      callClaude(buildSwotPrompt(idea), 800),
      callClaude(buildMarketPrompt(idea), 800),
      callClaude(buildFinancialsPrompt(idea), 2000),
      callClaude(buildInsightPrompt(idea), 600),
    ]);

    res.json({ canvas, swot, market, financials, insight, idea });
  } catch (err) {
    console.error("Generation error:", err.message);
    if (err instanceof SyntaxError) return res.status(500).json({ error: "AI returned malformed data — please try again" });
    if (err.status === 401) return res.status(401).json({ error: "Invalid API key" });
    if (err.status === 429) return res.status(429).json({ error: "Rate limited — please wait 30 seconds" });
    res.status(500).json({ error: "Generation failed: " + err.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n✅ BizCanvas API running at http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health`);
  console.log(`   AI Mode: ${hasKey() ? "✅ Claude Sonnet connected" : "⚠️  Add ANTHROPIC_API_KEY to .env"}\n`);
});
