/**
 * Calculate number of ghost icons to display based on haunted score
 * @param score - Haunted score from 0-10
 * @returns Number of ghost icons (1-5)
 */
export function getGhostIconCount(score: number): number {
  return Math.max(1, Math.min(5, Math.ceil(score / 2)));
}
