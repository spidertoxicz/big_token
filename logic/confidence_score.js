export function computeConfidence(S) {
  let score = 0;

  const liq = S.liquidation?.value || 0;
  const hardness = S.liquidation?.hardness || 1;
  const funding = Math.abs(S.funding || 0);
  const oi = S.oi || 0;

  // ===== 1. Liquidation money =====
  if (liq > 500_000_000) score += 0.4;
  else if (liq > 200_000_000) score += 0.25;
  else if (liq > 80_000_000) score += 0.1;

  // ===== 2. Soft liquidity =====
  if (hardness < 0.3) score += 0.25;
  else if (hardness < 0.6) score += 0.15;

  // ===== 3. Funding pressure =====
  if (funding > 0.015) score += 0.2;
  else if (funding > 0.008) score += 0.1;

  // ===== 4. OI confirmation =====
  if (oi > 1_000_000_000) score += 0.15;
  else if (oi > 500_000_000) score += 0.08;

  return Math.min(1, Math.max(0, score));
}
