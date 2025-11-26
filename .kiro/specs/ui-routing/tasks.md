# Implementation Plan

- [x] 1. Set up routing infrastructure and App component
  - Install React Router v6 if not already installed
  - Create App.tsx with BrowserRouter and route definitions
  - Define routes for /, /browser, /about, and catch-all redirect
  - Verify routing works by creating placeholder components
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [x] 1.1 Write property test for SPA navigation
  - **Property 1: SPA Navigation Consistency**
  - **Validates: Requirements 2.1, 2.2, 2.4**

- [x] 2. Implement Landing page component
  - Create Landing.tsx in client/src/pages/
  - Add main title "WELCOME TO GHOSTSCAPE NAVIGATOR" with neon glow styling
  - Add subtitle "A resurrected 90s browser with an AI haunting inside"
  - Create hero panel with fake window chrome styling (chunky borders)
  - Add ghost icon (emoji or SVG)
  - Add "Enter the Haunted Web" CTA button that links to /browser
  - Apply dark gradient background with animated effects
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ]* 2.1 Write unit tests for Landing page
  - Test that title and subtitle render correctly
  - Test that CTA button navigates to /browser
  - Test that hero panel and ghost icon are present
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [x] 3. Implement About page component
  - Create About.tsx in client/src/pages/
  - Add section describing what Ghostscape Navigator is
  - Add section explaining 90s browser style resurrection
  - Add section describing AI features (summarize, haunt-check)
  - Add section mentioning Kiro (specs, steering, hooks)
  - Add navigation links back to home and browser
  - Apply consistent spooky theming
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ]* 3.1 Write unit tests for About page
  - Test that all content sections are present
  - Test that navigation links work correctly
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 4. Implement BrowserChrome component
  - Create BrowserChrome.tsx in client/src/components/
  - Define BrowserChromeProps interface with TypeScript
  - Add logo (ghost emoji or icon) and app name
  - Add controlled URL input field
  - Add "Go" button that triggers onNavigate callback
  - Add back/forward navigation icon buttons (placeholder functionality)
  - Add theme toggle button (placeholder functionality)
  - Add "Open AI Panel" button that triggers onToggleSidebar callback
  - Apply retro 90s styling with chunky borders and neon colors
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ]* 4.1 Write unit tests for BrowserChrome
  - Test that all UI elements render correctly
  - Test that URL input is controlled and updates on change
  - Test that Go button calls onNavigate callback
  - Test that Open AI Panel button calls onToggleSidebar callback
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [x] 5. Implement WebView component
  - Create WebView.tsx in client/src/components/
  - Define WebViewProps interface with TypeScript
  - Implement empty state: display placeholder message when no URL
  - Implement loading state: display spinner/skeleton with spooky message
  - Implement content state: display URL and content preview
  - Apply appropriate styling for readability
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ]* 5.1 Write property test for content display
  - **Property 3: Content Display Consistency**
  - **Validates: Requirements 5.4**

- [ ]* 5.2 Write unit tests for WebView states
  - Test empty state renders placeholder message
  - Test loading state renders loading indicator
  - Test content state renders URL and content
  - _Requirements: 5.2, 5.3, 5.4_

- [x] 6. Implement AISidebar component
  - Create AISidebar.tsx in client/src/components/
  - Define AISidebarProps interface with TypeScript
  - Implement collapsed state (hidden or width: 0)
  - Implement open + empty state with message "No spirits here yet. Load a page to summon them."
  - Implement open + content state (placeholder for future AI results)
  - Apply spooky styling with neon borders and dark backgrounds
  - _Requirements: 6.1, 6.2, 6.5_

- [ ]* 6.1 Write property test for sidebar toggle
  - **Property 2: Sidebar Toggle Idempotence**
  - **Validates: Requirements 6.3**

- [ ]* 6.2 Write unit tests for AISidebar states
  - Test collapsed state hides sidebar
  - Test open + empty state shows empty message
  - Test visibility toggles correctly
  - _Requirements: 6.1, 6.2, 6.3_

- [x] 7. Implement Browser page component with layout
  - Create Browser.tsx in client/src/pages/
  - Set up state management for currentUrl, isLoading, isSidebarOpen
  - Implement URL change handler
  - Implement navigate handler (Go button click)
  - Implement sidebar toggle handler
  - Create layout structure with BrowserChrome at top
  - Create flex container with left sidebar, WebView center, AISidebar right
  - Pass state and handlers down to child components via props
  - _Requirements: 3.1, 4.1, 5.1, 6.1, 6.3, 6.4_

- [x] 7.1 Implement left sidebar with bookmarks
  - Add left sidebar area in Browser layout
  - Add placeholder bookmark sections: "Cursed Sites", "Dark Docs"
  - Apply retro styling consistent with 90s browser sidebars
  - Set fixed width that doesn't interfere with main content
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ]* 7.2 Write unit tests for Browser page
  - Test that all child components render correctly
  - Test that state updates propagate to children
  - Test that handlers are called correctly
  - Test that left sidebar renders with bookmark sections
  - _Requirements: 3.1, 4.1, 4.2, 5.1, 6.1_

- [x] 8. Apply consistent theming across all pages
  - Ensure all pages use dark background colors from spooky palette
  - Verify neon accent colors (green, orange, purple) on interactive elements
  - Apply chunky borders (2-3px) to major UI sections
  - Ensure monospace fonts are used for text elements
  - Add hover effects (glow, animations) to interactive elements
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ]* 8.1 Write property tests for theme consistency
  - **Property 4: Theme Consistency Across Pages**
  - **Validates: Requirements 8.1**
  - **Property 5: Typography Consistency**
  - **Validates: Requirements 8.4**

- [x] 9. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
