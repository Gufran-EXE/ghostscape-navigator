# Design Document

## Overview

The AI Backend Integration feature transforms Ghostscape Navigator into a fully functional AI-powered browser by connecting the existing UI components to backend services that fetch and analyze web pages. The system consists of two main API endpoints (`/api/fetch-page` and `/api/analyze-page`) on the backend, and corresponding frontend integration that orchestrates API calls, manages loading states, and displays results in the existing AISidebar and WebView components.

The architecture follows a clean separation between data fetching (scraping), AI processing, and presentation layers. The backend uses Express routes to handle HTTP requests, service modules for business logic (scraping and AI analysis), and returns strongly-typed JSON responses. The frontend uses dedicated API client utilities to communicate with the backend, React hooks for state management, and updates the UI components with analysis results while maintaining the spooky 90s aesthetic.

## Architecture

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│  ┌────────────────┐  ┌──────────────┐  ┌─────────────────┐ │
│  │ Browser.tsx    │  │ WebView.tsx  │  │ AISidebar.tsx   │ │
│  │ (Orchestrator) │──│ (Content)    │  │ (AI Results)    │ │
│  └────────┬───────┘  └──────────────┘  └─────────────────┘ │
│           │                                                  │
│  ┌────────▼────────────────────────────────────────────┐   │
│  │         API Client Utilities                        │   │
│  │  • client/src/api/fetchPage.ts                      │   │
│  │  • client/src/api/analyzePage.ts                    │   │
│  │  • client/src/types/api.ts (shared types)           │   │
│  └────────┬────────────────────────────────────────────┘   │
└───────────┼──────────────────────────────────────────────────┘
            │ HTTP (JSON)
┌───────────▼──────────────────────────────────────────────────┐
│                    Backend (Express + Node)                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                  API Routes                          │   │
│  │  • POST /api/fetch-page                              │   │
│  │  • POST /api/analyze-page                            │   │
│  └────┬─────────────────────────────┬───────────────────┘   │
│       │                             │                        │
│  ┌────▼──────────────┐    ┌─────────▼──────────────┐        │
│  │ Scraper Service   │    │   AI Service           │        │
│  │ (cheerio + axios) │    │   (OpenAI GPT-3.5)     │        │
│  └───────────────────┘    └────────────────────────┘        │
└──────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Input**: User enters URL in BrowserChrome and clicks "Go"
2. **Fetch Request**: Browser.tsx calls `fetchPage(url)` → POST /api/fetch-page
3. **Scraping**: Backend fetches HTML, strips scripts/styles, extracts text and title
4. **Fetch Response**: Returns `{ text, title, url }` to frontend
5. **Analysis Request**: Browser.tsx calls `analyzePage(text, url)` → POST /api/analyze-page
6. **AI Processing**: Backend sends text to OpenAI with structured prompt
7. **Analysis Response**: Returns `{ summary, hauntedScore, spookyHighlights, ghostedAds, spookifiedDescription }`
8. **UI Update**: Browser.tsx updates WebView with page info and AISidebar with analysis results

### Technology Stack

**Backend:**
- Express.js for HTTP server and routing
- Cheerio for HTML parsing and text extraction
- Axios for HTTP requests to fetch web pages
- OpenAI SDK (GPT-3.5-turbo) for AI analysis
- TypeScript for type safety

**Frontend:**
- React 18 with TypeScript
- Axios for HTTP client
- React hooks (useState, useEffect, useCallback) for state management
- Existing UI components (BrowserChrome, WebView, AISidebar)

**Testing:**
- Vitest for unit testing
- fast-check for property-based testing
- @testing-library/react for component testing

## Components and Interfaces

### Backend API Endpoints

#### POST /api/fetch-page

**Request Body:**
```typescript
interface FetchPageRequest {
  url: string;
}
```

**Response:**
```typescript
interface FetchPageResponse {
  text: string;      // Extracted readable text (max 5000 chars)
  title: string;     // Page title or first h1
  url: string;       // Original URL (echoed back)
}
```

**Error Response:**
```typescript
interface ErrorResponse {
  error: string;     // Human-readable error message
  details?: string;  // Additional context for debugging
}
```

#### POST /api/analyze-page

**Request Body:**
```typescript
interface AnalyzePageRequest {
  text: string;
  url?: string;      // Optional, for context
}
```

**Response:**
```typescript
interface AnalyzePageResponse {
  summary: string;                    // 2-3 sentence summary
  hauntedScore: number;               // Integer 0-10
  spookyHighlights: string[];         // 3-7 eerie phrases
  ghostedAds: string[];               // Detected ad descriptions
  spookifiedDescription: string;      // 1-2 paragraph horror rewrite
}
```

### Frontend API Client

**Location:** `client/src/api/`

```typescript
// client/src/api/fetchPage.ts
export async function fetchPage(url: string): Promise<FetchPageResponse> {
  const response = await axios.post('/api/fetch-page', { url });
  return response.data;
}

// client/src/api/analyzePage.ts
export async function analyzePage(
  text: string, 
  url?: string
): Promise<AnalyzePageResponse> {
  const response = await axios.post('/api/analyze-page', { text, url });
  return response.data;
}
```

### Frontend State Management

**Browser.tsx State:**
```typescript
interface BrowserState {
  currentUrl: string;
  isLoading: boolean;
  isSidebarOpen: boolean;
  pageData: FetchPageResponse | null;
  analysisData: AnalyzePageResponse | null;
  error: string | null;
  loadingMessage: string;
  spookifyView: boolean;  // Toggle for spookified content
}
```

### Updated Component Props

**WebView.tsx:**
```typescript
interface WebViewProps {
  url: string;
  isLoading: boolean;
  pageData: FetchPageResponse | null;
  error: string | null;
}
```

**AISidebar.tsx:**
```typescript
interface AISidebarProps {
  isOpen: boolean;
  isLoading: boolean;
  analysisData: AnalyzePageResponse | null;
  spookifyView: boolean;
  onToggleSpookify: () => void;
  error: string | null;
}
```

## Data Models

### Page Content Model

```typescript
interface PageContent {
  url: string;
  title: string;
  text: string;          // Sanitized, readable text
  fetchedAt: Date;       // Timestamp of fetch
}
```

### AI Analysis Model

```typescript
interface AIAnalysis {
  summary: string;
  hauntedScore: number;  // 0-10 integer
  spookyHighlights: string[];
  ghostedAds: string[];
  spookifiedDescription: string;
  analyzedAt: Date;
}
```

### Loading State Model

```typescript
type LoadingPhase = 'idle' | 'fetching' | 'analyzing' | 'complete' | 'error';

interface LoadingState {
  phase: LoadingPhase;
  message: string;  // Spooky loading message
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Backend Properties

**Property 1: Valid URL fetching**
*For any* valid HTTP/HTTPS URL, when the fetch-page endpoint is called, the Backend Server should return a successful response with HTML content.
**Validates: Requirements 1.1**

**Property 2: HTML sanitization and extraction**
*For any* HTML document, when processed by the scraper, the output should contain no script or style tags, and should include extracted readable text and a page title.
**Validates: Requirements 1.2, 1.3**

**Property 3: Fetch response structure**
*For any* successful page fetch, the response should contain exactly three fields: text (string), title (string), and url (string).
**Validates: Requirements 1.4**

**Property 4: Analysis summary generation**
*For any* non-empty text input to the analyze-page endpoint, the response should include a non-empty summary that is shorter than the input text.
**Validates: Requirements 2.1**

**Property 5: Haunted score bounds**
*For any* analysis result, the hauntedScore field should be an integer between 0 and 10 inclusive.
**Validates: Requirements 2.2**

**Property 6: Spooky highlights count**
*For any* analysis result, the spookyHighlights array should contain between 3 and 7 elements inclusive.
**Validates: Requirements 2.3**

**Property 7: Spookified description generation**
*For any* non-empty text input, the spookifiedDescription field should be non-empty and have a length appropriate for 1-2 paragraphs (between 100 and 1000 characters).
**Validates: Requirements 2.5**

**Property 8: Network error logging**
*For any* network error during page fetching, the Backend Server should log error details to the console before returning an error response.
**Validates: Requirements 7.1**

**Property 9: HTML parsing error handling**
*For any* invalid HTML or parsing failure, the Backend Server should return an error response with a descriptive error message field.
**Validates: Requirements 7.2**

**Property 10: LLM provider error handling**
*For any* OpenAI API failure, the Backend Server should log the failure and return an error response with appropriate context.
**Validates: Requirements 7.3**

**Property 11: Input validation**
*For any* invalid input (empty URL, missing required fields), the Backend Server should return an error response with a clear validation message.
**Validates: Requirements 7.4**

**Property 12: Error response structure**
*For any* error condition, the Backend Server should return a response containing an error field with a descriptive message.
**Validates: Requirements 7.5**

**Property 13: Environment API key usage**
*For any* LLM Provider request, the Backend Server should use the API key loaded from environment variables at startup.
**Validates: Requirements 11.3**

### Frontend Properties

**Property 14: Fetch triggers analysis**
*For any* successful fetch-page response, the Frontend Client should immediately call the analyze-page endpoint with the returned text content.
**Validates: Requirements 1.5**

**Property 15: Loading state activation**
*For any* page fetch request, the Frontend Client should set isLoading to true and display a loading message before the request completes.
**Validates: Requirements 3.1**

**Property 16: Duplicate request prevention**
*For any* URL, while a fetch request is in progress (isLoading is true), subsequent navigation requests for the same URL should be ignored.
**Validates: Requirements 3.3**

**Property 17: Loading state deactivation**
*For any* completed analysis (success or error), the Frontend Client should set isLoading to false and remove loading indicators.
**Validates: Requirements 3.4**

**Property 18: Summary display**
*For any* analysis result containing a summary, the AISidebar should render the summary text in a dedicated section.
**Validates: Requirements 4.1**

**Property 19: Haunted score color mapping**
*For any* haunted score value, the color indicator should range from green (low scores 0-3) to yellow (mid scores 4-6) to red (high scores 7-10).
**Validates: Requirements 4.2**

**Property 20: Ghost icon scaling**
*For any* haunted score value, the number of ghost icons displayed should correlate with the score (e.g., score / 2 rounded up, resulting in 1-5 icons).
**Validates: Requirements 4.3**

**Property 21: Highlights list rendering**
*For any* spookyHighlights array, all elements should appear as individual list items in the rendered AISidebar.
**Validates: Requirements 4.4**

**Property 22: Ghosted ads section rendering**
*For any* non-empty ghostedAds array, the AISidebar should render a dedicated "Ghosted Ads" section containing all ad descriptions.
**Validates: Requirements 4.5**

**Property 23: Spookify toggle presence**
*For any* non-null analysis data, the AISidebar should render a Spookify tab or toggle control.
**Validates: Requirements 5.1**

**Property 24: Spookify view display**
*For any* analysis data, when spookifyView is true, the AISidebar should display the spookifiedDescription instead of the regular summary.
**Validates: Requirements 5.2**

**Property 25: Analysis data persistence**
*For any* analysis data, toggling the spookifyView state should not modify or clear the analysisData object.
**Validates: Requirements 5.4**

**Property 26: Page title display**
*For any* page data containing a title, the WebView should render the title in the page information section.
**Validates: Requirements 6.1**

**Property 27: URL display**
*For any* page data, the WebView should display the source URL in the page information section.
**Validates: Requirements 6.2**

**Property 28: Text snippet display**
*For any* page data containing text, the WebView should render a snippet of the extracted text content.
**Validates: Requirements 6.3**

**Property 29: Network error resilience**
*For any* network request failure, the Frontend Client should catch the error, set an error state, and continue functioning without crashing.
**Validates: Requirements 8.1**

**Property 30: Error retry mechanism**
*For any* error state, the Frontend Client should provide a mechanism (button or action) to retry the failed request.
**Validates: Requirements 8.4**

**Property 31: API utility error handling**
*For any* HTTP error in API utility functions, the function should catch the error and return a typed error response rather than throwing.
**Validates: Requirements 10.5**

## Error Handling

### Backend Error Handling

**Network Errors:**
- Wrap axios requests in try-catch blocks
- Log full error details including URL, status code, and error message
- Return 502 Bad Gateway with descriptive message: "Failed to fetch page: [URL]"
- Include error context in response for debugging

**HTML Parsing Errors:**
- Catch cheerio parsing exceptions
- Log parsing errors with URL context
- Return 422 Unprocessable Entity with message: "Unable to parse HTML content"
- Provide fallback empty text if extraction fails

**LLM Provider Errors:**
- Catch OpenAI API errors (rate limits, timeouts, invalid responses)
- Log error type and details
- Return 503 Service Unavailable with message: "AI analysis temporarily unavailable"
- Check for missing API key at startup and log warning
- Return graceful fallback response when API key is missing

**Input Validation Errors:**
- Validate URL format before fetching
- Check for required fields in request bodies
- Return 400 Bad Request with specific validation messages
- Sanitize URLs to prevent SSRF attacks

**Error Response Format:**
```typescript
{
  error: string;        // User-friendly message
  details?: string;     // Technical details for debugging
  code?: string;        // Error code for client handling
}
```

### Frontend Error Handling

**Network Errors:**
- Wrap all API calls in try-catch blocks
- Set error state with spooky themed messages
- Display error in UI with retry button
- Log errors to console for debugging

**Spooky Error Messages:**
- "The spirits are not responding... 👻" (network timeout)
- "This page is too haunted to analyze! 🎃" (fetch failure)
- "The ghosts have gone silent... 🕸️" (AI analysis failure)
- "This URL leads to the void... 💀" (invalid URL)

**Error State Management:**
```typescript
interface ErrorState {
  message: string;      // Spooky user-facing message
  technical?: string;   // Technical details for console
  retryable: boolean;   // Whether retry is possible
}
```

**Error Recovery:**
- Provide "Try Again" button for retryable errors
- Clear error state when new navigation starts
- Preserve last successful data when errors occur
- Never crash the application on API failures

## Testing Strategy

### Unit Testing

**Backend Unit Tests:**
- Test scraper service with various HTML structures
- Test AI service prompt construction and response parsing
- Test route handlers with valid and invalid inputs
- Test error handling for each failure mode
- Mock external dependencies (axios, OpenAI SDK)

**Frontend Unit Tests:**
- Test API utility functions with mocked axios
- Test component rendering with various prop combinations
- Test state management in Browser.tsx
- Test error state handling and recovery
- Use @testing-library/react for component tests

**Example Unit Tests:**
```typescript
// Backend: Test HTML sanitization
describe('scraper service', () => {
  it('should remove script tags from HTML', () => {
    const html = '<html><script>alert("xss")</script><body>Content</body></html>';
    const result = sanitizeHTML(html);
    expect(result).not.toContain('<script>');
  });
});

// Frontend: Test error display
describe('Browser component', () => {
  it('should display spooky error message on fetch failure', async () => {
    const { getByText } = render(<Browser />);
    // Trigger error...
    expect(getByText(/spirits are not responding/i)).toBeInTheDocument();
  });
});
```

### Property-Based Testing

**Testing Framework:** fast-check (already available in package.json)

**Property Test Configuration:**
- Minimum 100 iterations per property test
- Use appropriate generators for each data type
- Tag each test with the property number from this design document

**Backend Property Tests:**

```typescript
// Property 3: Fetch response structure
describe('Property 3: Fetch response structure', () => {
  it('should always return text, title, and url fields', async () => {
    await fc.assert(
      fc.asyncProperty(fc.webUrl(), async (url) => {
        const response = await fetchPage(url);
        expect(response).toHaveProperty('text');
        expect(response).toHaveProperty('title');
        expect(response).toHaveProperty('url');
        expect(typeof response.text).toBe('string');
        expect(typeof response.title).toBe('string');
        expect(typeof response.url).toBe('string');
      }),
      { numRuns: 100 }
    );
  });
});

// Property 5: Haunted score bounds
describe('Property 5: Haunted score bounds', () => {
  it('should always return score between 0 and 10', async () => {
    await fc.assert(
      fc.asyncProperty(fc.string({ minLength: 10 }), async (text) => {
        const analysis = await analyzePage(text);
        expect(analysis.hauntedScore).toBeGreaterThanOrEqual(0);
        expect(analysis.hauntedScore).toBeLessThanOrEqual(10);
        expect(Number.isInteger(analysis.hauntedScore)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });
});

// Property 6: Spooky highlights count
describe('Property 6: Spooky highlights count', () => {
  it('should return 3-7 highlights', async () => {
    await fc.assert(
      fc.asyncProperty(fc.string({ minLength: 50 }), async (text) => {
        const analysis = await analyzePage(text);
        expect(analysis.spookyHighlights.length).toBeGreaterThanOrEqual(3);
        expect(analysis.spookyHighlights.length).toBeLessThanOrEqual(7);
      }),
      { numRuns: 100 }
    );
  });
});
```

**Frontend Property Tests:**

```typescript
// Property 16: Duplicate request prevention
describe('Property 16: Duplicate request prevention', () => {
  it('should ignore duplicate requests while loading', async () => {
    await fc.assert(
      fc.asyncProperty(fc.webUrl(), async (url) => {
        const { result } = renderHook(() => useBrowserState());
        
        // Start first request
        act(() => result.current.navigate(url));
        expect(result.current.isLoading).toBe(true);
        
        // Try duplicate request
        const requestCount = mockFetchPage.mock.calls.length;
        act(() => result.current.navigate(url));
        
        // Should not make second request
        expect(mockFetchPage.mock.calls.length).toBe(requestCount);
      }),
      { numRuns: 100 }
    );
  });
});

// Property 19: Haunted score color mapping
describe('Property 19: Haunted score color mapping', () => {
  it('should map scores to correct color ranges', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 10 }), (score) => {
        const color = getScoreColor(score);
        if (score <= 3) expect(color).toMatch(/green/i);
        else if (score <= 6) expect(color).toMatch(/yellow|orange/i);
        else expect(color).toMatch(/red/i);
      }),
      { numRuns: 100 }
    );
  });
});

// Property 25: Analysis data persistence
describe('Property 25: Analysis data persistence', () => {
  it('should not modify analysis data when toggling spookify view', () => {
    fc.assert(
      fc.property(fc.object(), (analysisData) => {
        const { result } = renderHook(() => useState(analysisData));
        const [data, setData] = result.current;
        
        const originalData = JSON.stringify(data);
        
        // Toggle spookify view (should not affect data)
        act(() => {
          // Simulate toggle without modifying data
        });
        
        expect(JSON.stringify(data)).toBe(originalData);
      }),
      { numRuns: 100 }
    );
  });
});
```

**Property Test Generators:**

```typescript
// Custom generators for domain-specific data
const htmlGenerator = fc.string().map(content => 
  `<html><head><title>Test</title></head><body>${content}</body></html>`
);

const analysisDataGenerator = fc.record({
  summary: fc.string({ minLength: 20, maxLength: 200 }),
  hauntedScore: fc.integer({ min: 0, max: 10 }),
  spookyHighlights: fc.array(fc.string(), { minLength: 3, maxLength: 7 }),
  ghostedAds: fc.array(fc.string(), { maxLength: 5 }),
  spookifiedDescription: fc.string({ minLength: 100, maxLength: 1000 })
});
```

### Integration Testing

**End-to-End Flow Tests:**
- Test complete flow: URL input → fetch → analyze → display
- Test error recovery flows
- Test loading state transitions
- Mock external services (OpenAI, external websites)

**Test Scenarios:**
1. Happy path: Valid URL → successful fetch → successful analysis → display results
2. Network error: Invalid URL → error handling → retry mechanism
3. AI error: Fetch succeeds → AI fails → graceful fallback
4. Missing API key: Analysis request → fallback response
5. Duplicate requests: Multiple navigations → request deduplication

### Test Coverage Goals

- Backend routes: 100% coverage
- Backend services: 90%+ coverage
- Frontend API utilities: 100% coverage
- Frontend components: 80%+ coverage
- Property tests: All 31 properties implemented
- Unit tests: Critical paths and edge cases

## Implementation Notes

### Backend Implementation

**Route Structure:**
```
server/src/routes/
├── fetch-page.ts      # POST /api/fetch-page
└── analyze-page.ts    # POST /api/analyze-page
```

**Service Layer:**
- Existing `scraper.ts` needs updates for better error handling
- Existing `ai.ts` needs updates to return all required fields
- Add input validation utilities
- Add error logging utilities

**Environment Configuration:**
- Read `OPENAI_API_KEY` from `.env`
- Log warning if missing at startup
- Provide graceful fallback responses

### Frontend Implementation

**API Client Structure:**
```
client/src/api/
├── fetchPage.ts       # Fetch page utility
├── analyzePage.ts     # Analyze page utility
└── types.ts           # Shared TypeScript types
```

**Component Updates:**
- `Browser.tsx`: Add orchestration logic for API calls
- `WebView.tsx`: Update to display page data
- `AISidebar.tsx`: Complete implementation with all analysis sections
- Add loading states with spooky messages
- Add error states with retry buttons

**State Management:**
- Use `useState` for local component state
- Use `useCallback` for memoized handlers
- Consider custom hook for browser state logic

### Shared Types

Create shared types that can be imported by both frontend and backend:

```typescript
// Shared types (can be in both codebases or a shared package)
export interface FetchPageRequest {
  url: string;
}

export interface FetchPageResponse {
  text: string;
  title: string;
  url: string;
}

export interface AnalyzePageRequest {
  text: string;
  url?: string;
}

export interface AnalyzePageResponse {
  summary: string;
  hauntedScore: number;
  spookyHighlights: string[];
  ghostedAds: string[];
  spookifiedDescription: string;
}

export interface ErrorResponse {
  error: string;
  details?: string;
  code?: string;
}
```

### Security Considerations

**SSRF Prevention:**
- Validate URL format before fetching
- Whitelist allowed protocols (http, https only)
- Consider blocking private IP ranges
- Set reasonable timeout limits (10 seconds)

**XSS Prevention:**
- Strip all scripts and styles from fetched HTML
- Sanitize text content before display
- Use React's built-in XSS protection (don't use dangerouslySetInnerHTML)

**Rate Limiting:**
- Consider adding rate limiting to API endpoints
- Implement request deduplication on frontend
- Handle OpenAI rate limits gracefully

**API Key Security:**
- Never expose API key to frontend
- Use environment variables only
- Add to .gitignore
- Provide .env.example for setup

## Performance Considerations

**Backend Optimization:**
- Set reasonable timeout for page fetching (10s)
- Limit extracted text size (5000 chars)
- Cache analysis results (optional enhancement)
- Use streaming for large responses (optional)

**Frontend Optimization:**
- Debounce URL input (optional)
- Cancel in-flight requests on navigation
- Memoize expensive computations
- Lazy load components if needed

**AI Optimization:**
- Limit input text to OpenAI (3000 chars for analysis)
- Use GPT-3.5-turbo for cost efficiency
- Set appropriate temperature values
- Consider caching common analyses

## Future Enhancements

**Potential Improvements:**
- Add caching layer for analyzed pages
- Support for multiple AI providers
- Browser history and bookmarks persistence
- Export analysis results
- Batch analysis for multiple URLs
- Real-time streaming of analysis results
- Visual ad highlighting in content
- Spookiness trend tracking over time
