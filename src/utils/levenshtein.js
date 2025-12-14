/**
 * Compute Levenshtein distance between two strings.
 * Counts the minimal single-character edits (insert, delete, substitute).
 * Useful for "nearest neighbor" string matching.
 *
 * @param {string} a - First string
 * @param {string} b - Second string
 * @returns {number} distance score (0 means exact match)
 */
export function levenshtein(a, b) {
  // Empty string edge cases
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));

  // Initialize base costs
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;

  // Dynamic programming over the grid
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,      // deletion
        dp[i][j - 1] + 1,      // insertion
        dp[i - 1][j - 1] + cost // substitution
      );
    }
  }

  return dp[a.length][b.length];
}
