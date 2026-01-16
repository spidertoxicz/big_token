import fetch from "node-fetch";

const BASE = "https://fapi.binance.com";

export function startFundingPolling(PAIRS, onEvent) {
  console.log("🚀 Starting funding polling...");

  setInterval(async () => {
    for (const symbol of Object.keys(PAIRS)) {
      try {
        const url = `${BASE}/fapi/v1/premiumIndex?symbol=${symbol}`;
        console.log("💰 Funding fetch:", url);

        const res = await fetch(url);
        const data = await res.json();

        console.log("💸 Funding", symbol, data.lastFundingRate);

        onEvent(symbol, {
          funding: Number(data.lastFundingRate),
          markPrice: Number(data.markPrice)
        });
      } catch (e) {
        console.error("❌ Funding error", symbol, e.message);
      }
    }
  }, 20000);
}
