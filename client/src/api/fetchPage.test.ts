/**
 * Property-based tests for fetchPage API utility
 * Feature: ai-backend-integration, Property 31: API utility error handling
 * Validates: Requirements 10.5
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import axios from 'axios';
import { fetchPage } from './fetchPage';

// Mock axios
vi.mock('axios');
const mockedAxios = vi.mocked(axios, true);

describe('Property 31: API utility error handling', () => {
  beforeEach(() => {
    // Reset mocks before each test
    vi.clearAllMocks();
    
    // Mock axios.create to return a mock instance
    mockedAxios.create = vi.fn(() => ({
      post: vi.fn(),
    } as any));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should always return an ErrorResponse for any HTTP error', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.webUrl(),
        fc.integer({ min: 400, max: 599 }),
        fc.string({ minLength: 1, maxLength: 100 }),
        async (url, statusCode, errorMessage) => {
          // Setup: Mock axios to throw an error
          const mockPost = vi.fn().mockRejectedValue({
            isAxiosError: true,
            response: {
              status: statusCode,
              data: {
                error: errorMessage,
              },
            },
          });
          
          mockedAxios.create = vi.fn(() => ({
            post: mockPost,
          } as any));
          
          mockedAxios.isAxiosError = vi.fn(() => true);

          // Execute
          const result = await fetchPage(url);

          // Verify: Should return ErrorResponse with error field
          expect(result).toHaveProperty('error');
          expect(typeof (result as any).error).toBe('string');
          expect((result as any).error.length).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should always return an ErrorResponse for network errors', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.webUrl(),
        fc.constantFrom('ERR_NETWORK', 'ECONNABORTED', 'ETIMEDOUT'),
        async (url, errorCode) => {
          // Setup: Mock axios to throw a network error
          const mockPost = vi.fn().mockRejectedValue({
            isAxiosError: true,
            code: errorCode,
            message: `Network error: ${errorCode}`,
          });
          
          mockedAxios.create = vi.fn(() => ({
            post: mockPost,
          } as any));
          
          mockedAxios.isAxiosError = vi.fn(() => true);

          // Execute
          const result = await fetchPage(url);

          // Verify: Should return ErrorResponse with error field
          expect(result).toHaveProperty('error');
          expect(typeof (result as any).error).toBe('string');
          expect((result as any).error.length).toBeGreaterThan(0);
          expect(result).toHaveProperty('code');
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should never throw exceptions for any error type', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.webUrl(),
        fc.oneof(
          // HTTP errors
          fc.record({
            isAxiosError: fc.constant(true),
            response: fc.record({
              status: fc.integer({ min: 400, max: 599 }),
              data: fc.record({
                error: fc.string(),
              }),
            }),
          }),
          // Network errors
          fc.record({
            isAxiosError: fc.constant(true),
            code: fc.constantFrom('ERR_NETWORK', 'ECONNABORTED'),
            message: fc.string(),
          }),
          // Unexpected errors
          fc.record({
            message: fc.string(),
          })
        ),
        async (url, error) => {
          // Setup: Mock axios to throw the error
          const mockPost = vi.fn().mockRejectedValue(error);
          
          mockedAxios.create = vi.fn(() => ({
            post: mockPost,
          } as any));
          
          mockedAxios.isAxiosError = vi.fn((err) => 
            err && typeof err === 'object' && 'isAxiosError' in err && err.isAxiosError === true
          );

          // Execute and verify: Should not throw
          let didThrow = false;
          try {
            const result = await fetchPage(url);
            // Should always return an object with error field
            expect(result).toHaveProperty('error');
          } catch (e) {
            didThrow = true;
          }

          expect(didThrow).toBe(false);
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Unit tests for fetchPage API utility
 * Requirements: 10.1, 10.2, 10.5
 * 
 * Note: These tests verify error handling behavior.
 * The property tests above already verify the core error handling properties.
 */

describe('fetchPage unit tests', () => {
  let mockAxiosInstance: any;

  beforeEach(() => {
    vi.clearAllMocks();
    mockAxiosInstance = {
      post: vi.fn(),
    };
    mockedAxios.create = vi.fn(() => mockAxiosInstance);
  });

  it('should successfully fetch page data with valid URL', async () => {
    const mockResponse = {
      text: 'Sample page content',
      title: 'Sample Page',
      url: 'https://example.com',
    };

    mockAxiosInstance.post.mockResolvedValue({
      data: mockResponse,
    });

    const result = await fetchPage('https://example.com');

    expect(result).toEqual(mockResponse);
    expect('error' in result).toBe(false);
  });

  it('should handle 404 error responses', async () => {
    mockAxiosInstance.post.mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 404,
        data: {
          error: 'Page not found',
          details: 'The requested URL does not exist',
        },
      },
    });

    mockedAxios.isAxiosError = vi.fn(() => true);

    const result = await fetchPage('https://example.com/nonexistent');

    expect('error' in result).toBe(true);
    expect((result as any).error).toBe('Page not found');
    expect((result as any).details).toBe('The requested URL does not exist');
  });

  it('should handle network timeout errors', async () => {
    mockAxiosInstance.post.mockRejectedValue({
      isAxiosError: true,
      code: 'ECONNABORTED',
      message: 'timeout of 30000ms exceeded',
    });

    mockedAxios.isAxiosError = vi.fn(() => true);

    const result = await fetchPage('https://slow-site.com');

    expect('error' in result).toBe(true);
    expect((result as any).error).toContain('too long');
    expect((result as any).code).toBe('TIMEOUT');
  });

  it('should handle network connection errors', async () => {
    mockAxiosInstance.post.mockRejectedValue({
      isAxiosError: true,
      code: 'ERR_NETWORK',
      message: 'Network Error',
    });

    mockedAxios.isAxiosError = vi.fn(() => true);

    const result = await fetchPage('https://unreachable.com');

    expect('error' in result).toBe(true);
    expect((result as any).error).toContain('not responding');
    expect((result as any).code).toBe('NETWORK_ERROR');
  });

  it('should handle server errors (500)', async () => {
    mockAxiosInstance.post.mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 500,
        data: {
          error: 'Internal server error',
          details: 'Failed to process request',
        },
      },
    });

    mockedAxios.isAxiosError = vi.fn(() => true);

    const result = await fetchPage('https://example.com');

    expect('error' in result).toBe(true);
    expect((result as any).error).toBe('Internal server error');
  });

  it('should handle unexpected non-axios errors', async () => {
    mockAxiosInstance.post.mockRejectedValue(new Error('Unexpected error'));

    mockedAxios.isAxiosError = vi.fn(() => false);

    const result = await fetchPage('https://example.com');

    expect('error' in result).toBe(true);
    expect((result as any).error).toBe('An unexpected error occurred');
    expect((result as any).details).toBe('Unexpected error');
  });
});
