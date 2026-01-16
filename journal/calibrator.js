import { getTrades } from "./trade_journal.js";

let globalBias = 0;

export function calibrate() {
  const trades = getTrades();
  if (trades.length < 10) return globalBias;

  const recent = trades.slice(-10);

  let wins = 0;
  for (const t of recent) {
    if (t.liquidation > 2_000_000) wins++;
  }

  const winRate = wins / recent.length;

  if (winRate > 0.6) globalBias -= 0.02;
  if (winRate < 0.4) globalBias += 0.03;

  globalBias = Math.max(-0.1, Math.min(0.1, globalBias));
  return globalBias;
}
