# Design Document

## Overview

The Core UI & Routing feature provides the foundational structure for Ghostscape Navigator, implementing a single-page application with three main routes using React Router v6. The design emphasizes component composition, clear separation of concerns, and a cohesive retro-spooky aesthetic throughout all pages. The architecture follows React best practices with functional components, TypeScript strict typing, and Tailwind CSS for styling.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     React Router                         │
│                    (BrowserRouter)                       │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                      App Component                       │
│                    (Route Definitions)                   │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│   Landing    │   │   Browser    │   │    About     │
│   Page (/)   │   │ Page (/browser)│  │ Page (/about)│
└──────────────┘   └──────────────┘   └──────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│Browser Chrome│   │   WebView    │   │  AI Sidebar  │
└──────────────┘   └──────────────┘   └──────────────┘
```

### Component Hierarchy

```
App.tsx
├── Landing.tsx (/)
│   ├── Hero section with title and subtitle
│   ├── Fake window chrome panel
│   └── CTA button to /browser
│
├── Browser.tsx (/browser)
│   ├── BrowserChrome.tsx
│   │   ├── Logo and app name
│   │   ├── URL input field
│   │   ├── Go button
│   │   ├── Back/Forward icons
│   │   ├── Theme toggle
│   │   └── Open AI Panel button
│   │
│   ├── Layout container (flex)
│   │   ├── Left sidebar (bookmarks)
│   │   ├── WebView.tsx (center)
│   │   └── AISidebar.tsx (right, collapsible)
│   │
│   └── State management for URL, loading, content
│
└── About.tsx (/about)
    ├── Project description
    ├── Feature list
    ├── Tech stack
    └── Navigation links
```

### Routing Strategy

- Use React Router v6's `BrowserRouter` for client-side routing
- Define routes in `App.tsx` using `<Routes>` and `<Route>` components
- Use `<Link>` components for navigation to prevent page reloads
- Implement catch-all route (`*`) that redirects to landing page
- No nested routes required for this feature (flat route structure)

## Components and Interfaces

### App Component

**File**: `client/src/App.tsx`

**Responsibility**: Root component that sets up routing and defines route mappings

**Props**: None (root component)

**State**: None (stateless routing container)

**Interface**:
```typescript
// No props interface needed
export default function App(): JSX.Element
```

### Landing Component

**File**: `client/src/pages/Landing.tsx`

**Responsibility**: Renders the welcome/home page with hero section and CTA

**Props**: None

**State**: None (static content)

**Interface**:
```typescript
export default function Landing(): JSX.Element
```

**Key Elements**:
- Main title with neon glow effect
- Subtitle with retro styling
- Hero panel with fake window chrome (border styling)
- Ghost icon (emoji or SVG)
- CTA button linking to `/browser`
- Animated background (CSS gradient with noise/glitch effect)

### Browser Component

**File**: `client/src/pages/Browser.tsx`

**Responsibility**: Main browser interface container, manages URL state and layout

**Props**: None

**State**:
```typescript
interface BrowserState {
  currentUrl: string;
  isLoading: boolean;
  isSidebarOpen: boolean;
}
```

**Interface**:
```typescript
export default function Browser(): JSX.Element
```

**Key Responsibilities**:
- Manage current URL state
- Handle URL navigation (Go button click)
- Toggle AI sidebar visibility
- Pass state down to child components via props
- Coordinate layout between chrome, webview, and sidebar

### BrowserChrome Component

**File**: `client/src/components/BrowserChrome.tsx`

**Responsibility**: Top navigation bar with URL input and controls

**Props**:
```typescript
interface BrowserChromeProps {
  currentUrl: string;
  onUrlChange: (url: string) => void;
  onNavigate: () => void;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}
```

**State**: Local input state for URL field

**Interface**:
```typescript
export default function BrowserChrome(props: BrowserChromeProps): JSX.Element
```

**Key Elements**:
- Logo (ghost emoji or icon)
- App name text
- URL input field (controlled component)
- Go button
- Back/Forward icons (placeholder buttons for now)
- Theme toggle button
- Open AI Panel button

### WebView Component

**File**: `client/src/components/WebView.tsx`

**Responsibility**: Display area for loaded webpage content

**Props**:
```typescript
interface WebViewProps {
  url: string;
  isLoading: boolean;
  content?: string;
}
```

**State**: None (controlled by parent)

**Interface**:
```typescript
export default function WebView(props: WebViewProps): JSX.Element
```

**Display States**:
- Empty state: "Enter a URL to begin your haunted journey..."
- Loading state: Spinner or skeleton with spooky message
- Content state: Display URL and content preview

### AISidebar Component

**File**: `client/src/components/AISidebar.tsx`

**Responsibility**: Collapsible right panel for AI analysis (empty state for now)

**Props**:
```typescript
interface AISidebarProps {
  isOpen: boolean;
  hasContent: boolean;
}
```

**State**: None (controlled by parent)

**Interface**:
```typescript
export default function AISidebar(props: AISidebarProps): JSX.Element
```

**Display States**:
- Collapsed: Hidden (width: 0 or display: none)
- Open + Empty: "No spirits here yet. Load a page to summon them."
- Open + Content: Placeholder for future AI analysis results

### About Component

**File**: `client/src/pages/About.tsx`

**Responsibility**: Informational page describing the project

**Props**: None

**State**: None (static content)

**Interface**:
```typescript
export default function About(): JSX.Element
```

**Content Sections**:
1. What is Ghostscape Navigator
2. How it resurrects 90s browser style
3. How AI is used (summarize, haunt-check)
4. Built with Kiro (specs, steering, hooks)
5. Navigation links back to home and browser

## Data Models

### URL State

```typescript
interface UrlState {
  value: string;        // Current URL string
  isValid: boolean;     // Whether URL is valid format
  isLoading: boolean;   // Whether content is being fetched
}
```

### Sidebar State

```typescript
interface SidebarState {
  isOpen: boolean;      // Visibility toggle
  hasContent: boolean;  // Whether AI analysis is available
}
```

### Route Configuration

```typescript
interface RouteConfig {
  path: string;         // Route path
  element: JSX.Element; // Component to render
}

const routes: RouteConfig[] = [
  { path: '/', element: <Landing /> },
  { path: '/browser', element: <Browser /> },
  { path: '/about', element: <About /> },
  { path: '*', element: <Navigate to="/" replace /> }
];
```

## Correctness Properties


*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: SPA Navigation Consistency

*For any* navigation action (link click, back button, forward button), the application should update the route and render the appropriate component without triggering a full page reload, and the browser URL should reflect the new route.

**Validates: Requirements 2.1, 2.2, 2.4**

### Property 2: Sidebar Toggle Idempotence

*For any* sidebar state (open or closed), clicking the toggle button twice should return the sidebar to its original state.

**Validates: Requirements 6.3**

### Property 3: Content Display Consistency

*For any* loaded content with a valid URL, the WebView component should display both the URL and the content preview.

**Validates: Requirements 5.4**

### Property 4: Theme Consistency Across Pages

*For any* page component (Landing, Browser, About), the rendered output should include dark background styling from the spooky color palette.

**Validates: Requirements 8.1**

### Property 5: Typography Consistency

*For any* page component, the rendered output should apply monospace font family to text elements.

**Validates: Requirements 8.4**

## Error Handling

### Route Errors

- **Undefined Routes**: When a user navigates to a route that doesn't match any defined paths, redirect to the landing page (`/`) using React Router's `Navigate` component
- **Component Load Failures**: If a page component fails to render, display a fallback error boundary with a spooky error message and link back to home

### State Errors

- **Invalid URL Input**: When a user enters an invalid URL format in the browser chrome, display a subtle error indicator but don't prevent submission (validation will occur at the API level)
- **Missing Props**: All components should have default prop values or handle undefined props gracefully to prevent runtime errors

### Navigation Errors

- **Browser History Issues**: If browser back/forward navigation fails, ensure the app doesn't crash and maintains the current route
- **Concurrent Navigation**: If multiple navigation actions occur simultaneously, ensure the last action takes precedence

## Testing Strategy

### Unit Testing Approach

This feature will use **Vitest** as the testing framework with **React Testing Library** for component testing. Unit tests will focus on:

1. **Component Rendering**: Verify that each component renders without crashing and displays expected elements
2. **User Interactions**: Test button clicks, input changes, and navigation actions
3. **Conditional Rendering**: Verify different display states (empty, loading, content)
4. **Props Handling**: Ensure components correctly receive and use props

Example unit tests:
- Landing page renders with correct title and CTA button
- Browser chrome displays all required controls
- WebView shows appropriate state based on props
- AI sidebar toggles visibility when button is clicked
- About page contains all required content sections
- Undefined routes redirect to landing page

### Property-Based Testing Approach

This feature will use **fast-check** for property-based testing in TypeScript. Property-based tests will verify universal behaviors across many inputs:

1. **Navigation Properties**: Test that navigation works correctly for any valid route
2. **Toggle Properties**: Test that toggle behavior is consistent regardless of initial state
3. **Rendering Properties**: Test that components render correctly with any valid props
4. **Theme Properties**: Test that styling is consistent across all pages

Each property-based test will:
- Run a minimum of 100 iterations with randomly generated inputs
- Be tagged with a comment referencing the specific correctness property from this design document
- Use the format: `// Feature: ui-routing, Property {number}: {property_text}`
- Focus on testing invariants that should hold across all valid inputs

Example property tests:
- For any route path, navigation should update URL without page reload (Property 1)
- For any initial sidebar state, double-toggle returns to original state (Property 2)
- For any valid content object, WebView displays URL and preview (Property 3)
- For any page component, dark theme classes are applied (Property 4)

### Integration Testing

While not the primary focus, integration tests may be added to verify:
- Complete user flows (landing → browser → about)
- Interaction between Browser component and its children
- Route transitions with state preservation

### Test Configuration

- Tests will be co-located with components using `.test.tsx` suffix
- Test files will be placed in the same directory as the component they test
- Shared test utilities will be placed in `client/src/utils/test-helpers.ts`
- Mock data generators for property tests will be in `client/src/utils/generators.ts`

## Implementation Notes

### Styling Approach

- Use Tailwind utility classes for all styling
- Define custom utilities in `client/src/index.css` for reusable patterns:
  - `.neon-glow` for text shadow effects
  - `.retro-border` for chunky 90s-style borders
  - `.spooky-gradient` for background gradients
- Apply animations using Tailwind's animation utilities or custom CSS animations

### State Management

- Use React's `useState` hook for local component state
- Pass state down through props (no global state needed for this feature)
- Lift state up to Browser component for shared state between chrome, webview, and sidebar
- Use `useCallback` for event handlers passed as props to prevent unnecessary re-renders

### Performance Considerations

- Lazy load page components using React's `lazy()` and `Suspense` if bundle size becomes an issue
- Memoize expensive computations with `useMemo` if needed
- Avoid unnecessary re-renders by using `React.memo` for pure components

### Accessibility

- Ensure all interactive elements are keyboard accessible
- Use semantic HTML elements (`<nav>`, `<main>`, `<aside>`)
- Provide appropriate ARIA labels for icon buttons
- Maintain sufficient color contrast despite dark theme
- Ensure focus indicators are visible on all interactive elements

### Browser Compatibility

- Target modern browsers (Chrome, Firefox, Safari, Edge)
- Use standard React Router v6 features (no experimental APIs)
- Avoid browser-specific CSS that isn't supported by Tailwind
- Test in at least Chrome and Firefox during development
