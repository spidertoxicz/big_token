export function computeTP({ entry, bias, R }) {
  if (!entry || !R) return null;

  const mid = (entry.entryLow + entry.entryHigh) / 2;

  if (bias === "LONG_BIAS") {
    return {
      tp1: mid + R,
      tp2: mid + R * 2,
      tp3: mid + R * 3
    };
  }

  if (bias === "SHORT_BIAS") {
    return {
      tp1: mid - R,
      tp2: mid - R * 2,
      tp3: mid - R * 3
    };
  }
}
