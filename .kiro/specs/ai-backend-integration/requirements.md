# Requirements Document

## Introduction

This specification defines the AI-powered backend analysis system and frontend integration for Ghostscape Navigator. The system enables users to fetch web pages, analyze their content using AI to generate spooky summaries and metrics, and display results in a haunted 90s browser interface. The backend provides RESTful API endpoints for page fetching and AI analysis, while the frontend integrates these capabilities into the existing browser UI with appropriate loading states and error handling.

## Glossary

- **Ghostscape Navigator**: The main application - a 90s-style browser with AI capabilities and Halloween aesthetic
- **Backend Server**: Node.js Express server that handles API requests for page fetching and AI analysis
- **Frontend Client**: React-based browser interface that displays web content and AI analysis results
- **AI Sidebar**: The right-side panel in the browser view that displays AI-generated analysis
- **WebView**: The central content area that displays fetched page information
- **Haunted Score**: An integer rating from 0-10 indicating how spooky or dark a webpage's content is
- **Spooky Highlights**: AI-extracted phrases from page content that sound intense or eerie
- **Ghosted Ads**: AI-identified advertisement or promotional content from the page
- **Spookified Description**: Horror-style rewrite of the page's main content
- **LLM Provider**: Large Language Model service (e.g., OpenAI) used for AI analysis
- **Page Fetching**: Server-side retrieval and sanitization of HTML content from a URL

## Requirements

### Requirement 1

**User Story:** As a user, I want to fetch and analyze any webpage by entering its URL, so that I can see AI-generated spooky insights about the content.

#### Acceptance Criteria

1. WHEN a user enters a valid URL in the browser chrome and clicks "Go", THE Backend Server SHALL fetch the HTML content from that URL
2. WHEN the Backend Server fetches HTML content, THE Backend Server SHALL strip scripts and styles from the HTML
3. WHEN the Backend Server processes HTML, THE Backend Server SHALL extract the main readable text and page title
4. WHEN page fetching completes successfully, THE Backend Server SHALL return a JSON response containing text, title, and url fields
5. WHEN the Frontend Client receives fetched page data, THE Frontend Client SHALL send the text content to the analysis endpoint

### Requirement 2

**User Story:** As a user, I want to see AI-generated analysis of webpage content, so that I can understand the page's spookiness and key themes in a fun Halloween style.

#### Acceptance Criteria

1. WHEN the Backend Server receives text content for analysis, THE Backend Server SHALL generate a concise summary using the LLM Provider
2. WHEN the Backend Server analyzes content, THE Backend Server SHALL calculate a haunted score between 0 and 10 inclusive
3. WHEN the Backend Server processes content, THE Backend Server SHALL extract 3 to 7 spooky highlights from the text
4. WHEN the Backend Server identifies content patterns, THE Backend Server SHALL detect and describe likely advertisement or promotional content
5. WHEN the Backend Server completes analysis, THE Backend Server SHALL generate a horror-style rewrite of the page's core idea in 1 to 2 paragraphs

### Requirement 3

**User Story:** As a user, I want to see loading states with spooky messages while pages are being fetched and analyzed, so that I know the system is working and stay entertained.

#### Acceptance Criteria

1. WHEN the Frontend Client initiates a page fetch request, THE Frontend Client SHALL display a loading indicator with spooky microcopy
2. WHEN the Frontend Client waits for analysis results, THE Frontend Client SHALL show themed loading messages such as "Summoning ghosts" or "Contacting the spirits of the web"
3. WHEN loading states are active, THE Frontend Client SHALL prevent duplicate requests for the same URL
4. WHEN analysis completes, THE Frontend Client SHALL remove loading indicators and display results

### Requirement 4

**User Story:** As a user, I want to see all AI analysis results displayed in the sidebar, so that I can review the summary, haunted score, highlights, and ghosted ads.

#### Acceptance Criteria

1. WHEN analysis results are received, THE Frontend Client SHALL display the summary in a dedicated section of the AI Sidebar
2. WHEN displaying the haunted score, THE Frontend Client SHALL show a colored indicator ranging from green to red based on the score value
3. WHEN rendering the haunted score, THE Frontend Client SHALL include ghost icons that scale with the score intensity
4. WHEN showing spooky highlights, THE Frontend Client SHALL render them as a formatted list in the AI Sidebar
5. WHEN ghosted ads are identified, THE Frontend Client SHALL display them in a separate section of the AI Sidebar

### Requirement 5

**User Story:** As a user, I want to toggle a "Spookify" view that shows the horror-style rewrite of the page content, so that I can see a fun Halloween interpretation of the webpage.

#### Acceptance Criteria

1. WHEN the AI Sidebar contains analysis results, THE Frontend Client SHALL provide a Spookify tab or toggle control
2. WHEN a user activates the Spookify view, THE Frontend Client SHALL display the spookified description
3. WHEN displaying spookified content, THE Frontend Client SHALL maintain the spooky theme and 90s aesthetic
4. WHEN a user switches between views, THE Frontend Client SHALL preserve the current analysis data

### Requirement 6

**User Story:** As a user, I want to see the fetched page information in the main content area, so that I understand what page is being analyzed.

#### Acceptance Criteria

1. WHEN page data is received, THE WebView SHALL display the page title prominently
2. WHEN rendering page information, THE WebView SHALL show the source URL
3. WHEN displaying content, THE WebView SHALL render a sanitized snippet of the extracted text
4. WHEN showing page content, THE WebView SHALL include a note indicating that analysis is performed server-side

### Requirement 7

**User Story:** As a developer, I want the backend to handle errors gracefully with clear logging, so that issues can be diagnosed and judges can understand what went wrong.

#### Acceptance Criteria

1. WHEN the Backend Server encounters a network error during page fetching, THE Backend Server SHALL log the error details to the console
2. WHEN the Backend Server fails to parse HTML content, THE Backend Server SHALL return an error response with a descriptive message
3. WHEN the LLM Provider request fails, THE Backend Server SHALL log the failure and return an appropriate error response
4. WHEN the Backend Server processes invalid input, THE Backend Server SHALL validate the input and return a clear error message
5. WHEN any server error occurs, THE Backend Server SHALL include error context in the response for debugging

### Requirement 8

**User Story:** As a user, I want to see spooky error messages when something goes wrong, so that errors are communicated in a way that matches the application's theme.

#### Acceptance Criteria

1. WHEN a network request fails on the Frontend Client, THE Frontend Client SHALL display a themed error message instead of crashing
2. WHEN the Backend Server returns an error response, THE Frontend Client SHALL show spooky microcopy such as "The spirits are not responding" or "This page is too haunted to analyze"
3. WHEN displaying errors, THE Frontend Client SHALL maintain the dark theme and neon color palette
4. WHEN an error is shown, THE Frontend Client SHALL provide a way for the user to retry the request

### Requirement 9

**User Story:** As a developer, I want TypeScript types for all API requests and responses, so that the codebase is type-safe and maintainable.

#### Acceptance Criteria

1. WHEN defining API endpoints, THE Backend Server SHALL use TypeScript interfaces for request bodies
2. WHEN returning API responses, THE Backend Server SHALL use TypeScript interfaces for response data
3. WHEN the Frontend Client makes API calls, THE Frontend Client SHALL use shared TypeScript types for requests and responses
4. WHEN types are defined, THE Backend Server SHALL export them for use across frontend and backend where applicable
5. WHERE types are shared between frontend and backend, THE Backend Server SHALL define them in a common location

### Requirement 10

**User Story:** As a developer, I want modular API client utilities separated from React components, so that the code is organized and reusable.

#### Acceptance Criteria

1. WHEN implementing API calls, THE Frontend Client SHALL create separate utility functions for page fetching
2. WHEN implementing API calls, THE Frontend Client SHALL create separate utility functions for page analysis
3. WHEN organizing code, THE Frontend Client SHALL place API utilities in a dedicated directory separate from components
4. WHEN React components need to call APIs, THE Frontend Client SHALL import and use the API utility functions
5. WHEN API utilities are created, THE Frontend Client SHALL handle HTTP errors and return typed responses

### Requirement 11

**User Story:** As a developer, I want the LLM provider API key to be read from environment variables, so that sensitive credentials are not hardcoded.

#### Acceptance Criteria

1. WHEN the Backend Server starts, THE Backend Server SHALL read the LLM Provider API key from environment variables
2. WHEN the API key is missing, THE Backend Server SHALL log a warning message indicating AI features may not work
3. WHEN making LLM Provider requests, THE Backend Server SHALL use the API key from the environment configuration
4. WHERE the API key is not configured, THE Backend Server SHALL return appropriate error responses for analysis requests

### Requirement 12

**User Story:** As a designer, I want all new UI elements to respect the existing spooky Tailwind theme and 90s browser aesthetic, so that the application maintains visual consistency.

#### Acceptance Criteria

1. WHEN rendering new UI components, THE Frontend Client SHALL use the defined color palette including neon green, neon orange, and neon purple
2. WHEN styling elements, THE Frontend Client SHALL apply chunky borders with 2 to 3 pixel width
3. WHEN displaying text, THE Frontend Client SHALL use the monospace font family for retro feel
4. WHEN adding interactive elements, THE Frontend Client SHALL include glow effects and hover animations
5. WHEN creating layouts, THE Frontend Client SHALL maintain the dark background theme with appropriate contrast
