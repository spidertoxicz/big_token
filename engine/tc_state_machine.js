// BUILD → TRAP → SWEEP → RESET

export function resolveTCState(S, memory) {
  const price = S.price;
  const oi = S.oi;
  const funding = S.funding || 0;
  const vol = S.volatility || 0;
  const liq = S.liquidation?.value || 0;

  if (!memory[S.symbol]) {
    memory[S.symbol] = {
      lastOI: oi,
      lastPrice: price,
      phase: "BUILD",
      sweepCooldown: 0
    };
  }

  const M = memory[S.symbol];

  const dOI = oi - M.lastOI;
  const dP = (price - M.lastPrice) / M.lastPrice;

  // =========================
  // RESET (after big sweep)
  // =========================
  if (M.sweepCooldown > 0) {
    M.sweepCooldown--;
    return "RESET";
  }

  // =========================
  // SWEEP
  // =========================
  if (liq > 500000 && Math.abs(dP) > 0.015) {
    M.sweepCooldown = 30; // block for 30 ticks
    M.phase = "SWEEP";
    return "SWEEP";
  }

  // =========================
  // TRAP
  // =========================
  if (Math.abs(funding) > 0.01 && Math.abs(dOI) > 0 && Math.abs(dP) < 0.003) {
    M.phase = "TRAP";
    return "TRAP";
  }

  // =========================
  // BUILD
  // =========================
  if (Math.abs(dOI) > 0 && Math.abs(dP) < 0.005) {
    M.phase = "BUILD";
    return "BUILD";
  }

  // fallback
  return M.phase || "BUILD";
}
