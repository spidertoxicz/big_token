// Hardness = resistance of price to reach liquidation clusters
// Semakin kecil → semakin mudah disapu

export function computeHardness(S) {
  const price = S.price;
  const oi = S.oi;
  const vol = S.volatility || 0.01;
  const heatmap = S.liquidation?.heatmap || {};

  if (!price || !oi) return 1;

  let weightedDistance = 0;
  let weightedLiquidity = 0;

  for (const level in heatmap) {
    const liqOI = heatmap[level];
    const distance = Math.abs(Number(level) - price) / price;

    weightedDistance += distance * liqOI;
    weightedLiquidity += liqOI;
  }

  if (weightedLiquidity === 0) return 1;

  const avgDistance = weightedDistance / weightedLiquidity;

  // volatility makes price easier to move
  const volatilityFactor = 1 / (1 + vol * 5);

  // OI makes pushing expensive
  const oiFactor = 1 + Math.log10(oi + 1);

  // final hardness
  const hardness = avgDistance * oiFactor * volatilityFactor;

  return Number(hardness.toFixed(4));
}
