export function riskSizing(S) {
  const confidence = S.confidence || 0;
  const hardness = S.liquidation?.hardness || 1;
  const equity = S.equity || 1;

  let risk = 0.01; // 1% default

  if (confidence > 0.8 && hardness < 0.3) risk = 0.05;
  else if (confidence > 0.7) risk = 0.03;
  else if (confidence > 0.6) risk = 0.02;

  // drawdown protection
  if (equity < 0.8) risk *= 0.5;
  if (equity < 0.6) risk *= 0.25;

  return Number(risk.toFixed(3));
}
