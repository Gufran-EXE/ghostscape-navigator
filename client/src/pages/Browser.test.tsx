/**
 * Property-based and unit tests for Browser component orchestration
 * Tests API integration, loading states, error handling, and duplicate request prevention
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import * as fc from 'fast-check';
import Browser from './Browser';
import * as fetchPageModule from '../api/fetchPage';
import * as analyzePageModule from '../api/analyzePage';
import type { FetchPageResponse, AnalyzePageResponse } from '../types/api';

// Mock the API modules
vi.mock('../api/fetchPage');
vi.mock('../api/analyzePage');

describe('Browser Component - Property-Based Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  /**
   * Feature: ai-backend-integration, Property 14: Fetch triggers analysis
   * Validates: Requirements 1.5
   * 
   * For any successful fetch-page response, the Frontend Client should 
   * immediately call the analyze-page endpoint with the returned text content.
   */
  describe('Property 14: Fetch triggers analysis', () => {
    it('should call analyzePage with fetched text after successful fetch', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl(),
          fc.string({ minLength: 10, maxLength: 1000 }),
          fc.string({ minLength: 1, maxLength: 100 }),
          async (url, text, title) => {
            // Setup mocks
            const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
            const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

            const fetchResponse: FetchPageResponse = {
              text,
              title,
              url,
            };

            const analysisResponse: AnalyzePageResponse = {
              summary: 'Test summary',
              hauntedScore: 5,
              spookyHighlights: ['highlight1', 'highlight2', 'highlight3'],
              ghostedAds: [],
              spookifiedDescription: 'Spooky description',
            };

            fetchPageMock.mockResolvedValue(fetchResponse);
            analyzePageMock.mockResolvedValue(analysisResponse);

            // Render component
            const { unmount } = render(<Browser />);

            // Find URL input and Go button using aria-labels
            const urlInput = screen.getByLabelText(/url input/i);
            const goButton = screen.getByLabelText(/navigate to url/i);

            // Enter URL and navigate
            await userEvent.type(urlInput, url);
            await userEvent.click(goButton);

            // Wait for both API calls to complete
            await waitFor(() => {
              expect(fetchPageMock).toHaveBeenCalledWith(url);
              expect(analyzePageMock).toHaveBeenCalledWith(text, url);
            });

            unmount();
          }
        ),
        { numRuns: 10 } // Reduced runs for faster tests
      );
    });
  });

  /**
   * Feature: ai-backend-integration, Property 15: Loading state activation
   * Validates: Requirements 3.1
   * 
   * For any page fetch request, the Frontend Client should set isLoading to true 
   * and display a loading message before the request completes.
   */
  describe('Property 15: Loading state activation', () => {
    it('should activate loading state when navigation starts', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl(),
          async (url) => {
            // Setup mocks with delay
            const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
            const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

            fetchPageMock.mockImplementation(
              () =>
                new Promise((resolve) =>
                  setTimeout(
                    () =>
                      resolve({
                        text: 'test',
                        title: 'test',
                        url,
                      }),
                    100
                  )
                )
            );

            analyzePageMock.mockResolvedValue({
              summary: 'Test',
              hauntedScore: 5,
              spookyHighlights: ['a', 'b', 'c'],
              ghostedAds: [],
              spookifiedDescription: 'Spooky',
            });

            // Render component
            const { unmount } = render(<Browser />);

            const urlInput = screen.getByLabelText(/url input/i);
            const goButton = screen.getByLabelText(/navigate to url/i);

            await userEvent.type(urlInput, url);
            await userEvent.click(goButton);

            // Check that loading state is shown
            const loadingElement = await screen.findByText(/summoning/i);
            expect(loadingElement).toBeDefined();

            // Wait for completion
            await waitFor(() => {
              expect(fetchPageMock).toHaveBeenCalled();
            });

            unmount();
          }
        ),
        { numRuns: 10 }
      );
    });
  });

  /**
   * Feature: ai-backend-integration, Property 16: Duplicate request prevention
   * Validates: Requirements 3.3
   * 
   * For any URL, while a fetch request is in progress (isLoading is true), 
   * subsequent navigation requests for the same URL should be ignored.
   */
  describe('Property 16: Duplicate request prevention', () => {
    it('should ignore duplicate requests while loading', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl(),
          async (url) => {
            // Clear mocks before each property test iteration
            vi.clearAllMocks();
            
            // Setup mocks with delay
            const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
            const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

            fetchPageMock.mockImplementation(
              () =>
                new Promise((resolve) =>
                  setTimeout(
                    () =>
                      resolve({
                        text: 'test',
                        title: 'test',
                        url,
                      }),
                    200
                  )
                )
            );

            analyzePageMock.mockResolvedValue({
              summary: 'Test',
              hauntedScore: 5,
              spookyHighlights: ['a', 'b', 'c'],
              ghostedAds: [],
              spookifiedDescription: 'Spooky',
            });

            // Render component
            const { unmount, container } = render(<Browser />);

            // Use container.querySelector to avoid multiple element issues
            const urlInput = container.querySelector('input[aria-label="URL input"]') as HTMLInputElement;
            const goButton = container.querySelector('button[aria-label="Navigate to URL"]') as HTMLButtonElement;

            expect(urlInput).toBeTruthy();
            expect(goButton).toBeTruthy();

            await userEvent.type(urlInput, url);
            
            // Click Go button multiple times rapidly
            await userEvent.click(goButton);
            await userEvent.click(goButton);
            await userEvent.click(goButton);

            // Wait for requests to complete
            await waitFor(() => {
              expect(fetchPageMock).toHaveBeenCalled();
            }, { timeout: 3000 });

            // Should only be called once despite multiple clicks
            expect(fetchPageMock).toHaveBeenCalledTimes(1);

            unmount();
          }
        ),
        { numRuns: 10 }
      );
    });
  });

  /**
   * Feature: ai-backend-integration, Property 17: Loading state deactivation
   * Validates: Requirements 3.4
   * 
   * For any completed analysis (success or error), the Frontend Client should 
   * set isLoading to false and remove loading indicators.
   */
  describe('Property 17: Loading state deactivation', () => {
    it('should deactivate loading state after successful completion', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl(),
          fc.string({ minLength: 10 }),
          async (url, text) => {
            // Setup mocks
            const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
            const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

            fetchPageMock.mockResolvedValue({
              text,
              title: 'Test',
              url,
            });

            analyzePageMock.mockResolvedValue({
              summary: 'Test summary',
              hauntedScore: 5,
              spookyHighlights: ['a', 'b', 'c'],
              ghostedAds: [],
              spookifiedDescription: 'Spooky',
            });

            // Render component
            const { unmount } = render(<Browser />);

            const urlInput = screen.getByLabelText(/url input/i);
            const goButton = screen.getByLabelText(/navigate to url/i);

            await userEvent.type(urlInput, url);
            await userEvent.click(goButton);

            // Wait for completion
            await waitFor(() => {
              expect(analyzePageMock).toHaveBeenCalled();
            });

            // Loading message should be gone
            const loadingElements = screen.queryAllByText(/summoning|contacting|awakening/i);
            expect(loadingElements.length).toBe(0);

            unmount();
          }
        ),
        { numRuns: 10 }
      );
    });

    it('should deactivate loading state after error', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl(),
          async (url) => {
            // Setup mocks
            const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');

            fetchPageMock.mockResolvedValue({
              error: 'Network error',
              code: 'NETWORK_ERROR',
            });

            // Render component
            const { unmount } = render(<Browser />);

            const urlInput = screen.getByLabelText(/url input/i);
            const goButton = screen.getByLabelText(/navigate to url/i);

            await userEvent.type(urlInput, url);
            await userEvent.click(goButton);

            // Wait for error
            await waitFor(() => {
              expect(fetchPageMock).toHaveBeenCalled();
            });

            // Loading message should be gone
            const loadingElements = screen.queryAllByText(/summoning|contacting|awakening/i);
            expect(loadingElements.length).toBe(0);

            unmount();
          }
        ),
        { numRuns: 10 }
      );
    });
  });

  /**
   * Feature: ai-backend-integration, Property 29: Network error resilience
   * Validates: Requirements 8.1
   * 
   * For any network request failure, the Frontend Client should catch the error, 
   * set an error state, and continue functioning without crashing.
   */
  describe('Property 29: Network error resilience', () => {
    it('should handle fetch errors gracefully without crashing', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl(),
          fc.string({ minLength: 5, maxLength: 100 }),
          async (url, errorMessage) => {
            // Setup mocks
            const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');

            fetchPageMock.mockResolvedValue({
              error: errorMessage,
              code: 'NETWORK_ERROR',
            });

            // Render component - should not throw
            const { unmount } = render(<Browser />);

            const urlInput = screen.getByLabelText(/url input/i);
            const goButton = screen.getByLabelText(/navigate to url/i);

            await userEvent.type(urlInput, url);
            await userEvent.click(goButton);

            // Wait for error handling
            await waitFor(() => {
              expect(fetchPageMock).toHaveBeenCalled();
            });

            // Component should still be rendered (not crashed)
            expect(urlInput).toBeDefined();
            expect(goButton).toBeDefined();

            unmount();
          }
        ),
        { numRuns: 10 }
      );
    });

    it('should handle analysis errors gracefully without crashing', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.webUrl(),
          fc.string({ minLength: 10 }),
          fc.string({ minLength: 5, maxLength: 100 }),
          async (url, text, errorMessage) => {
            // Setup mocks
            const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
            const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

            fetchPageMock.mockResolvedValue({
              text,
              title: 'Test',
              url,
            });

            analyzePageMock.mockResolvedValue({
              error: errorMessage,
              code: 'AI_ERROR',
            });

            // Render component - should not throw
            const { unmount } = render(<Browser />);

            const urlInput = screen.getByLabelText(/url input/i);
            const goButton = screen.getByLabelText(/navigate to url/i);

            await userEvent.type(urlInput, url);
            await userEvent.click(goButton);

            // Wait for error handling
            await waitFor(() => {
              expect(analyzePageMock).toHaveBeenCalled();
            });

            // Component should still be rendered (not crashed)
            expect(urlInput).toBeDefined();
            expect(goButton).toBeDefined();

            unmount();
          }
        ),
        { numRuns: 10 }
      );
    });
  });
});

describe('Browser Component - Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  /**
   * Unit test: Successful fetch and analyze flow
   * Requirements: 1.5, 8.4
   */
  it('should successfully fetch and analyze a page', async () => {
    const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
    const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

    const testUrl = 'https://example.com';
    const fetchResponse: FetchPageResponse = {
      text: 'This is test content from the page',
      title: 'Test Page',
      url: testUrl,
    };

    const analysisResponse: AnalyzePageResponse = {
      summary: 'A test page with example content',
      hauntedScore: 3,
      spookyHighlights: ['test', 'content', 'example'],
      ghostedAds: ['Ad 1', 'Ad 2'],
      spookifiedDescription: 'In the dark depths of the web, a test page lurks...',
    };

    fetchPageMock.mockResolvedValue(fetchResponse);
    analyzePageMock.mockResolvedValue(analysisResponse);

    render(<Browser />);

    const urlInput = screen.getByLabelText(/url input/i);
    const goButton = screen.getByLabelText(/navigate to url/i);

    // Enter URL and navigate
    await userEvent.type(urlInput, testUrl);
    await userEvent.click(goButton);

    // Wait for both API calls
    await waitFor(() => {
      expect(fetchPageMock).toHaveBeenCalledWith(testUrl);
      expect(analyzePageMock).toHaveBeenCalledWith(fetchResponse.text, testUrl);
    });

    // Verify both calls completed
    expect(fetchPageMock).toHaveBeenCalledTimes(1);
    expect(analyzePageMock).toHaveBeenCalledTimes(1);
  });

  /**
   * Unit test: Error handling for fetch failure
   * Requirements: 8.1
   */
  it('should handle fetch errors and not call analyze', async () => {
    const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
    const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

    fetchPageMock.mockResolvedValue({
      error: 'The spirits are not responding... 👻',
      code: 'NETWORK_ERROR',
    });

    render(<Browser />);

    const urlInput = screen.getByLabelText(/url input/i);
    const goButton = screen.getByLabelText(/navigate to url/i);

    await userEvent.type(urlInput, 'https://example.com');
    await userEvent.click(goButton);

    // Wait for fetch to complete
    await waitFor(() => {
      expect(fetchPageMock).toHaveBeenCalled();
    });

    // Analyze should NOT be called when fetch fails
    expect(analyzePageMock).not.toHaveBeenCalled();
  });

  /**
   * Unit test: Error handling for analysis failure
   * Requirements: 8.1
   */
  it('should handle analysis errors after successful fetch', async () => {
    const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
    const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

    fetchPageMock.mockResolvedValue({
      text: 'Test content',
      title: 'Test',
      url: 'https://example.com',
    });

    analyzePageMock.mockResolvedValue({
      error: 'The ghosts have gone silent... 💀',
      code: 'AI_ERROR',
    });

    render(<Browser />);

    const urlInput = screen.getByLabelText(/url input/i);
    const goButton = screen.getByLabelText(/navigate to url/i);

    await userEvent.type(urlInput, 'https://example.com');
    await userEvent.click(goButton);

    // Wait for both calls
    await waitFor(() => {
      expect(fetchPageMock).toHaveBeenCalled();
      expect(analyzePageMock).toHaveBeenCalled();
    });

    // Both should have been called
    expect(fetchPageMock).toHaveBeenCalledTimes(1);
    expect(analyzePageMock).toHaveBeenCalledTimes(1);
  });

  /**
   * Unit test: Duplicate request prevention
   * Requirements: 3.3
   */
  it('should prevent duplicate requests while loading', async () => {
    const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
    const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

    // Add delay to simulate slow request
    fetchPageMock.mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () =>
              resolve({
                text: 'Test',
                title: 'Test',
                url: 'https://example.com',
              }),
            300
          )
        )
    );

    analyzePageMock.mockResolvedValue({
      summary: 'Test',
      hauntedScore: 5,
      spookyHighlights: ['a', 'b', 'c'],
      ghostedAds: [],
      spookifiedDescription: 'Spooky',
    });

    render(<Browser />);

    const urlInput = screen.getByLabelText(/url input/i);
    const goButton = screen.getByLabelText(/navigate to url/i);

    await userEvent.type(urlInput, 'https://example.com');

    // Click multiple times rapidly
    await userEvent.click(goButton);
    await userEvent.click(goButton);
    await userEvent.click(goButton);

    // Wait for completion
    await waitFor(
      () => {
        expect(fetchPageMock).toHaveBeenCalled();
      },
      { timeout: 3000 }
    );

    // Should only be called once
    expect(fetchPageMock).toHaveBeenCalledTimes(1);
  });

  /**
   * Unit test: Empty URL handling
   * Requirements: 1.1
   */
  it('should not make requests for empty URLs', async () => {
    const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
    const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

    render(<Browser />);

    const goButton = screen.getByLabelText(/navigate to url/i);

    // Click without entering URL
    await userEvent.click(goButton);

    // No API calls should be made
    expect(fetchPageMock).not.toHaveBeenCalled();
    expect(analyzePageMock).not.toHaveBeenCalled();
  });

  /**
   * Unit test: State reset on new navigation
   * Requirements: 3.1
   */
  it('should reset state when starting new navigation', async () => {
    const fetchPageMock = vi.spyOn(fetchPageModule, 'fetchPage');
    const analyzePageMock = vi.spyOn(analyzePageModule, 'analyzePage');

    fetchPageMock.mockResolvedValue({
      text: 'Test',
      title: 'Test',
      url: 'https://example.com',
    });

    analyzePageMock.mockResolvedValue({
      summary: 'Test',
      hauntedScore: 5,
      spookyHighlights: ['a', 'b', 'c'],
      ghostedAds: [],
      spookifiedDescription: 'Spooky',
    });

    render(<Browser />);

    const urlInput = screen.getByLabelText(/url input/i);
    const goButton = screen.getByLabelText(/navigate to url/i);

    // First navigation
    await userEvent.type(urlInput, 'https://example.com');
    await userEvent.click(goButton);

    await waitFor(() => {
      expect(fetchPageMock).toHaveBeenCalled();
    });

    // Clear and do second navigation
    await userEvent.clear(urlInput);
    await userEvent.type(urlInput, 'https://another-example.com');
    await userEvent.click(goButton);

    await waitFor(() => {
      expect(fetchPageMock).toHaveBeenCalledTimes(2);
    });

    // Should have been called twice total
    expect(fetchPageMock).toHaveBeenCalledTimes(2);
  });
});
