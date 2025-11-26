import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import * as fc from 'fast-check';
import AISidebar from './AISidebar';
import type { AnalyzePageResponse } from '../types/api';

/**
 * Property-Based Tests for AISidebar Component
 * Feature: ai-backend-integration
 */

describe('AISidebar Property-Based Tests', () => {
  /**
   * Property 18: Summary display
   * For any analysis result containing a summary, the AISidebar should render the summary text in a dedicated section.
   * Validates: Requirements 4.1
   */
  it('Property 18: should always display summary when analysis data contains one', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 10, maxLength: 500 }),
        (summary) => {
          const analysisData: AnalyzePageResponse = {
            summary,
            hauntedScore: 5,
            spookyHighlights: ['test1', 'test2', 'test3'],
            ghostedAds: [],
            spookifiedDescription: 'Test description',
          };

          const { container } = render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={false}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // Summary should be rendered in the component
          expect(container.textContent).toContain(summary);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 19: Haunted score color mapping
   * For any haunted score value, the color indicator should range from green (low scores 0-3) 
   * to yellow (mid scores 4-6) to red (high scores 7-10).
   * Validates: Requirements 4.2
   */
  it('Property 19: should map haunted scores to correct color ranges', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 10 }),
        (hauntedScore) => {
          const analysisData: AnalyzePageResponse = {
            summary: 'Test summary',
            hauntedScore,
            spookyHighlights: ['test1', 'test2', 'test3'],
            ghostedAds: [],
            spookifiedDescription: 'Test description',
          };

          const { container } = render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={false}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // Find the score display element
          const scoreElement = container.querySelector('.text-4xl');
          expect(scoreElement).toBeTruthy();

          // Check color class based on score
          if (hauntedScore <= 3) {
            expect(scoreElement?.className).toContain('text-green-500');
          } else if (hauntedScore <= 6) {
            expect(scoreElement?.className).toContain('text-yellow-500');
          } else {
            expect(scoreElement?.className).toContain('text-red-500');
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 20: Ghost icon scaling
   * For any haunted score value, the number of ghost icons displayed should correlate with the score 
   * (e.g., score / 2 rounded up, resulting in 1-5 icons).
   * Validates: Requirements 4.3
   */
  it('Property 20: should scale ghost icons with haunted score (1-5 icons)', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 10 }),
        (hauntedScore) => {
          const analysisData: AnalyzePageResponse = {
            summary: 'Test summary',
            hauntedScore,
            spookyHighlights: ['test1', 'test2', 'test3'],
            ghostedAds: [],
            spookifiedDescription: 'Test description',
          };

          const { container } = render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={false}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // Count ghost emojis in the rendered output
          const ghostCount = (container.textContent?.match(/👻/g) || []).length;
          
          // Expected count: Math.max(1, Math.min(5, Math.ceil(score / 2)))
          const expectedCount = Math.max(1, Math.min(5, Math.ceil(hauntedScore / 2)));
          
          // Account for the ghost in the header (👻 AI Spirits)
          expect(ghostCount).toBeGreaterThanOrEqual(expectedCount);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Highlights list rendering
   * For any spookyHighlights array, all elements should appear as individual list items in the rendered AISidebar.
   * Validates: Requirements 4.4
   */
  it('Property 21: should render all spooky highlights as list items', () => {
    fc.assert(
      fc.property(
        fc.array(fc.string({ minLength: 5, maxLength: 100 }), { minLength: 3, maxLength: 7 }),
        (spookyHighlights) => {
          const analysisData: AnalyzePageResponse = {
            summary: 'Test summary',
            hauntedScore: 5,
            spookyHighlights,
            ghostedAds: [],
            spookifiedDescription: 'Test description',
          };

          const { container } = render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={false}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // All highlights should be present in the rendered output
          spookyHighlights.forEach((highlight) => {
            expect(container.textContent).toContain(highlight);
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 22: Ghosted ads section rendering
   * For any non-empty ghostedAds array, the AISidebar should render a dedicated "Ghosted Ads" section 
   * containing all ad descriptions.
   * Validates: Requirements 4.5
   */
  it('Property 22: should render ghosted ads section only when ads exist', () => {
    fc.assert(
      fc.property(
        fc.array(fc.string({ minLength: 5, maxLength: 100 }), { minLength: 0, maxLength: 5 }),
        (ghostedAds) => {
          const analysisData: AnalyzePageResponse = {
            summary: 'Test summary',
            hauntedScore: 5,
            spookyHighlights: ['test1', 'test2', 'test3'],
            ghostedAds,
            spookifiedDescription: 'Test description',
          };

          const { container } = render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={false}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          if (ghostedAds.length > 0) {
            // Section should exist
            expect(container.textContent).toContain('Ghosted Ads');
            
            // All ads should be rendered
            ghostedAds.forEach((ad) => {
              expect(container.textContent).toContain(ad);
            });
          } else {
            // Section should not exist
            expect(container.textContent).not.toContain('Ghosted Ads');
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 23: Spookify toggle presence
   * For any non-null analysis data, the AISidebar should render a Spookify tab or toggle control.
   * Validates: Requirements 5.1
   */
  it('Property 23: should always render spookify toggle when analysis data exists', () => {
    fc.assert(
      fc.property(
        fc.record({
          summary: fc.string({ minLength: 10, maxLength: 500 }),
          hauntedScore: fc.integer({ min: 0, max: 10 }),
          spookyHighlights: fc.array(fc.string({ minLength: 5 }), { minLength: 3, maxLength: 7 }),
          ghostedAds: fc.array(fc.string({ minLength: 5 }), { maxLength: 5 }),
          spookifiedDescription: fc.string({ minLength: 100, maxLength: 1000 }),
        }),
        (analysisData) => {
          const { container } = render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={false}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // Toggle buttons should exist
          expect(container.textContent).toContain('Normal');
          expect(container.textContent).toContain('Spookify');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 24: Spookify view display
   * For any analysis data, when spookifyView is true, the AISidebar should display the spookifiedDescription 
   * instead of the regular summary.
   * Validates: Requirements 5.2
   */
  it('Property 24: should display spookified description when spookify view is active', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 100, maxLength: 1000 }),
        fc.string({ minLength: 10, maxLength: 500 }),
        (spookifiedDescription, summary) => {
          const analysisData: AnalyzePageResponse = {
            summary,
            hauntedScore: 5,
            spookyHighlights: ['test1', 'test2', 'test3'],
            ghostedAds: [],
            spookifiedDescription,
          };

          // Render with spookify view enabled
          const { container: spookifyContainer } = render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={true}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // Should show spookified description
          expect(spookifyContainer.textContent).toContain(spookifiedDescription);
          
          // Should NOT show regular summary section
          expect(spookifyContainer.textContent).not.toContain('📜 Summary');

          // Render with spookify view disabled
          const { container: normalContainer } = render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={false}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // Should show regular summary
          expect(normalContainer.textContent).toContain(summary);
          expect(normalContainer.textContent).toContain('📜 Summary');
          
          // Should NOT show spookified section header
          expect(normalContainer.textContent).not.toContain('🎃 Spookified');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 25: Analysis data persistence
   * For any analysis data, toggling the spookifyView state should not modify or clear the analysisData object.
   * Validates: Requirements 5.4
   */
  it('Property 25: should not modify analysis data when toggling spookify view', () => {
    fc.assert(
      fc.property(
        fc.record({
          summary: fc.string({ minLength: 10, maxLength: 500 }),
          hauntedScore: fc.integer({ min: 0, max: 10 }),
          spookyHighlights: fc.array(fc.string({ minLength: 5 }), { minLength: 3, maxLength: 7 }),
          ghostedAds: fc.array(fc.string({ minLength: 5 }), { maxLength: 5 }),
          spookifiedDescription: fc.string({ minLength: 100, maxLength: 1000 }),
        }),
        (analysisData) => {
          // Store original data
          const originalData = JSON.stringify(analysisData);

          // Render with spookify view disabled
          render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={false}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // Data should remain unchanged
          expect(JSON.stringify(analysisData)).toBe(originalData);

          // Render with spookify view enabled
          render(
            <AISidebar
              isOpen={true}
              isLoading={false}
              analysisData={analysisData}
              spookifyView={true}
              onToggleSpookify={() => {}}
              error={null}
            />
          );

          // Data should still remain unchanged
          expect(JSON.stringify(analysisData)).toBe(originalData);
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Unit Tests for AISidebar Component
 */
describe('AISidebar Unit Tests', () => {
  it('should render loading state with spooky message', () => {
    render(
      <AISidebar
        isOpen={true}
        isLoading={true}
        analysisData={null}
        spookifyView={false}
        onToggleSpookify={() => {}}
        error={null}
      />
    );

    expect(screen.getByText(/Summoning ghosts/i)).toBeInTheDocument();
  });

  it('should render error state with error message', () => {
    const errorMessage = 'The spirits are not responding... 👻';
    
    render(
      <AISidebar
        isOpen={true}
        isLoading={false}
        analysisData={null}
        spookifyView={false}
        onToggleSpookify={() => {}}
        error={errorMessage}
      />
    );

    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it('should render empty state when no analysis data', () => {
    render(
      <AISidebar
        isOpen={true}
        isLoading={false}
        analysisData={null}
        spookifyView={false}
        onToggleSpookify={() => {}}
        error={null}
      />
    );

    expect(screen.getByText(/No spirits here yet/i)).toBeInTheDocument();
  });

  it('should render complete analysis data with all sections', () => {
    const analysisData: AnalyzePageResponse = {
      summary: 'This is a test summary of the page content.',
      hauntedScore: 7,
      spookyHighlights: ['Dark themes', 'Mysterious content', 'Eerie atmosphere'],
      ghostedAds: ['Buy now!', 'Limited offer'],
      spookifiedDescription: 'In the depths of the digital void, a haunting presence emerges...',
    };

    render(
      <AISidebar
        isOpen={true}
        isLoading={false}
        analysisData={analysisData}
        spookifyView={false}
        onToggleSpookify={() => {}}
        error={null}
      />
    );

    // Check summary section
    expect(screen.getByText(/📜 Summary/i)).toBeInTheDocument();
    expect(screen.getByText(analysisData.summary)).toBeInTheDocument();

    // Check haunted score section
    expect(screen.getByText(/Haunted Score/i)).toBeInTheDocument();
    expect(screen.getByText(/7\/10/i)).toBeInTheDocument();

    // Check spooky highlights section
    expect(screen.getByText(/Spooky Highlights/i)).toBeInTheDocument();
    analysisData.spookyHighlights.forEach((highlight) => {
      expect(screen.getByText(highlight)).toBeInTheDocument();
    });

    // Check ghosted ads section
    expect(screen.getByText(/Ghosted Ads/i)).toBeInTheDocument();
    analysisData.ghostedAds.forEach((ad) => {
      expect(screen.getByText(ad)).toBeInTheDocument();
    });
  });

  it('should not render ghosted ads section when array is empty', () => {
    const analysisData: AnalyzePageResponse = {
      summary: 'Test summary',
      hauntedScore: 5,
      spookyHighlights: ['Highlight 1', 'Highlight 2', 'Highlight 3'],
      ghostedAds: [],
      spookifiedDescription: 'Spooky description',
    };

    const { container } = render(
      <AISidebar
        isOpen={true}
        isLoading={false}
        analysisData={analysisData}
        spookifyView={false}
        onToggleSpookify={() => {}}
        error={null}
      />
    );

    expect(container.textContent).not.toContain('Ghosted Ads');
  });

  it('should toggle between normal and spookify views', () => {
    const analysisData: AnalyzePageResponse = {
      summary: 'Normal summary text',
      hauntedScore: 5,
      spookyHighlights: ['Highlight 1', 'Highlight 2', 'Highlight 3'],
      ghostedAds: [],
      spookifiedDescription: 'This is the spookified version of the content',
    };

    // Render in normal view
    const { rerender } = render(
      <AISidebar
        isOpen={true}
        isLoading={false}
        analysisData={analysisData}
        spookifyView={false}
        onToggleSpookify={() => {}}
        error={null}
      />
    );

    expect(screen.getByText(analysisData.summary)).toBeInTheDocument();
    expect(screen.queryByText(analysisData.spookifiedDescription)).not.toBeInTheDocument();

    // Rerender in spookify view
    rerender(
      <AISidebar
        isOpen={true}
        isLoading={false}
        analysisData={analysisData}
        spookifyView={true}
        onToggleSpookify={() => {}}
        error={null}
      />
    );

    expect(screen.getByText(analysisData.spookifiedDescription)).toBeInTheDocument();
    expect(screen.queryByText(/📜 Summary/i)).not.toBeInTheDocument();
  });

  it('should not render when sidebar is closed', () => {
    const analysisData: AnalyzePageResponse = {
      summary: 'Test summary',
      hauntedScore: 5,
      spookyHighlights: ['Test'],
      ghostedAds: [],
      spookifiedDescription: 'Test',
    };

    const { container } = render(
      <AISidebar
        isOpen={false}
        isLoading={false}
        analysisData={analysisData}
        spookifyView={false}
        onToggleSpookify={() => {}}
        error={null}
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('should render spookify toggle buttons', () => {
    const analysisData: AnalyzePageResponse = {
      summary: 'Test summary',
      hauntedScore: 5,
      spookyHighlights: ['Test'],
      ghostedAds: [],
      spookifiedDescription: 'Test',
    };

    render(
      <AISidebar
        isOpen={true}
        isLoading={false}
        analysisData={analysisData}
        spookifyView={false}
        onToggleSpookify={() => {}}
        error={null}
      />
    );

    expect(screen.getByText('Normal')).toBeInTheDocument();
    expect(screen.getByText(/Spookify/i)).toBeInTheDocument();
  });
});
