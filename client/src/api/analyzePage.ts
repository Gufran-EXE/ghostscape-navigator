/**
 * API client utility for analyzing webpage content with AI
 */

import axios from 'axios';
import type { AnalyzePageRequest, AnalyzePageResponse, ErrorResponse } from './types';

// Configure axios base URL for API calls
const api = axios.create({
  baseURL: '/api',
  timeout: 60000, // 60 second timeout for AI analysis
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Analyze webpage content using AI to generate spooky insights
 * 
 * @param text - The text content to analyze
 * @param url - Optional URL for context
 * @returns Promise resolving to analysis data or error response
 * 
 * @example
 * ```typescript
 * const result = await analyzePage(pageText, 'https://example.com');
 * if ('error' in result) {
 *   console.error('Analysis failed:', result.error);
 * } else {
 *   console.log('Haunted score:', result.hauntedScore);
 *   console.log('Summary:', result.summary);
 * }
 * ```
 */
export async function analyzePage(
  text: string,
  url?: string
): Promise<AnalyzePageResponse | ErrorResponse> {
  try {
    const requestBody: AnalyzePageRequest = { text, url };
    const response = await api.post<AnalyzePageResponse>('/analyze-page', requestBody);
    return response.data;
  } catch (error) {
    // Handle axios errors and return typed error response
    if (axios.isAxiosError(error)) {
      // Server returned an error response
      if (error.response?.data) {
        const errorData = error.response.data as ErrorResponse;
        return {
          error: errorData.error || 'Failed to analyze page',
          details: errorData.details,
          code: errorData.code || `HTTP_${error.response.status}`,
        };
      }
      
      // Network error or timeout
      if (error.code === 'ECONNABORTED') {
        return {
          error: 'The ghosts are taking too long to analyze... 🕸️',
          details: 'Request timeout',
          code: 'TIMEOUT',
        };
      }
      
      if (error.code === 'ERR_NETWORK') {
        return {
          error: 'The spirits have gone silent... 💀',
          details: 'Network error',
          code: 'NETWORK_ERROR',
        };
      }
      
      // Generic axios error
      return {
        error: 'Failed to analyze page',
        details: error.message,
        code: error.code || 'UNKNOWN_ERROR',
      };
    }
    
    // Non-axios error (shouldn't happen, but handle it)
    return {
      error: 'An unexpected error occurred during analysis',
      details: error instanceof Error ? error.message : String(error),
      code: 'UNEXPECTED_ERROR',
    };
  }
}
