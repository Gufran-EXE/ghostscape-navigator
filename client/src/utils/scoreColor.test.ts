import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { getScoreColor } from './scoreColor';

describe('scoreColor utility', () => {
  describe('unit tests', () => {
    it('should return green for score 0', () => {
      expect(getScoreColor(0)).toBe('text-green-500');
    });

    it('should return green for score 3', () => {
      expect(getScoreColor(3)).toBe('text-green-500');
    });

    it('should return yellow for score 4', () => {
      expect(getScoreColor(4)).toBe('text-yellow-500');
    });

    it('should return yellow for score 6', () => {
      expect(getScoreColor(6)).toBe('text-yellow-500');
    });

    it('should return red for score 7', () => {
      expect(getScoreColor(7)).toBe('text-red-500');
    });

    it('should return red for score 10', () => {
      expect(getScoreColor(10)).toBe('text-red-500');
    });
  });

  describe('Property 12.1: Score color mapping', () => {
    /**
     * Feature: ai-backend-integration, Property 12.1: Score color mapping
     * Validates: Requirements 4.2
     */
    it('should map scores 0-3 to green, 4-6 to yellow, 7-10 to red', () => {
      fc.assert(
        fc.property(fc.integer({ min: 0, max: 10 }), (score) => {
          const color = getScoreColor(score);
          
          if (score <= 3) {
            expect(color).toBe('text-green-500');
          } else if (score <= 6) {
            expect(color).toBe('text-yellow-500');
          } else {
            expect(color).toBe('text-red-500');
          }
        }),
        { numRuns: 100 }
      );
    });
  });
});
