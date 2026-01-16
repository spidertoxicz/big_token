export function computeLiquidationValue(S) {
  const price = S.price;
  const heatmap = S.liquidation?.heatmap || {};

  let total = 0;

  for (const level in heatmap) {
    const liqOI = heatmap[level];
    const distance = Math.abs(Number(level) - price) / price;

    // nearer = easier to harvest
    const efficiency = Math.max(0, 1 - distance * 20);

    total += liqOI * price * efficiency;
  }

  return total;
}
