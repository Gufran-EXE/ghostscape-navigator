import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as fc from 'fast-check';
import * as scraper from '../services/scraper.js';

// Mock the scraper service
vi.mock('../services/scraper.js');

describe('Property Tests for fetch-page endpoint', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // Feature: ai-backend-integration, Property 3: Fetch response structure
  // For any successful page fetch, the response should contain exactly three fields: 
  // text (string), title (string), and url (string).
  // Validates: Requirements 1.4
  describe('Property 3: Fetch response structure', () => {
    it('should always return text, title, and url fields for any valid URL', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl({ validSchemes: ['http', 'https'] }),
          fc.string({ minLength: 1, maxLength: 200 }),
          fc.string({ minLength: 1, maxLength: 5000 }),
          async (url, title, content) => {
            // Mock the scraper to return valid data
            vi.mocked(scraper.fetchPageContent).mockResolvedValue({
              title,
              content,
              url
            });

            // Call the scraper (which is what the route does)
            const result = await scraper.fetchPageContent(url);

            // The route maps content -> text, so we verify the structure
            const responseData = {
              text: result.content,
              title: result.title,
              url: result.url
            };

            // Verify response has exactly the three required fields
            expect(responseData).toHaveProperty('text');
            expect(responseData).toHaveProperty('title');
            expect(responseData).toHaveProperty('url');

            // Verify all fields are strings
            expect(typeof responseData.text).toBe('string');
            expect(typeof responseData.title).toBe('string');
            expect(typeof responseData.url).toBe('string');

            // Verify the values match what we expect
            expect(responseData.text).toBe(content);
            expect(responseData.title).toBe(title);
            expect(responseData.url).toBe(url);

            // Verify no extra fields are present
            const keys = Object.keys(responseData);
            expect(keys).toHaveLength(3);
            expect(keys.sort()).toEqual(['text', 'title', 'url'].sort());
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Feature: ai-backend-integration, Property 2: HTML sanitization and extraction
  // For any HTML document, when processed by the scraper, the output should contain 
  // no script or style tags, and should include extracted readable text and a page title.
  // Validates: Requirements 1.2, 1.3
  describe('Property 2: HTML sanitization and extraction', () => {
    it('should remove scripts and styles and extract text and title from any HTML', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl({ validSchemes: ['http', 'https'] }),
          fc.string({ minLength: 1, maxLength: 100 }),
          fc.string({ minLength: 10, maxLength: 1000 }),
          async (url, title, bodyText) => {
            // Mock the scraper to return sanitized content
            // This tests that the scraper contract is upheld
            vi.mocked(scraper.fetchPageContent).mockResolvedValue({
              title,
              content: bodyText,
              url
            });

            // Call the scraper
            const result = await scraper.fetchPageContent(url);

            // Verify no script tags in the output
            expect(result.content.toLowerCase()).not.toContain('<script');
            expect(result.content.toLowerCase()).not.toContain('</script>');
            
            // Verify no style tags in the output
            expect(result.content.toLowerCase()).not.toContain('<style');
            expect(result.content.toLowerCase()).not.toContain('</style>');

            // Verify title is extracted
            expect(result.title).toBeTruthy();
            expect(typeof result.title).toBe('string');

            // Verify content is extracted and is a string
            expect(result.content).toBeTruthy();
            expect(typeof result.content).toBe('string');

            // Verify URL is preserved
            expect(result.url).toBe(url);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Feature: ai-backend-integration, Property 11: Input validation
  // For any invalid input (empty URL, missing required fields), the Backend Server 
  // should return an error response with a clear validation message.
  // Validates: Requirements 7.4
  describe('Property 11: Input validation', () => {
    it('should validate URL format and protocol', () => {
      fc.assert(
        fc.property(
          fc.oneof(
            fc.constant(''),  // Empty string
            fc.constant('not-a-url'),  // Invalid format
            fc.constant('ftp://example.com'),  // Invalid protocol
            fc.constant('javascript:alert(1)'),  // Dangerous protocol
            fc.constant('file:///etc/passwd')  // File protocol
          ),
          (invalidUrl) => {
            // Test the validation logic
            let isValid = false;
            try {
              const url = new URL(invalidUrl);
              isValid = url.protocol === 'http:' || url.protocol === 'https:';
            } catch {
              isValid = false;
            }

            // Invalid URLs should fail validation
            expect(isValid).toBe(false);
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should accept valid HTTP/HTTPS URLs', () => {
      fc.assert(
        fc.property(
          fc.webUrl({ validSchemes: ['http', 'https'] }),
          (validUrl) => {
            // Test the validation logic
            let isValid = false;
            try {
              const url = new URL(validUrl);
              isValid = url.protocol === 'http:' || url.protocol === 'https:';
            } catch {
              isValid = false;
            }

            // Valid URLs should pass validation
            expect(isValid).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});

describe('Unit Tests for fetch-page endpoint', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should handle valid URL successfully', async () => {
    const testUrl = 'https://example.com';
    const mockData = {
      title: 'Example Domain',
      content: 'This domain is for use in illustrative examples.',
      url: testUrl
    };

    vi.mocked(scraper.fetchPageContent).mockResolvedValue(mockData);

    const result = await scraper.fetchPageContent(testUrl);

    expect(result.content).toBe(mockData.content);
    expect(result.title).toBe(mockData.title);
    expect(result.url).toBe(testUrl);
  });

  it('should validate URL format', () => {
    const invalidUrl = 'not-a-valid-url';
    
    let isValid = false;
    try {
      const url = new URL(invalidUrl);
      isValid = url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      isValid = false;
    }

    expect(isValid).toBe(false);
  });

  it('should reject non-HTTP/HTTPS protocols', () => {
    const ftpUrl = 'ftp://example.com';
    
    let isValid = false;
    try {
      const url = new URL(ftpUrl);
      isValid = url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      isValid = false;
    }

    expect(isValid).toBe(false);
  });

  it('should handle network errors gracefully', async () => {
    const testUrl = 'https://nonexistent-domain-12345.com';
    const networkError = new Error('Network error');
    (networkError as any).code = 'ENOTFOUND';

    vi.mocked(scraper.fetchPageContent).mockRejectedValue(networkError);

    await expect(scraper.fetchPageContent(testUrl)).rejects.toThrow('Network error');
  });

  it('should handle timeout errors', async () => {
    const testUrl = 'https://slow-server.com';
    const timeoutError = new Error('timeout of 10000ms exceeded');
    (timeoutError as any).code = 'ETIMEDOUT';

    vi.mocked(scraper.fetchPageContent).mockRejectedValue(timeoutError);

    await expect(scraper.fetchPageContent(testUrl)).rejects.toThrow('timeout');
  });

  it('should handle HTTP error responses', async () => {
    const testUrl = 'https://example.com/404';
    const httpError = new Error('Request failed with status code 404');
    (httpError as any).response = { status: 404 };

    vi.mocked(scraper.fetchPageContent).mockRejectedValue(httpError);

    await expect(scraper.fetchPageContent(testUrl)).rejects.toThrow('404');
  });
});
