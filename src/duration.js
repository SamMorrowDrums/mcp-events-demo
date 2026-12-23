/**
 * Format a non-negative number of seconds as a short human-readable duration.
 *
 *   formatDuration(0)   -> "0s"
 *   formatDuration(42)  -> "42s"
 *   formatDuration(125) -> "2m 5s"
 */
export function formatDuration(totalSeconds) {
  if (!Number.isInteger(totalSeconds) || totalSeconds < 0) {
    throw new RangeError("totalSeconds must be a non-negative integer");
  }
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) {
    return `${seconds}s`;
  }
  return `${minutes}m ${seconds}s`;
}
