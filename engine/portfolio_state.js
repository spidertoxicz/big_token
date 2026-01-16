// engine/portfolio_state.js
// normalize raw STATE into decision-ready state

export function resolvePortfolioState(STATE, MEMORY) {
  const out = {};

  for (const symbol of Object.keys(STATE)) {
    const s = STATE[symbol];

    out[symbol] = {
      symbol,
      price: s.price,
      oi: s.oi,
      funding: s.funding,
      liquidation: s.liquidation,

      // defaults
      equity: s.equity ?? 1,
      state: s.state ?? "BUILD",

      // derived
      oi_delta: s.oi_delta ?? 0,
      funding_bias: s.funding ?? 0,
      liq_long: s.liquidation?.long ?? 0,
      liq_short: s.liquidation?.short ?? 0,
    };
  }

  return out;
}
