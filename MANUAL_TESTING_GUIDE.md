# Manual Integration Testing Guide
## Ghostscape Navigator - AI Backend Integration

This guide covers comprehensive manual testing of the complete application flow.

## Prerequisites

### 1. Environment Setup

**Option A: With OpenAI API Key (Full Testing)**
```bash
cp .env.example .env
# Edit .env and add: OPENAI_API_KEY=sk-your-actual-key
```

**Option B: Without API Key (Fallback Testing)**
```bash
# Leave .env empty or don't create it
```

### 2. Start the Application
```bash
npm install
npm run dev
```

This starts:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

---

## Test Suite

### Test 1: Complete Happy Path Flow
**Objective:** Verify the full URL → fetch → analyze → display pipeline

**Steps:**
1. Open http://localhost:5173
2. Click "Launch Browser" from landing page
3. Enter a valid URL in the address bar (e.g., `https://example.com`)
4. Click "Go" or press Enter

**Expected Results:**
- ✅ Loading state appears with spooky message (e.g., "Summoning ghosts...")
- ✅ WebView displays:
  - Page title prominently
  - Source URL
  - Text snippet from the page
  - Note about server-side analysis
- ✅ AISidebar displays:
  - Summary section with AI-generated text
  - Haunted Score (0-10) with colored indicator
  - Ghost icons (1-5) scaling with score
  - Spooky Highlights (3-7 items)
  - Ghosted Ads section (if ads detected)
  - Spookify toggle/tab
- ✅ All UI elements use spooky theme (neon colors, dark background, chunky borders)
- ✅ Loading indicators disappear after analysis completes

**Test URLs:**
- News site: `https://www.bbc.com/news`
- Blog: `https://blog.github.com`
- Documentation: `https://react.dev`
- Simple page: `https://example.com`

---

### Test 2: Invalid URL Handling
**Objective:** Verify error handling for malformed URLs

**Steps:**
1. Enter invalid URLs one at a time:
   - `not-a-url`
   - `ftp://invalid-protocol.com`
   - `javascript:alert('xss')`
   - `http://`
   - Empty string (just click Go)

**Expected Results:**
- ✅ Error message appears with spooky theme
- ✅ Error messages like "This URL leads to the void... 💀"
- ✅ Application doesn't crash
- ✅ Retry mechanism available (can try another URL)
- ✅ Previous successful data (if any) is cleared

---

### Test 3: Network Failure Scenarios
**Objective:** Test resilience to network errors

**Steps:**
1. Enter a URL that will timeout or fail:
   - `https://httpstat.us/500` (server error)
   - `https://httpstat.us/404` (not found)
   - `https://this-domain-definitely-does-not-exist-12345.com` (DNS failure)

**Expected Results:**
- ✅ Spooky error message appears (e.g., "The spirits are not responding... 👻")
- ✅ Error is displayed in themed UI
- ✅ Application remains functional
- ✅ Can retry with different URL
- ✅ Backend logs error details to console

---

### Test 4: Duplicate Request Prevention
**Objective:** Ensure duplicate requests are blocked during loading

**Steps:**
1. Enter a URL that takes time to load
2. Click "Go"
3. Immediately click "Go" again multiple times while loading

**Expected Results:**
- ✅ Only one request is made (check Network tab in DevTools)
- ✅ Loading state prevents additional clicks
- ✅ No duplicate analysis occurs
- ✅ UI remains stable

---

### Test 5: Spookify Toggle Functionality
**Objective:** Test the spookify view toggle

**Steps:**
1. Successfully load and analyze a page
2. Locate the Spookify toggle/tab in AISidebar
3. Click to activate Spookify view
4. Click again to deactivate

**Expected Results:**
- ✅ Toggle control is visible when analysis data exists
- ✅ When activated: displays spookifiedDescription
- ✅ When deactivated: displays regular summary
- ✅ Toggling doesn't trigger new API calls
- ✅ Analysis data persists during toggle
- ✅ Smooth transition between views
- ✅ Spooky theme maintained in both views

---

### Test 6: Loading States and Messages
**Objective:** Verify loading indicators and spooky messages

**Steps:**
1. Enter various URLs and observe loading states
2. Check for different loading messages

**Expected Results:**
- ✅ Loading indicator appears immediately on navigation
- ✅ Spooky loading messages display (e.g., "Contacting the spirits of the web...")
- ✅ Messages rotate or vary between requests
- ✅ Loading state covers both fetch and analyze phases
- ✅ Loading indicators clear on completion
- ✅ Loading indicators clear on error

---

### Test 7: Retry Mechanism
**Objective:** Test error recovery and retry functionality

**Steps:**
1. Trigger an error (invalid URL or network failure)
2. Locate retry mechanism (button or new URL entry)
3. Enter a valid URL and retry

**Expected Results:**
- ✅ Error state provides clear retry option
- ✅ Entering new URL clears previous error
- ✅ Successful retry displays results normally
- ✅ Error state doesn't persist after successful retry

---

### Test 8: UI Theme Consistency
**Objective:** Verify all elements match spooky theme

**Visual Checklist:**
- ✅ Dark background (#020617, #050816)
- ✅ Neon green accents (#39ff14)
- ✅ Neon orange accents (#ff6600)
- ✅ Neon purple accents (#6b21a8, #9333ea)
- ✅ Chunky borders (2-3px solid)
- ✅ Monospace fonts (Courier New)
- ✅ Glow effects on text and borders
- ✅ Hover effects on interactive elements
- ✅ Ghost/Halloween icons (👻, 🎃, 🕸️)
- ✅ Consistent spacing and layout
- ✅ Retro 90s browser aesthetic

**Components to Check:**
- BrowserChrome (URL bar, buttons)
- WebView (content display)
- AISidebar (all sections)
- Error messages
- Loading indicators

---

### Test 9: Without OPENAI_API_KEY
**Objective:** Test graceful fallback when API key is missing

**Steps:**
1. Stop the application
2. Remove or comment out OPENAI_API_KEY from .env
3. Restart application: `npm run dev`
4. Check backend console for warning message
5. Navigate to a URL in the browser

**Expected Results:**
- ✅ Backend logs warning: "OPENAI_API_KEY not configured..."
- ✅ Application starts successfully
- ✅ Page fetching works normally
- ✅ Analysis returns fallback response with instructions
- ✅ UI displays fallback message gracefully
- ✅ No crashes or unhandled errors
- ✅ User is informed about missing API key

---

### Test 10: With OPENAI_API_KEY
**Objective:** Verify full AI functionality with API key

**Steps:**
1. Ensure OPENAI_API_KEY is set in .env
2. Restart application if needed
3. Navigate to various URLs

**Expected Results:**
- ✅ No API key warnings in console
- ✅ Real AI-generated summaries (not fallback)
- ✅ Haunted scores vary based on content
- ✅ Spooky highlights extracted from actual content
- ✅ Ghosted ads detected when present
- ✅ Spookified descriptions are creative rewrites
- ✅ Analysis quality is good

---

### Test 11: Various Content Types
**Objective:** Test with different types of web pages

**Test URLs by Category:**

**News Sites:**
- https://www.bbc.com/news
- https://www.nytimes.com
- https://techcrunch.com

**Blogs:**
- https://blog.github.com
- https://overreacted.io

**Documentation:**
- https://react.dev
- https://developer.mozilla.org

**E-commerce (for ad detection):**
- https://www.amazon.com
- https://www.ebay.com

**Simple Pages:**
- https://example.com
- https://info.cern.ch

**Expected Results:**
- ✅ All page types load successfully
- ✅ Text extraction works for different HTML structures
- ✅ Haunted scores vary appropriately
- ✅ Ads detected on commercial sites
- ✅ Highlights relevant to content
- ✅ No crashes on complex pages

---

### Test 12: Edge Cases
**Objective:** Test boundary conditions

**Steps:**
1. Very long URLs
2. URLs with special characters
3. Pages with minimal content
4. Pages with lots of content
5. Pages with non-English content
6. Pages with heavy JavaScript (may have limited content)

**Expected Results:**
- ✅ Long URLs handled gracefully
- ✅ Special characters don't break parsing
- ✅ Minimal content returns appropriate analysis
- ✅ Large content is truncated appropriately
- ✅ Non-English content analyzed (if OpenAI supports)
- ✅ JS-heavy pages show available content

---

## Testing Checklist Summary

### Core Functionality
- [ ] Complete flow: URL → fetch → analyze → display
- [ ] Page data displays correctly in WebView
- [ ] Analysis data displays correctly in AISidebar
- [ ] Loading states work properly
- [ ] Error handling works for all error types

### Error Scenarios
- [ ] Invalid URLs show error messages
- [ ] Network failures handled gracefully
- [ ] Retry mechanism works
- [ ] Application never crashes

### Features
- [ ] Spookify toggle works correctly
- [ ] Haunted score displays with correct colors
- [ ] Ghost icons scale with score
- [ ] Spooky highlights render as list
- [ ] Ghosted ads section appears when ads detected
- [ ] Duplicate requests prevented

### Configuration
- [ ] Works without OPENAI_API_KEY (fallback)
- [ ] Works with OPENAI_API_KEY (full AI)
- [ ] Warning logged when key missing
- [ ] No errors when key present

### UI/UX
- [ ] All elements match spooky theme
- [ ] Neon colors used consistently
- [ ] Chunky borders on all components
- [ ] Monospace fonts applied
- [ ] Glow effects visible
- [ ] Hover animations work
- [ ] 90s retro aesthetic maintained

### Requirements Coverage
- [ ] Requirement 1: Page fetching ✓
- [ ] Requirement 2: AI analysis ✓
- [ ] Requirement 3: Loading states ✓
- [ ] Requirement 4: Analysis display ✓
- [ ] Requirement 5: Spookify toggle ✓
- [ ] Requirement 6: Page info display ✓
- [ ] Requirement 7: Error handling ✓
- [ ] Requirement 8: Spooky errors ✓
- [ ] Requirement 9: TypeScript types ✓
- [ ] Requirement 10: API utilities ✓
- [ ] Requirement 11: Environment config ✓
- [ ] Requirement 12: Theme consistency ✓

---

## Reporting Issues

If you find any issues during testing:

1. **Note the issue:** Describe what went wrong
2. **Steps to reproduce:** List exact steps
3. **Expected vs Actual:** What should happen vs what happened
4. **Environment:** With/without API key, browser, etc.
5. **Console errors:** Check browser and server console
6. **Screenshots:** If UI-related

---

## Success Criteria

Testing is complete when:
- ✅ All 12 test scenarios pass
- ✅ All checklist items verified
- ✅ No critical bugs found
- ✅ Application is stable and functional
- ✅ All requirements validated
