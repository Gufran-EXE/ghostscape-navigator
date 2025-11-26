# Tech Stack & Development Conventions

## Frontend Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with custom spooky theme
- **Routing**: React Router v6
- **State Management**: React hooks (useState, useEffect, useCallback)

## Backend Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express
- **AI Provider**: OpenAI API (GPT-3.5-turbo)
- **Web Scraping**: Cheerio + Axios
- **Module System**: ESM (import/export)

## TypeScript Conventions
- Strict mode enabled in all tsconfig files
- Define Props interfaces for all components
- Avoid `any` types - use `unknown` or proper types
- Use type inference where clear
- Export types/interfaces when shared across files

## React Conventions
- **Components**: Functional components only, no class components
- **Hooks**: Use built-in hooks (useState, useEffect, useCallback, useMemo)
- **Props**: Destructure in function signature with TypeScript interface
- **Naming**: PascalCase for components, camelCase for functions/variables
- **File naming**: PascalCase for component files (e.g., `BrowserChrome.tsx`)

## File Structure
```
client/src/
├── components/
│   └── layout/          # Layout components (headers, sidebars, chrome)
├── features/            # Feature-specific components
├── pages/               # Route/page components
├── utils/               # Shared utilities and helpers
├── App.tsx              # Root app component
└── main.tsx             # Entry point

server/src/
├── routes/              # Express route handlers
├── services/            # Business logic (AI, scraping)
└── index.ts             # Server entry point
```

## Styling Conventions
- **Tailwind First**: Use utility classes for all styling
- **Custom CSS**: Only for complex animations or reusable patterns
- **Theme Colors**: Use semantic names from tailwind.config.js
  - `bg-spooky-black` instead of `bg-[#020617]`
  - `text-neon-green` instead of `text-[#39ff14]`
- **Spacing**: Use Tailwind scale (p-4, gap-6, mt-8, etc.)
- **Responsive**: Mobile-first approach, but optimized for desktop

## Design System
- **Borders**: 2-3px solid with neon colors (`border-2 border-neon-green`)
- **Glow Effects**: Use `neon-glow` utility class for text-shadow
- **Buttons**: Slime-like with rounded corners, glow, and hover effects
- **Animations**: Subtle pulse, fade, wobble on hover
- **Icons**: Ghost emoji (👻), pumpkin (🎃), spider web (🕸️)
- **Fonts**: Monospace (Courier New) for retro feel

## API Endpoints
- `GET /api/fetch?url=...` - Fetch and parse webpage content
- `POST /api/analyze` - AI analysis (summary, haunted score, highlights, ads)
- `POST /api/spookify` - Rewrite content in spooky horror style

## Environment Variables
- `OPENAI_API_KEY` - Required for AI features (optional in dev mode)
- `PORT` - Server port (default: 3001)

## Code Quality
- Use async/await for all promises
- Handle errors gracefully with try/catch
- Provide user-friendly error messages
- Log errors to console for debugging
- Validate inputs on both client and server

## Component Composition
- Keep components small (< 150 lines)
- Extract reusable logic into custom hooks
- Pass data down via props, not global state
- Lift state up when shared between siblings
- Use composition over inheritance
