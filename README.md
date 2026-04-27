# BizCanvas 🎯

**AI-powered startup idea validator. Fill a 2-minute form — get a full Business Model Canvas, SWOT analysis, market sizing, and 3-year financial projection.**

No consultants. No spreadsheets. No fluff. Just Claude AI doing the heavy thinking so you can focus on building.

![BizCanvas](https://img.shields.io/badge/Status-Active-22c55e?style=flat-square) ![Claude AI](https://img.shields.io/badge/Powered%20by-Claude%20Sonnet-7c3aed?style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-18+-3b82f6?style=flat-square&logo=node.js&logoColor=white) ![License](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)

---

## What it generates

For any startup idea, BizCanvas produces:

- **Business Model Canvas** — All 9 Osterwalder blocks: Key Partners, Activities, Resources, Value Props, Customer Relationships, Channels, Segments, Cost Structure, Revenue Streams
- **SWOT Analysis** — Strengths, Weaknesses, Opportunities, Threats — specific to your idea
- **Market Size** — TAM, SAM, SOM with reasoning and visual breakdown
- **3-Year Financial Projection** — Monthly revenue, costs, profit/loss chart with break-even point
- **AI Validation Score** — 1-10 score with verdict, top risk, top opportunity, and first action step
- **PDF Export** — Full report as a downloadable, shareable PDF

---

## Tech Stack

| Layer | Technology |
|---|---|
| AI | Claude Sonnet via Anthropic API |
| Backend | Node.js + Express |
| Frontend | Vanilla JS (ES Modules), Chart.js 4 |
| PDF Export | jsPDF (browser-side) |
| Styling | Custom CSS — editorial light theme |

---

## Getting Started

### Option A — Demo mode (zero setup)

```bash
git clone https://github.com/YOUR_USERNAME/bizcanvas.git
cd bizcanvas/frontend
python -m http.server 3000
```

Open `http://localhost:3000`. Works immediately with smart fallback data — no API key needed.

---

### Option B — Full AI mode (Claude Sonnet)

#### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/bizcanvas.git
cd bizcanvas
```

#### 2. Set up backend
```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
PORT=3002
```

Get a free API key → [console.anthropic.com](https://console.anthropic.com)

#### 3. Start backend
```bash
node server.js
```

You'll see:
```
✅ BizCanvas API running at http://localhost:3002
   AI Mode: ✅ Claude Sonnet connected
```

#### 4. Open frontend
```bash
cd ../frontend
python -m http.server 3000
# Open http://localhost:3000
```

---

## Project Structure

```
bizcanvas/
├── backend/
│   ├── server.js        # Express API — 5 parallel Claude calls
│   ├── prompts.js       # All Claude prompt templates
│   └── package.json
├── frontend/
│   ├── index.html       # Landing + 4-step form + results page
│   ├── css/
│   │   └── main.css     # Editorial light theme
│   └── js/
│       ├── app.js       # Form flow, rendering, state
│       ├── canvas.js    # Business Model Canvas renderer
│       ├── swot.js      # SWOT card renderer
│       ├── financials.js # Chart.js financial projection
│       ├── api.js       # Backend calls + demo fallback
│       └── export.js    # PDF generation with jsPDF
└── README.md
```

---

## How it works

1. User fills 4-step form (startup name, problem, solution, audience, revenue model)
2. Frontend sends one POST to `/api/generate`
3. Backend fires **5 parallel Claude Sonnet calls** — each with a specialized prompt
4. All results return together and render instantly
5. User can switch between 4 tabs (Canvas, SWOT, Market, Financials)
6. One click exports everything as a branded PDF

---

## License

MIT — free to use, modify, and distribute.

---

*Built with Node.js, Anthropic Claude, Chart.js, and jsPDF. No databases. No accounts. Just AI-powered startup thinking.*
