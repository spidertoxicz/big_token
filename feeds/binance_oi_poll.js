import fetch from "node-fetch";

const BASE = "https://fapi.binance.com";

export function startOIPolling(PAIRS, onEvent) {
  console.log("🚀 Starting OI polling...");

  setInterval(async () => {
    for (const symbol of Object.keys(PAIRS)) {
      try {
        const url = `${BASE}/fapi/v1/openInterest?symbol=${symbol}`;
        console.log("🔍 OI fetch:", url);

        const res = await fetch(url, {
          headers: { "User-Agent": "Mozilla/5.0" }
        });

        const data = await res.json();
        console.log("📊 OI", symbol, data.openInterest);

        onEvent(symbol, {
          oi: Number(data.openInterest)
        });
      } catch (e) {
        console.error("❌ OI error", symbol, e.message);
      }
    }
  }, 15000);
}
