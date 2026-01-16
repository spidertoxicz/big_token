import WebSocket from "ws";

export function startBinanceWS(PAIRS, onEvent) {
  console.log("🚀 Starting Binance WS...");

  for (const symbol of Object.keys(PAIRS)) {
    connectSymbol(symbol, onEvent);
  }
}

function connectSymbol(symbol, onEvent) {
  const s = symbol.toLowerCase();
  const url = `wss://fstream.binance.com/ws/${s}@aggTrade`;

  console.log("🔌 Connecting WS:", url);

  const ws = new WebSocket(url);

  ws.on("open", () => {
    console.log("🟢 WS connected:", symbol);
  });

  ws.on("message", msg => {
    const data = JSON.parse(msg);
    console.log("📈 WS trade:", symbol, data.p, data.q);

    onEvent(symbol, {
      price: Number(data.p),
      trade: {
        side: data.m ? "SELL" : "BUY",
        qty: Number(data.q)
      }
    });
  });

  ws.on("close", () => {
    console.log("🔴 WS closed:", symbol, "reconnecting...");
    setTimeout(() => connectSymbol(symbol, onEvent), 2000);
  });

  ws.on("error", err => {
    console.error("❌ WS error", symbol, err.message);
  });
}
