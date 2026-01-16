export function getThreshold(S) {
  const symbol = S.symbol;
  const oi = S.oi || 0;
  const price = S.price || 1;

  // Big caps = harder to move = higher threshold
  const marketCapProxy = oi * price;

  // normalize
  let base = 0.65;

  if (marketCapProxy > 5_000_000_000) base = 0.8;       // BTC, ETH
  else if (marketCapProxy > 1_000_000_000) base = 0.75;
  else if (marketCapProxy > 200_000_000) base = 0.7;
  else base = 0.6;                                    // TC small caps

  // Trading Competition bonus
  if (symbol.includes("TC") || symbol.includes("RAVE") || symbol.includes("GUA")) {
    base -= 0.05;
  }

  return Math.max(0.5, Math.min(0.85, base));
}
