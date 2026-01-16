export function rebalancePosition(baseRisk, portfolioState) {
  let mult = 1;

  if (portfolioState === "AGGRESSIVE") mult = 3;
  if (portfolioState === "DEFENSIVE") mult = 0.5;
  if (portfolioState === "FROZEN") mult = 0;

  let finalRisk = baseRisk * mult;

  // hard cap per position
  finalRisk = Math.min(finalRisk, 0.1); // max 10% of equity per token

  return Number(finalRisk.toFixed(3));
}
