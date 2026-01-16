export function computeHarvestScore(S) {
  const liq = S.liquidation?.value || 0;
  const hardness = S.liquidation?.hardness || 1;
  const confidence = S.confidence || 0;

  if (liq === 0 || confidence === 0) return 0;

  return (liq / hardness) * confidence;
}
