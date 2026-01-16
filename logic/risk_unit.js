export function computeR(entry) {
  if (!entry) return null;
  const mid = (entry.entryLow + entry.entryHigh) / 2;
  return Math.abs(mid - entry.invalidation);
}
