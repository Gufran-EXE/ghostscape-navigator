# 👻 Ghostscape Navigator – Netscape 2025 (AI Edition)

> A resurrected 90s-style browser with an AI haunting inside.  
> Built for the **Kiroween Hackathon** – Resurrection category.

Ghostscape Navigator brings the spirit of classic Netscape-era browsing back from the dead and fuses it with modern AI superpowers.  
Enter any URL, and our haunted backend will:

- Fetch and sanitize the page
- Summarize the content
- Score how “haunted” it is
- Highlight spooky sections
- Ghost out ad-like content
- Rewrite the page in full horror (“Spookify” mode)

All wrapped in a retro, neon-glow Halloween UI.

---

## 🎯 Hackathon Info

- **Category:** Resurrection – revive dead tech (90s browser) with modern AI
- **Bonus fit:** Costume Contest (spooky UI) + Best Startup Project (dev-tool-style browser)
- **Built with:** Kiro (AI-powered IDE) using:
  - Vibe coding in chat
  - Specs-driven development
  - Steering docs
  - Agent hooks
  - MCP configuration

---

## 🚀 Features

- 🧟 **Resurrected 90s Browser Shell**
  - Retro chrome bar, chunky borders, ghost logo
  - Left bookmarks sidebar (Cursed Sites, Dark Docs)
  - Dark void background with neon accents

- 🔮 **AI “Haunted Page” Analysis**
  - `POST /api/fetch-page` → extract main readable text
  - `POST /api/analyze-page` → OpenAI-powered analysis:
    - Summary of the page
    - Haunted score (0–10) with color + ghost icons
    - Spooky highlights
    - Ghosted ads (ad-like sections)
    - Spookified horror-style rewrite of the page

- 👻 **AI Spirits Sidebar**
  - Summary, Haunted Score, Spooky Highlights, Ghosted Ads
  - “Spookify” toggle to see the horror version
  - Spooky loading and error states
  - Fallback behavior when `OPENAI_API_KEY` is missing

- 🌫️ **Kiroween Visuals**
  - Deep-space background, neon glow, hover animations
  - Haunted mode toggle (fog layer + subtle jitter)
  - Ghost cursor / spooky micro-interactions

- 🧪 **Serious Testing**
  - Vitest + Testing Library + fast-check
  - Property-based tests for:
    - score bounds
    - color mapping
    - ghost icon scaling
    - loading states and resilience

---

## 🧠 How Kiro Was Used

This project was built end-to-end inside **Kiro**, using multiple features:

- 💬 **Vibe Coding**
  - High-level description of Ghostscape Navigator in chat
  - Kiro scaffolded the project (client, server, shared types)
  - Incremental refinement of components (BrowserChrome, WebView, AISidebar, Browser page)

- 📄 **Specs (`.kiro/specs/`)**
  - `ui-routing` spec: routing, Landing, About, Browser layout
  - `ai-backend` + `ai-backend-integration` specs: 
    - `fetch-page` + `analyze-page` routes
    - AI service, shared types, error handling
    - Orchestration in `Browser.tsx` and wiring to UI

- 🎛 **Steering (`.kiro/steering/`)**
  - Product + tech-stack steering docs guide Kiro to:
    - Use React + TypeScript + Tailwind
    - Maintain 90s + spooky visual language
    - Keep components small and typed

- 🪝 **Agent Hook (`.kiro/hooks/Frontend Tests on Save`)**
  - On every frontend file save:
    - Runs Vitest tests
    - Parses output and prints a spooky summary:
      - passed / failed tests
      - failed test names
      - haunted warning if tests fail

- 🌐 **MCP (`.kiro/mcp/mcp.json`)**
  - Configured MCP servers for:
    - HTTP fetching (for sample pages / docs)
    - Web/docs search (with placeholder API keys)
  - Used conceptually during development to explore pages and refine prompts.

---

## 🧩 Tech Stack

- **Frontend:** React, Vite, TypeScript, Tailwind CSS
- **Routing:** React Router
- **Backend:** Node.js, Express, TypeScript
- **AI:** OpenAI API (via `OPENAI_API_KEY`)
- **Testing:** Vitest, @testing-library/*, fast-check, jsdom
- **Dev Environment:** Kiro (specs, steering, hooks, MCP)

---

## 📁 Project Structure

```txt
.
├─ .kiro/
│  ├─ hooks/
│  │  ├─ on-save-typecheck.json
│  │  └─ on-save-frontend-tests.json
│  ├─ mcp/
│  │  └─ mcp.json
│  ├─ specs/
│  │  ├─ ui-routing/
│  │  └─ ai-backend/
│  └─ steering/
│     ├─ product.md
│     └─ tech-stack.md
├─ client/           # React + Vite frontend
│  ├─ src/
│  │  ├─ pages/      # Landing, Browser, About
│  │  ├─ components/ # BrowserChrome, WebView, AISidebar, layout
│  │  ├─ api/        # fetchPage, analyzePage
│  │  └─ utils/      # scoreColor, ghostIcons, spookyMessages
├─ server/           # Node + Express backend
│  ├─ src/
│  │  ├─ routes/     # fetch-page.ts, analyze-page.ts
│  │  ├─ services/   # ai.ts, scraper.ts
│  │  └─ index.ts    # Express app setup
├─ shared/           # Shared TypeScript types
├─ .env.example
├─ README.md
└─ package.json
