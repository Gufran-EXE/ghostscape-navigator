/**
 * Shared TypeScript types for Ghostscape Navigator API contracts
 * These types are used by both frontend and backend to ensure type safety
 */

/**
 * Request body for fetching a webpage
 */
export interface FetchPageRequest {
  /** The URL of the webpage to fetch */
  url: string;
}

/**
 * Response from fetching a webpage
 */
export interface FetchPageResponse {
  /** Extracted readable text from the page (max 5000 chars) */
  text: string;
  /** Page title or first h1 heading */
  title: string;
  /** Original URL (echoed back for reference) */
  url: string;
}

/**
 * Request body for analyzing page content
 */
export interface AnalyzePageRequest {
  /** The text content to analyze */
  text: string;
  /** Optional URL for context */
  url?: string;
}

/**
 * Response from AI analysis of page content
 */
export interface AnalyzePageResponse {
  /** Concise 2-3 sentence summary of the page content */
  summary: string;
  /** Haunted score rating from 0 (not spooky) to 10 (very spooky) */
  hauntedScore: number;
  /** Array of 3-7 eerie or intense phrases extracted from the content */
  spookyHighlights: string[];
  /** Detected advertisement or promotional content descriptions */
  ghostedAds: string[];
  /** Horror-style rewrite of the page's core idea (1-2 paragraphs) */
  spookifiedDescription: string;
}

/**
 * Standard error response format
 */
export interface ErrorResponse {
  /** Human-readable error message */
  error: string;
  /** Additional technical details for debugging (optional) */
  details?: string;
  /** Error code for client-side handling (optional) */
  code?: string;
}
