const state = {};

export function pushState(symbol, S) {
  state[symbol] = {
    price: S.price,
    state: S.state,
    liq: Math.round(S.liquidation?.value || 0),
    hardness: Number((S.liquidation?.hardness || 0).toFixed(3)),
    confidence: Number((S.confidence || 0).toFixed(2)),
    harvest: Math.round(S.harvest || 0),
    equity: S.equity
  };
}

export function getState() {
  return state;
}
