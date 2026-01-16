const trades = [];

export function recordTrade(symbol, data) {
  trades.push({
    symbol,
    time: Date.now(),
    ...data
  });

  console.log("📒 TRADE LOGGED:", symbol, data);
}

export function getTrades() {
  return trades;
}
