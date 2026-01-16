export function scaleRisk(baseRisk, portfolioState) {
  if (portfolioState === "AGGRESSIVE") return baseRisk * 1.5;
  if (portfolioState === "DEFENSIVE") return baseRisk * 0.6;
  return baseRisk;
}
