import { getTrades } from "./trade_journal.js";

export function getStats() {
  const t = getTrades();
  if (!t.length) return {};

  const wins = t.filter(x => x.result === "WIN").length;
  const losses = t.filter(x => x.result === "LOSS").length;
  const be = t.filter(x => x.result === "BE").length;

  const totalR = t.reduce((s,x)=>s+(x.R||0),0);

  return {
    total: t.length,
    winrate: (wins / t.length * 100).toFixed(1),
    wins,
    losses,
    be,
    expectancyR: (totalR / t.length).toFixed(2)
  };
}
