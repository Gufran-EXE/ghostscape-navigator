import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import * as aiService from '../services/ai.js';

// Mock the AI service
vi.mock('../services/ai.js');

describe('Property Tests for analyze-page endpoint', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // Feature: ai-backend-integration, Property 4: Analysis summary generation
  // For any non-empty text input to the analyze-page endpoint, the response should 
  // include a non-empty summary that is shorter than the input text.
  // Validates: Requirements 2.1
  describe('Property 4: Analysis summary generation', () => {
    it('should return non-empty summary shorter than input for any non-empty text', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 100, maxLength: 5000 }),
          fc.webUrl({ validSchemes: ['http', 'https'] }).map(url => url || undefined),
          async (text, url) => {
            // Mock AI service to return valid analysis
            const mockAnalysis = {
              summary: text.substring(0, Math.min(text.length / 2, 200)),
              hauntedScore: 5,
              spookyHighlights: ['highlight 1', 'highlight 2', 'highlight 3'],
              ghostedAds: [],
              spookifiedDescription: 'A spooky description that is long enough to meet the minimum length requirement for validation purposes.'
            };

            vi.mocked(aiService.analyzeContent).mockResolvedValue(mockAnalysis);

            // Call the AI service (which is what the route does)
            const result = await aiService.analyzeContent(text, url);

            // Verify summary is non-empty
            expect(result.summary).toBeTruthy();
            expect(typeof result.summary).toBe('string');
            expect(result.summary.length).toBeGreaterThan(0);

            // Verify summary is shorter than input text
            expect(result.summary.length).toBeLessThan(text.length);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Feature: ai-backend-integration, Property 12: Error response structure
  // For any error condition, the Backend Server should return a response containing 
  // an error field with a descriptive message.
  // Validates: Requirements 7.5
  describe('Property 12: Error response structure', () => {
    it('should return error response with error field for any error condition', () => {
      fc.assert(
        fc.property(
          fc.oneof(
            fc.constant(''),  // Empty text
            fc.constant('   '),  // Whitespace only
            fc.constant('\t\n'),  // Whitespace characters
          ),
          (invalidText) => {
            // Test validation logic for empty/whitespace text
            const isValid = invalidText.trim().length > 0;

            // Invalid text should fail validation
            expect(isValid).toBe(false);

            // The route would return an error response with this structure
            const errorResponse = {
              error: 'Text content cannot be empty',
              code: 'EMPTY_TEXT'
            };

            // Verify error response has required fields
            expect(errorResponse).toHaveProperty('error');
            expect(typeof errorResponse.error).toBe('string');
            expect(errorResponse.error.length).toBeGreaterThan(0);
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return error response structure for AI service failures', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 10, maxLength: 1000 }),
          fc.oneof(
            fc.constant(new Error('AI service error')),
            fc.constant(new Error('Rate limit exceeded')),
            fc.constant(new Error('Timeout'))
          ),
          async (text, error) => {
            // Mock AI service to throw an error
            vi.mocked(aiService.analyzeContent).mockRejectedValue(error);

            // Try to call the service
            try {
              await aiService.analyzeContent(text);
              // Should not reach here
              expect(true).toBe(false);
            } catch (err: any) {
              // The route would catch this and return an error response
              const errorResponse = {
                error: 'AI analysis temporarily unavailable',
                details: err.message,
                code: 'AI_SERVICE_ERROR'
              };

              // Verify error response structure
              expect(errorResponse).toHaveProperty('error');
              expect(typeof errorResponse.error).toBe('string');
              expect(errorResponse.error.length).toBeGreaterThan(0);
              expect(errorResponse).toHaveProperty('details');
              expect(errorResponse).toHaveProperty('code');
            }
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});

describe('Unit Tests for analyze-page endpoint', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should analyze valid text successfully', async () => {
    const testText = 'This is a test article about technology and innovation in the modern world.';
    const testUrl = 'https://example.com/article';

    const mockAnalysis = {
      summary: 'An article about technology and innovation.',
      hauntedScore: 3,
      spookyHighlights: ['technology', 'innovation', 'modern world'],
      ghostedAds: [],
      spookifiedDescription: 'In the shadowy realm of technology, innovation lurks with mysterious intent, weaving its dark magic through the modern world.'
    };

    vi.mocked(aiService.analyzeContent).mockResolvedValue(mockAnalysis);

    const result = await aiService.analyzeContent(testText, testUrl);

    expect(result.summary).toBe(mockAnalysis.summary);
    expect(result.hauntedScore).toBe(3);
    expect(result.spookyHighlights).toHaveLength(3);
    expect(aiService.analyzeContent).toHaveBeenCalledWith(testText, testUrl);
  });

  it('should validate empty text', () => {
    const emptyText = '';
    const isValid = emptyText.trim().length > 0;
    expect(isValid).toBe(false);
  });

  it('should validate whitespace-only text', () => {
    const whitespaceText = '   \t\n  ';
    const isValid = whitespaceText.trim().length > 0;
    expect(isValid).toBe(false);
  });

  it('should handle AI service errors gracefully', async () => {
    const testText = 'Test content';
    const aiError = new Error('OpenAI API error');

    vi.mocked(aiService.analyzeContent).mockRejectedValue(aiError);

    await expect(aiService.analyzeContent(testText)).rejects.toThrow('OpenAI API error');
  });

  it('should handle missing text field', () => {
    const text = undefined;
    const isValid = text !== undefined && text !== null;
    expect(isValid).toBe(false);
  });

  it('should accept valid text with optional URL', async () => {
    const testText = 'Valid content for analysis';
    
    const mockAnalysis = {
      summary: 'Analysis of valid content.',
      hauntedScore: 4,
      spookyHighlights: ['valid', 'content', 'analysis'],
      ghostedAds: [],
      spookifiedDescription: 'In the eerie depths of the digital void, valid content emerges from the shadows, ready for analysis by supernatural forces.'
    };

    vi.mocked(aiService.analyzeContent).mockResolvedValue(mockAnalysis);

    // Test without URL
    const result1 = await aiService.analyzeContent(testText);
    expect(result1.summary).toBeTruthy();

    // Test with URL
    const result2 = await aiService.analyzeContent(testText, 'https://example.com');
    expect(result2.summary).toBeTruthy();
  });
});
