export function suggestSize({ R, riskPct = 0.005 }) {
  if (!R || R === 0) return null;
  return {
    riskPct,
    rrAtTP2: 2,
    note: "Risk fixed, reward variable"
  };
}
