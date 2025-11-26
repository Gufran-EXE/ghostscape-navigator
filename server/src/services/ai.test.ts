import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';

// Mock OpenAI before importing the service
const mockCreate = vi.fn();
vi.mock('openai', () => {
  return {
    default: class MockOpenAI {
      chat = {
        completions: {
          create: mockCreate
        }
      };
    }
  };
});

// Import after mocking
import { analyzeContent, initializeAI } from './ai.js';

describe('Property Tests for AI Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Set API key for tests
    process.env.OPENAI_API_KEY = 'test-api-key';
    // Reinitialize AI service with the test API key
    initializeAI();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // Feature: ai-backend-integration, Property 5: Haunted score bounds
  // For any analysis result, the hauntedScore field should be an integer between 0 and 10 inclusive.
  // Validates: Requirements 2.2
  describe('Property 5: Haunted score bounds', () => {
    it('should always return haunted score between 0 and 10 inclusive', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 10, maxLength: 3000 }),
          fc.integer({ min: -5, max: 15 }), // Test with values outside valid range
          async (text, rawScore) => {
            // Mock OpenAI response with various score values
            const mockResponse = {
              choices: [{
                message: {
                  content: JSON.stringify({
                    summary: 'Test summary',
                    hauntedScore: rawScore,
                    spookyHighlights: ['highlight 1', 'highlight 2', 'highlight 3'],
                    ghostedAds: [],
                    spookifiedDescription: 'A spooky description that is long enough to meet the minimum length requirement for validation purposes.'
                  })
                }
              }]
            };

            mockCreate.mockResolvedValue(mockResponse as any);

            const result = await analyzeContent(text);

            // Verify score is an integer
            expect(Number.isInteger(result.hauntedScore)).toBe(true);

            // Verify score is within bounds
            expect(result.hauntedScore).toBeGreaterThanOrEqual(0);
            expect(result.hauntedScore).toBeLessThanOrEqual(10);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Feature: ai-backend-integration, Property 6: Spooky highlights count
  // For any analysis result, the spookyHighlights array should contain between 3 and 7 elements inclusive.
  // Validates: Requirements 2.3
  describe('Property 6: Spooky highlights count', () => {
    it('should always return 3-7 spooky highlights', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 50, maxLength: 3000 }),
          fc.array(fc.string({ minLength: 5, maxLength: 100 }), { minLength: 0, maxLength: 15 }),
          async (text, highlights) => {
            // Mock OpenAI response with various highlight counts
            const mockResponse = {
              choices: [{
                message: {
                  content: JSON.stringify({
                    summary: 'Test summary',
                    hauntedScore: 5,
                    spookyHighlights: highlights,
                    ghostedAds: [],
                    spookifiedDescription: 'A spooky description that is long enough to meet the minimum length requirement for validation purposes.'
                  })
                }
              }]
            };

            mockCreate.mockResolvedValue(mockResponse as any);

            const result = await analyzeContent(text);

            // Verify highlights count is within bounds
            expect(result.spookyHighlights.length).toBeGreaterThanOrEqual(3);
            expect(result.spookyHighlights.length).toBeLessThanOrEqual(7);

            // Verify all highlights are strings
            result.spookyHighlights.forEach(highlight => {
              expect(typeof highlight).toBe('string');
              expect(highlight.length).toBeGreaterThan(0);
            });
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Feature: ai-backend-integration, Property 7: Spookified description generation
  // For any non-empty text input, the spookifiedDescription field should be non-empty 
  // and have a length appropriate for 1-2 paragraphs (between 100 and 1000 characters).
  // Validates: Requirements 2.5
  describe('Property 7: Spookified description generation', () => {
    it('should return spookified description with length between 100 and 1000 characters', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 50, maxLength: 3000 }),
          fc.string({ minLength: 0, maxLength: 2000 }),
          async (text, rawDescription) => {
            // Mock OpenAI response with various description lengths
            const mockResponse = {
              choices: [{
                message: {
                  content: JSON.stringify({
                    summary: 'Test summary',
                    hauntedScore: 5,
                    spookyHighlights: ['highlight 1', 'highlight 2', 'highlight 3'],
                    ghostedAds: [],
                    spookifiedDescription: rawDescription
                  })
                }
              }]
            };

            mockCreate.mockResolvedValue(mockResponse as any);

            const result = await analyzeContent(text);

            // Verify description is non-empty
            expect(result.spookifiedDescription).toBeTruthy();
            expect(typeof result.spookifiedDescription).toBe('string');

            // Verify length is within bounds
            expect(result.spookifiedDescription.length).toBeGreaterThanOrEqual(100);
            expect(result.spookifiedDescription.length).toBeLessThanOrEqual(1000);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Feature: ai-backend-integration, Property 10: LLM provider error handling
  // For any OpenAI API failure, the Backend Server should log the failure and 
  // return an error response with appropriate context.
  // Validates: Requirements 7.3
  describe('Property 10: LLM provider error handling', () => {
    it('should handle OpenAI API errors gracefully and return valid response', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 10, maxLength: 3000 }),
          fc.oneof(
            fc.constant(new Error('Rate limit exceeded')),
            fc.constant(new Error('API timeout')),
            fc.constant(new Error('Invalid API key')),
            fc.constant(new Error('Service unavailable'))
          ),
          async (text, error) => {
            // Mock OpenAI to throw an error
            mockCreate.mockRejectedValue(error);

            // Spy on console.error to verify logging
            const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

            const result = await analyzeContent(text);

            // Verify error was logged
            expect(consoleErrorSpy).toHaveBeenCalled();
            expect(consoleErrorSpy).toHaveBeenCalledWith(
              expect.stringContaining('OpenAI API error'),
              error
            );

            // Verify graceful error response is returned
            expect(result).toBeDefined();
            expect(result.summary).toBeTruthy();
            expect(result.summary).toContain('error');
            expect(result.hauntedScore).toBe(0);
            expect(result.spookyHighlights).toBeInstanceOf(Array);
            expect(result.spookyHighlights.length).toBeGreaterThanOrEqual(3);
            expect(result.ghostedAds).toBeInstanceOf(Array);
            expect(result.spookifiedDescription).toBeTruthy();

            consoleErrorSpy.mockRestore();
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});

describe('Unit Tests for AI Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Set API key for tests by default
    process.env.OPENAI_API_KEY = 'test-api-key';
    initializeAI();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should generate summary with various text inputs', async () => {
    const testCases = [
      'This is a short article about technology.',
      'A very long article with lots of content that goes on and on about various topics including science, technology, and culture.',
      'Breaking news: Important event happened today!'
    ];

    for (const text of testCases) {
      const mockResponse = {
        choices: [{
          message: {
            content: JSON.stringify({
              summary: `Summary of: ${text.substring(0, 20)}...`,
              hauntedScore: 3,
              spookyHighlights: ['tech', 'innovation', 'digital realm'],
              ghostedAds: [],
              spookifiedDescription: 'In the shadowy depths of the digital world, technology lurks with mysterious intent, weaving its dark magic through circuits and code.'
            })
          }
        }]
      };

      mockCreate.mockResolvedValue(mockResponse as any);

      const result = await analyzeContent(text);

      expect(result.summary).toBeTruthy();
      expect(typeof result.summary).toBe('string');
      expect(result.summary.length).toBeGreaterThan(0);
    }
  });

  it('should handle missing API key scenario', async () => {
    // Remove API key
    delete process.env.OPENAI_API_KEY;
    // Reinitialize without API key
    initializeAI();

    // Call analyzeContent
    const result = await analyzeContent('Test content');

    // Verify fallback response
    expect(result.summary).toContain('not configured');
    expect(result.hauntedScore).toBe(0);
    expect(result.spookyHighlights.length).toBeGreaterThanOrEqual(3);
    expect(result.ghostedAds).toEqual([]);
    expect(result.spookifiedDescription).toBeTruthy();

    // Restore API key for other tests
    process.env.OPENAI_API_KEY = 'test-api-key';
    initializeAI();
  });

  it('should handle OpenAI API error', async () => {
    const apiError = new Error('OpenAI API rate limit exceeded');
    mockCreate.mockRejectedValue(apiError);

    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const result = await analyzeContent('Test content');

    // Verify error was logged
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      expect.stringContaining('OpenAI API error'),
      apiError
    );

    // Verify graceful error response
    expect(result.summary).toContain('error');
    expect(result.hauntedScore).toBe(0);
    expect(result.spookyHighlights).toBeInstanceOf(Array);
    expect(result.ghostedAds).toBeInstanceOf(Array);
    expect(result.spookifiedDescription).toBeTruthy();

    consoleErrorSpy.mockRestore();
  });

  it('should validate and normalize haunted score', async () => {
    const testCases = [
      { input: -5, expected: 0 },
      { input: 0, expected: 0 },
      { input: 5, expected: 5 },
      { input: 10, expected: 10 },
      { input: 15, expected: 10 },
      { input: 'invalid', expected: 0 }
    ];

    for (const testCase of testCases) {
      const mockResponse = {
        choices: [{
          message: {
            content: JSON.stringify({
              summary: 'Test summary',
              hauntedScore: testCase.input,
              spookyHighlights: ['test1', 'test2', 'test3'],
              ghostedAds: [],
              spookifiedDescription: 'A spooky description that is long enough to meet the minimum length requirement for validation purposes.'
            })
          }
        }]
      };

      mockCreate.mockResolvedValue(mockResponse as any);

      const result = await analyzeContent('Test content');

      expect(result.hauntedScore).toBe(testCase.expected);
      expect(Number.isInteger(result.hauntedScore)).toBe(true);
    }
  });

  it('should validate and normalize spooky highlights count', async () => {
    const testCases = [
      { input: [], expectedMin: 3 }, // Too few - should pad
      { input: ['one'], expectedMin: 3 }, // Too few - should pad
      { input: ['one', 'two'], expectedMin: 3 }, // Too few - should pad
      { input: ['one', 'two', 'three'], expectedMin: 3, expectedMax: 3 }, // Just right
      { input: ['1', '2', '3', '4', '5'], expectedMin: 5, expectedMax: 5 }, // Just right
      { input: ['1', '2', '3', '4', '5', '6', '7'], expectedMin: 7, expectedMax: 7 }, // Just right
      { input: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], expectedMax: 7 } // Too many - should truncate
    ];

    for (const testCase of testCases) {
      const mockResponse = {
        choices: [{
          message: {
            content: JSON.stringify({
              summary: 'Test summary',
              hauntedScore: 5,
              spookyHighlights: testCase.input,
              ghostedAds: [],
              spookifiedDescription: 'A spooky description that is long enough to meet the minimum length requirement for validation purposes.'
            })
          }
        }]
      };

      mockCreate.mockResolvedValue(mockResponse as any);

      const result = await analyzeContent('Test content');

      if (testCase.expectedMin) {
        expect(result.spookyHighlights.length).toBeGreaterThanOrEqual(testCase.expectedMin);
      }
      if (testCase.expectedMax) {
        expect(result.spookyHighlights.length).toBeLessThanOrEqual(testCase.expectedMax);
      }
    }
  });

  it('should validate and normalize spookified description length', async () => {
    const testCases = [
      { input: '', shouldUseFallback: true }, // Too short
      { input: 'Short', shouldUseFallback: true }, // Too short
      { input: 'A'.repeat(150), shouldUseFallback: false }, // Just right
      { input: 'A'.repeat(500), shouldUseFallback: false }, // Just right
      { input: 'A'.repeat(1500), shouldBeTruncated: true } // Too long
    ];

    for (const testCase of testCases) {
      const mockResponse = {
        choices: [{
          message: {
            content: JSON.stringify({
              summary: 'Test summary for fallback',
              hauntedScore: 5,
              spookyHighlights: ['test1', 'test2', 'test3'],
              ghostedAds: [],
              spookifiedDescription: testCase.input
            })
          }
        }]
      };

      mockCreate.mockResolvedValue(mockResponse as any);

      const result = await analyzeContent('Test content');

      expect(result.spookifiedDescription.length).toBeGreaterThanOrEqual(100);
      expect(result.spookifiedDescription.length).toBeLessThanOrEqual(1000);

      if (testCase.shouldBeTruncated) {
        expect(result.spookifiedDescription.length).toBe(1000);
      }
    }
  });
});
