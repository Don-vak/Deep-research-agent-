# Deep Research Agent (Eve)

A multi-agent research system built with **Vercel Eve** that plans, researches, evaluates, and composes comprehensive cited reports.

This is an Eve (TypeScript) port of the ADK (Python) deep-search sample, demonstrating cross-framework AI agent development with a React frontend.

## Architecture

```
eve-deep-search/
├── agent/
│   ├── agent.ts                    # Root orchestrator config
│   ├── instructions.md             # Orchestrator system prompt
│   ├── tools/                      # 3 typed tools
│   │   ├── web-search.ts           # Mock web search (6 topic areas)
│   │   ├── evaluate-and-decide.ts  # Research loop controller
│   │   └── add-sources.ts          # Citation source tracker
│   ├── skills/                     # Agentic procedures
│   │   ├── research-strategy.md    # Plan generation guidelines
│   │   └── citation-format.md      # Source citation format
│   ├── subagents/                  # 4 specialist agents
│   │   ├── plan-generator/         # Creates research plan
│   │   ├── section-planner/        # Designs report outline
│   │   ├── research-evaluator/     # Critiques research quality
│   │   └── report-composer/        # Writes final cited report
│   ├── channels/                   # HTTP API
│   │   └── eve.ts                  # SSE streaming endpoint
│   └── lib/                        # Shared helpers
│       ├── state.ts                # Constants & types
│       ├── search-data.ts          # Mock search dataset
│       └── citations.ts            # Source tracking
├── frontend/                       # React + Vite + Tailwind CSS v4
│   └── src/
│       ├── App.tsx                 # Chat UI with activity timeline
│       └── components/...
```

## Eve Features Demonstrated

| Feature | Implementation |
|---|---|
| **Tools** (`defineTool` + zod) | 3 tools: web search, loop control, source tracking |
| **Skills** (markdown procedures) | Research strategy guidelines, citation format rules |
| **Subagents** (declared) | 4 specialist agents with own instructions |
| **Channels** (HTTP) | SSE streaming API at `/api/deep-search/eve/v1/session/:id` |
| **Research loop** | Up to 5 iterations of evaluate-and-refine |

## Quick Start

```bash
npm install
npm run dev        # Starts Eve agent backend on :3000
```

In another terminal:

```bash
cd frontend
npm install
npm run dev        # Starts React frontend on :5173 (proxied to backend)
```

Then open `http://localhost:5173` and ask a research question.

## Flow

1. **Plan** — Root agent calls `plan-generator` to create a research plan, presents it for user approval
2. **Outline** — `section-planner` creates a 4-6 section markdown report structure
3. **Research** — Root agent uses `web-search` tool to gather information for each section
4. **Evaluate** — `research-evaluator` grades the research (pass/fail) with follow-up queries
5. **Loop** — If fail & under 5 iterations, root agent does more research and re-evaluates
6. **Compose** — `report-composer` writes the final cited report with inline citations
7. **Present** — Final report displayed in the frontend with markdown rendering and source list
