/**
 * Get Tailwind color class based on haunted score
 * @param score - Haunted score from 0-10
 * @returns Tailwind text color class
 */
export function getScoreColor(score: number): string {
  if (score <= 3) return 'text-green-500';
  if (score <= 6) return 'text-yellow-500';
  return 'text-red-500';
}
