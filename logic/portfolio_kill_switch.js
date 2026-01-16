let frozen = false;

export function portfolioKillSwitch(SYMBOL_STATE) {
  let totalEquity = 0;
  let count = 0;

  for (const s in SYMBOL_STATE) {
    totalEquity += SYMBOL_STATE[s].equity || 1;
    count++;
  }

  const avgEquity = totalEquity / count;

  // if portfolio drawdown > 30%
  if (avgEquity < 0.7) frozen = true;

  return frozen;
}
