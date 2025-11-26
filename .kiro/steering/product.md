# Ghostscape Navigator – Netscape 2025 (AI Edition)

## Project Overview

**Product Name**: Ghostscape Navigator – Netscape 2025 (AI Edition)  
**Hackathon Category**: Resurrection – reviving a 90s browser with AI powers and horror design  
**Built For**: Kiroween 2025 Hackathon

## Vision
Resurrect the iconic Netscape Navigator browser from the 90s with modern AI capabilities and a spooky Halloween aesthetic. This project brings the nostalgia of 90s web browsing into 2025 with LLM-powered features wrapped in a haunted, retro interface.

## Core Features
1. **Retro Browser UI** - 90s-style browser chrome with URL bar, chunky borders, and pixel-art ghost logo
2. **AI Page Analysis** - Summarize any webpage, rate spookiness (0-10 haunted score)
3. **Ad Ghosting** - Detect and visually "ghost out" advertisements with transparency effects
4. **Spookify Mode** - Rewrite page content in horror/Halloween style using AI
5. **Haunted Scoring** - Rate how spooky/dark any webpage is on a 0-10 scale

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite (build tool)
- TailwindCSS (styling)
- React Router v6 (routing)

### Backend
- Node.js with TypeScript
- Express (API server)
- OpenAI API (GPT-3.5-turbo for AI features)
- Cheerio + Axios (web scraping)

## Design Conventions

### Color Palette
- **Background**: Deep dark slate (#020617, #050816)
- **Primary Accent**: Neon green (#39ff14)
- **Secondary Accent**: Neon orange (#ff6600)
- **Tertiary Accent**: Neon purple (#6b21a8, #9333ea)
- **Text**: Gray shades for readability (#d1d5db, #9ca3af)

### Visual Style
- **90s Retro Browser Aesthetic**:
  - Chunky borders (2-3px solid with neon colors)
  - Browser chrome bar with classic URL input
  - Pixel-art logo and ghost icons
  - Monospace fonts (Courier New)
  
- **Scary/Halloween Vibe**:
  - Neon glow effects on text and borders
  - Animated flicker on key elements
  - Hover "wobble" effects on interactive elements
  - Ghost cursor (optional enhancement)
  - Slime-like buttons for key CTAs (rounded, glowing, animated)
  - Subtle animations (pulse, fade, shake)

### Layout Principles
- Dark theme by default across all pages
- Consistent spacing using Tailwind scale (p-4, p-6, gap-4, etc.)
- Responsive but optimized for desktop (min-width: 1024px)
- Split-pane layout for browser view (content + AI sidebar)

## Coding Conventions

### TypeScript
- Strong typing throughout - no `any` types unless absolutely necessary
- Define Props interfaces for all components
- Use TypeScript strict mode
- Prefer type inference where clear

### React Components
- All components as function components using hooks
- Use `useState`, `useEffect`, `useCallback` as needed
- Keep components small and focused (single responsibility)
- Props destructuring in function signature

### File Organization
- **Layout components**: `client/src/components/layout/`
- **Feature components**: `client/src/features/*/`
- **Page components**: `client/src/pages/`
- **Shared utilities**: `client/src/utils/`
- **API routes**: `server/src/routes/`
- **Business logic**: `server/src/services/`

### Styling
- Prefer Tailwind utility classes over custom CSS
- Use custom classes only for complex animations or reusable patterns
- Define custom utilities in `index.css` using `@layer utilities`
- Maintain consistent spooky theme across all new UI elements
- Use semantic color names from Tailwind config (e.g., `bg-spooky-black`, `text-neon-green`)

## Kiro Behavior Guidelines

When working on this project, Kiro should:

1. **Favor small, composable components** - Break down complex UI into reusable pieces
2. **Maintain spooky theme consistency** - All new elements should use the neon/dark palette
3. **Use Tailwind utilities first** - Only write custom CSS for animations or complex effects
4. **Keep TypeScript strict** - Always define types and interfaces
5. **Follow file structure** - Place components in appropriate directories
6. **Preserve 90s aesthetic** - Chunky borders, retro fonts, pixel-art style
7. **Add Halloween flair** - Glow effects, spooky icons, haunted language in UI text

## Target Audience
Hackathon judges, nostalgic developers, Halloween enthusiasts, anyone who appreciates retro tech with modern AI twists.
