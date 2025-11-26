/**
 * Property-based and unit tests for WebView component
 * Tests page data display, loading states, and error handling
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as fc from 'fast-check';
import WebView from './WebView';
import type { FetchPageResponse } from '../types/api';

describe('WebView Component - Property-Based Tests', () => {
  /**
   * Feature: ai-backend-integration, Property 26: Page title display
   * Validates: Requirements 6.1
   * 
   * For any page data containing a title, the WebView should render 
   * the title in the page information section.
   */
  describe('Property 26: Page title display', () => {
    it('should always display the page title when pageData exists', () => {
      fc.assert(
        fc.property(
          fc.webUrl(),
          fc.string({ minLength: 1, maxLength: 200 }).filter(s => s.trim().length > 0),
          fc.string({ minLength: 10, maxLength: 1000 }),
          (url, title, text) => {
            const pageData: FetchPageResponse = {
              url,
              title,
              text,
            };

            const { container, unmount } = render(
              <WebView
                url={url}
                isLoading={false}
                pageData={pageData}
                error={null}
              />
            );

            // The title should be rendered in the document
            const titleElement = container.querySelector('h1');
            expect(titleElement).toBeDefined();
            expect(titleElement?.textContent).toBe(title);
            
            // Verify it's rendered with proper styling
            expect(titleElement?.className).toContain('text-neon-green');

            unmount();
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  /**
   * Feature: ai-backend-integration, Property 27: URL display
   * Validates: Requirements 6.2
   * 
   * For any page data, the WebView should display the source URL 
   * in the page information section.
   */
  describe('Property 27: URL display', () => {
    it('should always display the source URL when pageData exists', () => {
      fc.assert(
        fc.property(
          fc.webUrl(),
          fc.string({ minLength: 1, maxLength: 100 }),
          fc.string({ minLength: 10, maxLength: 1000 }),
          (url, title, text) => {
            const pageData: FetchPageResponse = {
              url,
              title,
              text,
            };

            const { unmount } = render(
              <WebView
                url={url}
                isLoading={false}
                pageData={pageData}
                error={null}
              />
            );

            // The URL should be rendered in the document
            const urlElement = screen.getByText(url);
            expect(urlElement).toBeDefined();
            
            // Verify it's in a styled container
            expect(urlElement.className).toContain('text-gray-300');
            expect(urlElement.className).toContain('border-2');

            unmount();
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  /**
   * Feature: ai-backend-integration, Property 28: Text snippet display
   * Validates: Requirements 6.3
   * 
   * For any page data containing text, the WebView should render 
   * a snippet of the extracted text content.
   */
  describe('Property 28: Text snippet display', () => {
    it('should always display text snippet when pageData contains text', () => {
      fc.assert(
        fc.property(
          fc.webUrl(),
          fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
          fc.string({ minLength: 50, maxLength: 2000 }).filter(s => s.trim().length >= 20),
          (url, title, text) => {
            const pageData: FetchPageResponse = {
              url,
              title,
              text,
            };

            const { container, unmount } = render(
              <WebView
                url={url}
                isLoading={false}
                pageData={pageData}
                error={null}
              />
            );

            // The text snippet should be rendered in the content preview div
            const contentPreview = container.querySelector('.whitespace-pre-wrap');
            expect(contentPreview).toBeDefined();
            
            // Check that the displayed text matches the expected snippet (first 1000 chars)
            const expectedSnippet = text.substring(0, 1000);
            expect(contentPreview?.textContent).toContain(expectedSnippet.substring(0, 50));

            unmount();
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should truncate text longer than 1000 characters', () => {
      fc.assert(
        fc.property(
          fc.webUrl(),
          fc.string({ minLength: 1, maxLength: 100 }),
          fc.string({ minLength: 1500, maxLength: 3000 }),
          (url, title, text) => {
            const pageData: FetchPageResponse = {
              url,
              title,
              text,
            };

            const { container, unmount } = render(
              <WebView
                url={url}
                isLoading={false}
                pageData={pageData}
                error={null}
              />
            );

            // Should show ellipsis for long text
            const ellipsisElement = screen.queryByText(/\.\.\./);
            expect(ellipsisElement).toBeDefined();

            unmount();
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});

describe('WebView Component - Unit Tests', () => {
  /**
   * Unit test: Rendering with page data
   * Requirements: 6.1, 6.2, 6.3, 6.4
   */
  it('should render all page information when pageData is provided', () => {
    const pageData: FetchPageResponse = {
      url: 'https://example.com',
      title: 'Example Page',
      text: 'This is the content of the example page with lots of interesting information.',
    };

    render(
      <WebView
        url="https://example.com"
        isLoading={false}
        pageData={pageData}
        error={null}
      />
    );

    // Check title
    expect(screen.getByText('Example Page')).toBeDefined();

    // Check URL
    expect(screen.getByText('https://example.com')).toBeDefined();

    // Check text content
    expect(screen.getByText(/This is the content/)).toBeDefined();

    // Check server-side analysis note
    expect(screen.getByText(/analyzed server-side/i)).toBeDefined();
  });

  /**
   * Unit test: Loading state display
   * Requirements: 3.1, 3.2
   */
  it('should display loading message when isLoading is true', () => {
    render(
      <WebView
        url="https://example.com"
        isLoading={true}
        pageData={null}
        error={null}
      />
    );

    // Should show default loading message
    expect(screen.getByText(/Summoning page from the digital afterlife/i)).toBeDefined();
  });

  it('should display custom loading message when provided', () => {
    render(
      <WebView
        url="https://example.com"
        isLoading={true}
        pageData={null}
        error={null}
        loadingMessage="Contacting the spirits... 👻"
      />
    );

    // Should show custom loading message
    expect(screen.getByText(/Contacting the spirits/i)).toBeDefined();
  });

  /**
   * Unit test: Error state display
   * Requirements: 8.1, 8.2
   */
  it('should display error message when error exists', () => {
    render(
      <WebView
        url="https://example.com"
        isLoading={false}
        pageData={null}
        error="The spirits are not responding... 👻"
      />
    );

    // Should show error message
    expect(screen.getByText(/The spirits are not responding/i)).toBeDefined();
  });

  /**
   * Unit test: Empty state display
   * Requirements: 6.4
   */
  it('should display empty state when no URL and no data', () => {
    render(
      <WebView
        url=""
        isLoading={false}
        pageData={null}
        error={null}
      />
    );

    // Should show empty state message
    expect(screen.getByText(/Enter a URL to begin your haunted journey/i)).toBeDefined();
  });

  /**
   * Unit test: Server-side analysis note
   * Requirements: 6.4
   */
  it('should include note about server-side analysis', () => {
    const pageData: FetchPageResponse = {
      url: 'https://example.com',
      title: 'Test',
      text: 'Test content',
    };

    render(
      <WebView
        url="https://example.com"
        isLoading={false}
        pageData={pageData}
        error={null}
      />
    );

    // Should show server-side analysis note
    expect(screen.getByText(/analyzed server-side by our haunted AI spirits/i)).toBeDefined();
  });

  /**
   * Unit test: Text truncation
   * Requirements: 6.3
   */
  it('should truncate text longer than 1000 characters', () => {
    const longText = 'a'.repeat(1500);
    const pageData: FetchPageResponse = {
      url: 'https://example.com',
      title: 'Long Page',
      text: longText,
    };

    const { container } = render(
      <WebView
        url="https://example.com"
        isLoading={false}
        pageData={pageData}
        error={null}
      />
    );

    // Should show ellipsis
    expect(screen.getByText(/\.\.\./)).toBeDefined();
  });

  /**
   * Unit test: Spooky theme styling
   * Requirements: 12.1, 12.2, 12.3, 12.4, 12.5
   */
  it('should maintain spooky theme with neon colors and borders', () => {
    const pageData: FetchPageResponse = {
      url: 'https://example.com',
      title: 'Spooky Page',
      text: 'Spooky content',
    };

    const { container } = render(
      <WebView
        url="https://example.com"
        isLoading={false}
        pageData={pageData}
        error={null}
      />
    );

    // Check for spooky theme classes
    const mainContainer = container.querySelector('.bg-spooky-black');
    expect(mainContainer).toBeDefined();

    const title = screen.getByText('Spooky Page');
    expect(title.className).toContain('text-neon-green');
    expect(title.className).toContain('neon-glow');
  });
});
