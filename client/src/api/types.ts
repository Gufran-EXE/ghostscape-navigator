/**
 * Re-export shared TypeScript types for API contracts
 * This provides a single import point for all API-related types in the frontend
 */

export type {
  FetchPageRequest,
  FetchPageResponse,
  AnalyzePageRequest,
  AnalyzePageResponse,
  ErrorResponse,
} from '../types/api';
