/**
 * API client utility for fetching webpage content
 */

import axios from 'axios';
import type { FetchPageRequest, FetchPageResponse, ErrorResponse } from './types';

// Configure axios base URL for API calls
const api = axios.create({
  baseURL: '/api',
  timeout: 30000, // 30 second timeout for page fetching
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch and parse webpage content from a URL
 * 
 * @param url - The URL of the webpage to fetch
 * @returns Promise resolving to page data (text, title, url) or error response
 * 
 * @example
 * ```typescript
 * const result = await fetchPage('https://example.com');
 * if ('error' in result) {
 *   console.error('Failed to fetch:', result.error);
 * } else {
 *   console.log('Page title:', result.title);
 * }
 * ```
 */
export async function fetchPage(
  url: string
): Promise<FetchPageResponse | ErrorResponse> {
  try {
    const requestBody: FetchPageRequest = { url };
    const response = await api.post<FetchPageResponse>('/fetch-page', requestBody);
    return response.data;
  } catch (error) {
    // Handle axios errors and return typed error response
    if (axios.isAxiosError(error)) {
      // Server returned an error response
      if (error.response?.data) {
        const errorData = error.response.data as ErrorResponse;
        return {
          error: errorData.error || 'Failed to fetch page',
          details: errorData.details,
          code: errorData.code || `HTTP_${error.response.status}`,
        };
      }
      
      // Network error or timeout
      if (error.code === 'ECONNABORTED') {
        return {
          error: 'The spirits are taking too long to respond... ⏳',
          details: 'Request timeout',
          code: 'TIMEOUT',
        };
      }
      
      if (error.code === 'ERR_NETWORK') {
        return {
          error: 'The spirits are not responding... 👻',
          details: 'Network error',
          code: 'NETWORK_ERROR',
        };
      }
      
      // Generic axios error
      return {
        error: 'Failed to fetch page',
        details: error.message,
        code: error.code || 'UNKNOWN_ERROR',
      };
    }
    
    // Non-axios error (shouldn't happen, but handle it)
    return {
      error: 'An unexpected error occurred',
      details: error instanceof Error ? error.message : String(error),
      code: 'UNEXPECTED_ERROR',
    };
  }
}
