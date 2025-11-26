/**
 * API client utilities for Ghostscape Navigator
 * 
 * This module provides typed functions for communicating with the backend API.
 * All functions handle errors gracefully and return typed responses.
 */

export { fetchPage } from './fetchPage';
export { analyzePage } from './analyzePage';
export type {
  FetchPageRequest,
  FetchPageResponse,
  AnalyzePageRequest,
  AnalyzePageResponse,
  ErrorResponse,
} from './types';
