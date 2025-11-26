import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { getGhostIconCount } from './ghostIcons';

describe('ghostIcons utility', () => {
  describe('unit tests', () => {
    it('should return 1 icon for score 0', () => {
      expect(getGhostIconCount(0)).toBe(1);
    });

    it('should return 1 icon for score 1', () => {
      expect(getGhostIconCount(1)).toBe(1);
    });

    it('should return 1 icon for score 2', () => {
      expect(getGhostIconCount(2)).toBe(1);
    });

    it('should return 2 icons for score 3', () => {
      expect(getGhostIconCount(3)).toBe(2);
    });

    it('should return 3 icons for score 5', () => {
      expect(getGhostIconCount(5)).toBe(3);
    });

    it('should return 4 icons for score 7', () => {
      expect(getGhostIconCount(7)).toBe(4);
    });

    it('should return 5 icons for score 9', () => {
      expect(getGhostIconCount(9)).toBe(5);
    });

    it('should return 5 icons for score 10', () => {
      expect(getGhostIconCount(10)).toBe(5);
    });
  });

  describe('Property 12.2: Ghost icon scaling', () => {
    /**
     * Feature: ai-backend-integration, Property 12.2: Ghost icon scaling
     * Validates: Requirements 4.3
     */
    it('should return icon count between 1 and 5 for any valid score', () => {
      fc.assert(
        fc.property(fc.integer({ min: 0, max: 10 }), (score) => {
          const iconCount = getGhostIconCount(score);
          
          // Icon count should be between 1 and 5
          expect(iconCount).toBeGreaterThanOrEqual(1);
          expect(iconCount).toBeLessThanOrEqual(5);
          
          // Icon count should be an integer
          expect(Number.isInteger(iconCount)).toBe(true);
        }),
        { numRuns: 100 }
      );
    });

    it('should scale appropriately with score (higher score = more icons)', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 0, max: 9 }),
          fc.integer({ min: 1, max: 10 }),
          (lowerScore, higherScore) => {
            // Ensure lowerScore < higherScore
            if (lowerScore >= higherScore) return;
            
            const lowerIconCount = getGhostIconCount(lowerScore);
            const higherIconCount = getGhostIconCount(higherScore);
            
            // Higher scores should have equal or more icons
            expect(higherIconCount).toBeGreaterThanOrEqual(lowerIconCount);
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
