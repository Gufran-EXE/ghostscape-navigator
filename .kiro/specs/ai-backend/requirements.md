# AI & Backend Requirements

## Acceptance Criteria

### AC1: Page Fetching
- Endpoint: GET /api/fetch?url=...
- Fetch HTML from provided URL
- Extract title and main text content
- Remove scripts, styles, nav, footer elements
- Return JSON with title, content, url
- Handle errors gracefully (timeout, invalid URL)

### AC2: Content Analysis
- Endpoint: POST /api/analyze
- Accept content and URL in request body
- Call OpenAI API with analysis prompt
- Return JSON with:
  - summary (2-3 sentences)
  - hauntedScore (0-10)
  - spookyHighlights (array of strings)
  - ghostedAds (array of ad descriptions)

### AC3: Spookify Feature
- Endpoint: POST /api/spookify
- Accept content in request body
- Call OpenAI API to rewrite in horror style
- Return spookified text (max 200 words)
- Maintain core information while adding spooky flair

### AC4: Error Handling
- Return appropriate HTTP status codes
- Provide error messages in JSON format
- Handle missing API keys gracefully
- Timeout long-running requests

### AC5: CORS & Proxy
- Enable CORS for frontend requests
- Vite proxy /api/* to backend server
- Backend runs on port 3001
- Frontend runs on port 5173
