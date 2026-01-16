export function optimizeEquity(S) {
  const confidence = S.confidence || 0;
  const exit = S.exitSignal;

  let equity = S.equity || 1;

  // simulate growth if good conditions
  if (confidence > 0.7 && !exit) equity *= 1.002;
  if (exit) equity *= 0.998;

  // clamp
  equity = Math.max(0.3, Math.min(2, equity));

  return Number(equity.toFixed(3));
}
