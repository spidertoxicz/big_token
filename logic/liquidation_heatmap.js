export function computeLiquidationHeatmap(S) {
  const price = S.price;
  const oi = S.oi;
  const vol = S.volatility || 0.01; // fallback

  if (!price || !oi) return {};

  // leverage distribution (retail heavy skew)
  const levels = [
    { pct: 0.01, weight: 0.35 },
    { pct: 0.02, weight: 0.30 },
    { pct: 0.03, weight: 0.20 },
    { pct: 0.05, weight: 0.15 }
  ];

  const map = {};

  for (const L of levels) {
    const up = price * (1 + L.pct);
    const down = price * (1 - L.pct);

    map[up.toFixed(6)] = oi * L.weight * (0.5 + vol);
    map[down.toFixed(6)] = oi * L.weight * (0.5 + vol);
  }

  return map;
}
