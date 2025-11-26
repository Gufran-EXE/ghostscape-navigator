i# Implementation Plan

- [x] 1. Create shared TypeScript types for API contracts
  - Define `FetchPageRequest`, `FetchPageResponse`, `AnalyzePageRequest`, `AnalyzePageResponse`, and `ErrorResponse` interfaces
  - Create types file that can be imported by both frontend and backend
  - Include JSDoc comments for all interfaces
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [x] 2. Implement backend fetch-page endpoint
  - Create `server/src/routes/fetch-page.ts` with POST handler
  - Add URL validation (format, protocol whitelist)
  - Integrate with existing scraper service
  - Add error handling for network failures and invalid URLs
  - Add logging for errors and successful fetches
  - Return typed `FetchPageResponse` or `ErrorResponse`
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 7.1, 7.2, 7.4_

- [x] 2.1 Write property test for fetch response structure
  - **Property 3: Fetch response structure**
  - **Validates: Requirements 1.4**

- [x] 2.2 Write property test for HTML sanitization
  - **Property 2: HTML sanitization and extraction**
  - **Validates: Requirements 1.2, 1.3**

- [x] 2.3 Write property test for input validation
  - **Property 11: Input validation**
  - **Validates: Requirements 7.4**

- [x] 2.4 Write unit tests for fetch-page route
  - Test valid URL handling
  - Test invalid URL error responses
  - Test network error handling
  - _Requirements: 1.1, 7.1, 7.2, 7.4_

- [x] 3. Update AI service for complete analysis
  - Modify `server/src/services/ai.ts` to return all required fields
  - Update OpenAI prompt to generate summary, hauntedScore (0-10), spookyHighlights (3-7 items), ghostedAds, and spookifiedDescription
  - Add response validation to ensure correct data types and ranges
  - Add error handling for OpenAI API failures
  - Check for API key at startup and log warning if missing
  - Return graceful fallback when API key is not configured
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 7.3, 11.1, 11.2, 11.3, 11.4_

- [x] 3.1 Write property test for haunted score bounds
  - **Property 5: Haunted score bounds**
  - **Validates: Requirements 2.2**

- [x] 3.2 Write property test for spooky highlights count
  - **Property 6: Spooky highlights count**
  - **Validates: Requirements 2.3**

- [x] 3.3 Write property test for spookified description length
  - **Property 7: Spookified description generation**
  - **Validates: Requirements 2.5**

- [x] 3.4 Write property test for LLM provider error handling
  - **Property 10: LLM provider error handling**
  - **Validates: Requirements 7.3**

- [x] 3.5 Write unit tests for AI service
  - Test summary generation with various text inputs
  - Test API key missing scenario
  - Test OpenAI API error handling
  - _Requirements: 2.1, 7.3, 11.2, 11.4_

- [x] 4. Implement backend analyze-page endpoint
  - Create `server/src/routes/analyze-page.ts` with POST handler
  - Add input validation for text field
  - Integrate with updated AI service
  - Add error handling for AI failures
  - Add logging for analysis requests and errors
  - Return typed `AnalyzePageResponse` or `ErrorResponse`
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 7.3, 7.4, 7.5_

- [x] 4.1 Write property test for analysis summary generation
  - **Property 4: Analysis summary generation**
  - **Validates: Requirements 2.1**

- [x] 4.2 Write property test for error response structure
  - **Property 12: Error response structure**
  - **Validates: Requirements 7.5**

- [x] 4.3 Write unit tests for analyze-page route
  - Test valid text analysis
  - Test empty text validation
  - Test AI service error handling
  - _Requirements: 2.1, 7.3, 7.4_

- [x] 5. Register new routes in Express server
  - Import fetch-page and analyze-page routes in `server/src/index.ts`
  - Mount routes at `/api/fetch-page` and `/api/analyze-page`
  - Verify CORS configuration allows frontend requests
  - Test routes with curl or Postman
  - _Requirements: 1.1, 2.1_

- [x] 6. Checkpoint - Ensure backend tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Create frontend API client utilities
  - Create `client/src/api/types.ts` with shared TypeScript interfaces
  - Create `client/src/api/fetchPage.ts` with typed fetch function
  - Create `client/src/api/analyzePage.ts` with typed analyze function
  - Add error handling in utilities (try-catch, return typed errors)
  - Configure axios base URL for API calls
  - _Requirements: 9.3, 10.1, 10.2, 10.3, 10.5_

- [x] 7.1 Write property test for API utility error handling
  - **Property 31: API utility error handling**
  - **Validates: Requirements 10.5**

- [x] 7.2 Write unit tests for API utilities
  - Test fetchPage with mocked axios
  - Test analyzePage with mocked axios
  - Test error handling in both utilities
  - _Requirements: 10.1, 10.2, 10.5_

- [x] 8. Update Browser.tsx with API orchestration
  - Import API utilities (fetchPage, analyzePage)
  - Add state for pageData, analysisData, error, loadingMessage, spookifyView
  - Update handleNavigate to call fetchPage then analyzePage
  - Add loading state management with spooky messages
  - Add error handling with spooky error messages
  - Implement duplicate request prevention (check isLoading before navigating)
  - Add retry mechanism for failed requests
  - _Requirements: 1.5, 3.1, 3.2, 3.3, 3.4, 8.1, 8.2, 8.4_

- [x] 8.1 Write property test for fetch triggers analysis
  - **Property 14: Fetch triggers analysis**
  - **Validates: Requirements 1.5**

- [x] 8.2 Write property test for loading state activation
  - **Property 15: Loading state activation**
  - **Validates: Requirements 3.1**

- [x] 8.3 Write property test for duplicate request prevention
  - **Property 16: Duplicate request prevention**
  - **Validates: Requirements 3.3**

- [x] 8.4 Write property test for loading state deactivation
  - **Property 17: Loading state deactivation**
  - **Validates: Requirements 3.4**

- [x] 8.5 Write property test for network error resilience
  - **Property 29: Network error resilience**
  - **Validates: Requirements 8.1**

- [x] 8.6 Write unit tests for Browser orchestration
  - Test successful fetch and analyze flow
  - Test error handling and retry mechanism
  - Test duplicate request prevention
  - _Requirements: 1.5, 3.3, 8.1, 8.4_

- [x] 9. Update WebView component to display page data
  - Update WebViewProps to accept pageData and error
  - Display page title prominently when pageData exists
  - Display source URL in styled container
  - Render sanitized text snippet from pageData
  - Add note indicating server-side analysis
  - Update loading state to show spooky loading message
  - Display error message when error state exists
  - Maintain spooky theme with neon colors and borders
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 12.1, 12.2, 12.3, 12.4, 12.5_

- [x] 9.1 Write property test for page title display
  - **Property 26: Page title display**
  - **Validates: Requirements 6.1**

- [x] 9.2 Write property test for URL display
  - **Property 27: URL display**
  - **Validates: Requirements 6.2**

- [x] 9.3 Write property test for text snippet display
  - **Property 28: Text snippet display**
  - **Validates: Requirements 6.3**

- [x] 9.4 Write unit tests for WebView rendering
  - Test rendering with page data
  - Test loading state display
  - Test error state display
  - Test empty state display
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [x] 10. Implement complete AISidebar with analysis results
  - Update AISidebarProps to accept analysisData, isLoading, error, spookifyView, onToggleSpookify
  - Create Summary section that displays analysis.summary
  - Create Haunted Score section with colored indicator (green to red based on score)
  - Add ghost icons that scale with haunted score (1-5 icons based on score)
  - Create Spooky Highlights section with formatted list
  - Create Ghosted Ads section (only show if ghostedAds array is non-empty)
  - Add Spookify toggle/tab control
  - Display spookifiedDescription when spookifyView is true
  - Show loading state with spooky message during analysis
  - Display error message when error exists
  - Maintain spooky theme with neon colors, borders, and glow effects
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 5.1, 5.2, 5.3, 5.4, 8.2, 12.1, 12.2, 12.3, 12.4, 12.5_

- [x] 10.1 Write property test for summary display
  - **Property 18: Summary display**
  - **Validates: Requirements 4.1**

- [x] 10.2 Write property test for haunted score color mapping
  - **Property 19: Haunted score color mapping**
  - **Validates: Requirements 4.2**

- [x] 10.3 Write property test for ghost icon scaling
  - **Property 20: Ghost icon scaling**
  - **Validates: Requirements 4.3**

- [x] 10.4 Write property test for highlights list rendering
  - **Property 21: Highlights list rendering**
  - **Validates: Requirements 4.4**

- [x] 10.5 Write property test for ghosted ads section rendering
  - **Property 22: Ghosted ads section rendering**
  - **Validates: Requirements 4.5**

- [x] 10.6 Write property test for spookify toggle presence
  - **Property 23: Spookify toggle presence**
  - **Validates: Requirements 5.1**

- [x] 10.7 Write property test for spookify view display
  - **Property 24: Spookify view display**
  - **Validates: Requirements 5.2**

- [x] 10.8 Write property test for analysis data persistence
  - **Property 25: Analysis data persistence**
  - **Validates: Requirements 5.4**

- [x] 10.9 Write unit tests for AISidebar rendering
  - Test rendering with complete analysis data
  - Test loading state display
  - Test error state display
  - Test empty state display
  - Test spookify toggle functionality
  - Test conditional ghosted ads section
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 5.1, 5.2, 5.4_

- [x] 11. Add spookify toggle state management to Browser.tsx
  - Add spookifyView state (boolean, default false)
  - Create handleToggleSpookify callback
  - Pass spookifyView and onToggleSpookify to AISidebar
  - Ensure toggling does not modify analysisData
  - _Requirements: 5.1, 5.2, 5.4_

- [x] 12. Implement helper utilities for UI logic
  - Create `client/src/utils/scoreColor.ts` for haunted score color mapping
  - Create `client/src/utils/ghostIcons.ts` for ghost icon count calculation
  - Create `client/src/utils/spookyMessages.ts` for loading and error messages
  - Add unit tests for each utility function
  - _Requirements: 4.2, 4.3, 3.2, 8.2_

- [x] 12.1 Write property test for score color utility
  - Test that scores 0-3 map to green, 4-6 to yellow/orange, 7-10 to red
  - _Requirements: 4.2_

- [x] 12.2 Write property test for ghost icon utility
  - Test that icon count scales appropriately with score (1-5 icons)
  - _Requirements: 4.3_

- [x] 13. Add environment variable configuration
  - Ensure `.env.example` includes `OPENAI_API_KEY` with instructions
  - Update README with setup instructions for API key
  - Verify backend logs warning when API key is missing
  - Test graceful fallback when API key is not configured
  - _Requirements: 11.1, 11.2, 11.4_

- [x] 14. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 15. Manual integration testing
  - Test complete flow: enter URL → fetch → analyze → display results
  - Test with various URLs (news sites, blogs, documentation)
  - Test error scenarios (invalid URLs, network failures)
  - Test retry mechanism after errors
  - Test spookify toggle functionality
  - Test loading states and messages
  - Verify all UI elements match spooky theme
  - Test with and without OPENAI_API_KEY configured
  - _Requirements: All requirements_
