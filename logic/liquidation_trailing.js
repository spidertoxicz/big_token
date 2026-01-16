// Track liquidation momentum per symbol
const history = {};

export function updateTrailing(S) {
  const symbol = S.symbol;
  const current = S.liquidation?.value || 0;

  if (!history[symbol]) {
    history[symbol] = {
      peak: current,
      last: current,
      fallingTicks: 0
    };
    return;
  }

  const H = history[symbol];

  // update peak
  if (current > H.peak) {
    H.peak = current;
    H.fallingTicks = 0;
  } else {
    // liquidation declining
    if (current < H.last) {
      H.fallingTicks++;
    } else {
      H.fallingTicks = 0;
    }
  }

  H.last = current;

  // trigger exit condition
  if (H.fallingTicks >= 3 && current < H.peak * 0.6) {
    S.exitSignal = true;
  } else {
    S.exitSignal = false;
  }
}
