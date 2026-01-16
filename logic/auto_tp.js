export function autoTP(S) {
  const liq = S.liquidation?.value || 0;
  const hardness = S.liquidation?.hardness || 1;

  let tp = 0.02; // 2% default

  if (liq > 10_000_000 && hardness < 0.3) tp = 0.08;
  else if (liq > 5_000_000) tp = 0.05;
  else if (liq > 1_000_000) tp = 0.03;

  return `${(tp * 100).toFixed(1)}%`;
}
