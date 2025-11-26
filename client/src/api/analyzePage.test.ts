/**
 * Property-based tests for analyzePage API utility
 * Feature: ai-backend-integration, Property 31: API utility error handling
 * Validates: Requirements 10.5
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import axios from 'axios';
import { analyzePage } from './analyzePage';

// Mock axios
vi.mock('axios');
const mockedAxios = vi.mocked(axios, true);

describe('Property 31: API utility error handling (analyzePage)', () => {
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
        fc.string({ minLength: 10, maxLength: 1000 }),
        fc.option(fc.webUrl(), { nil: undefined }),
        fc.integer({ min: 400, max: 599 }),
        fc.string({ minLength: 1, maxLength: 100 }),
        async (text, url, statusCode, errorMessage) => {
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
          const result = await analyzePage(text, url);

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
        fc.string({ minLength: 10, maxLength: 1000 }),
        fc.constantFrom('ERR_NETWORK', 'ECONNABORTED', 'ETIMEDOUT'),
        async (text, errorCode) => {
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
          const result = await analyzePage(text);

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
        fc.string({ minLength: 10, maxLength: 1000 }),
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
        async (text, error) => {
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
            const result = await analyzePage(text);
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
 * Unit tests for analyzePage API utility
 * Requirements: 10.1, 10.2, 10.5
 * 
 * Note: These tests verify error handling behavior.
 * The property tests above already verify the core error handling properties.
 */

describe('analyzePage unit tests', () => {
  let mockAxiosInstance: any;

  beforeEach(() => {
    vi.clearAllMocks();
    mockAxiosInstance = {
      post: vi.fn(),
    };
    mockedAxios.create = vi.fn(() => mockAxiosInstance);
  });

  it('should successfully analyze page content', async () => {
    const mockResponse = {
      summary: 'This is a spooky summary',
      hauntedScore: 7,
      spookyHighlights: ['dark', 'mysterious', 'eerie'],
      ghostedAds: ['Ad for product X'],
      spookifiedDescription: 'A haunting tale of web content...',
    };

    mockAxiosInstance.post.mockResolvedValue({
      data: mockResponse,
    });

    const result = await analyzePage('Sample text content', 'https://example.com');

    expect(result).toEqual(mockResponse);
    expect('error' in result).toBe(false);
  });

  it('should work without optional URL parameter', async () => {
    const mockResponse = {
      summary: 'Analysis without URL',
      hauntedScore: 5,
      spookyHighlights: ['word1', 'word2', 'word3'],
      ghostedAds: [],
      spookifiedDescription: 'Spooky description',
    };

    mockAxiosInstance.post.mockResolvedValue({
      data: mockResponse,
    });

    const result = await analyzePage('Text without URL');

    expect(result).toEqual(mockResponse);
  });

  it('should handle AI service errors', async () => {
    mockAxiosInstance.post.mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 503,
        data: {
          error: 'AI analysis temporarily unavailable',
          details: 'OpenAI API error',
        },
      },
    });

    mockedAxios.isAxiosError = vi.fn(() => true);

    const result = await analyzePage('Some text');

    expect('error' in result).toBe(true);
    expect((result as any).error).toBe('AI analysis temporarily unavailable');
  });

  it('should handle timeout errors with spooky message', async () => {
    mockAxiosInstance.post.mockRejectedValue({
      isAxiosError: true,
      code: 'ECONNABORTED',
      message: 'timeout of 60000ms exceeded',
    });

    mockedAxios.isAxiosError = vi.fn(() => true);

    const result = await analyzePage('Long text that times out');

    expect('error' in result).toBe(true);
    expect((result as any).error).toContain('ghosts');
    expect((result as any).code).toBe('TIMEOUT');
  });

  it('should handle network errors with spooky message', async () => {
    mockAxiosInstance.post.mockRejectedValue({
      isAxiosError: true,
      code: 'ERR_NETWORK',
      message: 'Network Error',
    });

    mockedAxios.isAxiosError = vi.fn(() => true);

    const result = await analyzePage('Text content');

    expect('error' in result).toBe(true);
    expect((result as any).error).toContain('spirits');
    expect((result as any).code).toBe('NETWORK_ERROR');
  });

  it('should handle validation errors (400)', async () => {
    mockAxiosInstance.post.mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 400,
        data: {
          error: 'Text content is required',
          code: 'VALIDATION_ERROR',
        },
      },
    });

    mockedAxios.isAxiosError = vi.fn(() => true);

    const result = await analyzePage('');

    expect('error' in result).toBe(true);
    expect((result as any).error).toBe('Text content is required');
  });

  it('should handle unexpected errors gracefully', async () => {
    mockAxiosInstance.post.mockRejectedValue(new TypeError('Cannot read property'));

    mockedAxios.isAxiosError = vi.fn(() => false);

    const result = await analyzePage('Text');

    expect('error' in result).toBe(true);
    expect((result as any).error).toBe('An unexpected error occurred during analysis');
    expect((result as any).code).toBe('UNEXPECTED_ERROR');
  });
});
