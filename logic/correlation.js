const MAJORS = ["BTCUSDT", "ETHUSDT"];

export function isCorrelated(symbol, bias, active) {
  if (!MAJORS.includes(symbol)) return false;
  return active.some(
    p => MAJORS.includes(p.symbol) && p.bias === bias
  );
}
