# AI & Backend Design

## Architecture

### Service Layer
- `scraper.ts` - Web scraping with Cheerio
- `ai.ts` - OpenAI API integration

### Route Layer
- `fetch.ts` - Page fetching endpoint
- `analyze.ts` - Content analysis endpoint
- `spookify.ts` - Spookification endpoint

## Correctness Properties

### P1: Page Scraping
**Covers**: AC1
- GIVEN valid URL
- WHEN fetchPageContent is called
- THEN HTML is fetched via axios
- AND Cheerio parses the HTML
- AND scripts/styles/nav/footer are removed
- AND title and body text are extracted
- AND result contains {title, content, url}

### P2: AI Analysis
**Covers**: AC2
- GIVEN page content
- WHEN analyzeContent is called
- THEN OpenAI API receives structured prompt
- AND response is parsed as JSON
- AND result contains summary, hauntedScore, spookyHighlights, ghostedAds
- AND hauntedScore is between 0-10

### P3: Spookification
**Covers**: AC3
- GIVEN page content
- WHEN spookifyContent is called
- THEN OpenAI API receives spookify prompt
- AND response is horror-styled rewrite
- AND result is limited to ~200 words

### P4: Error Handling
**Covers**: AC4
- GIVEN invalid URL or network error
- THEN 500 status with error message is returned
- GIVEN missing request parameters
- THEN 400 status with error message is returned
- GIVEN OpenAI API error
- THEN error is caught and returned to client

## Implementation Details
- Use OpenAI GPT-3.5-turbo model
- Set temperature 0.7 for analysis, 0.9 for spookify
- Limit content to 3000 chars for analysis, 1000 for spookify
- Use axios with 10s timeout for scraping
- User-Agent: "Ghostscape Navigator/1.0"
