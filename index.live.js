import "dotenv/config";
import { startBinanceWS } from "./feeds/binance_ws.js";
import { startOIPolling } from "./feeds/binance_oi_poll.js";
import { startFundingPolling } from "./feeds/binance_funding.js";
import { resolvePortfolioState } from "./engine/portfolio_state.js";
import { runDecisionEngine } from "./logic/decision_engine.js";
import { resolveTCState } from "./engine/tc_state_machine.js";
import { pushState } from "./debugger/state_store.js";
import { sendTelegram } from "./utils/telegram.js";
import { PAIRS } from "./config/pairs.js";

const STATE = {};
const MEMORY = {};

for (const s of Object.keys(PAIRS)) {
  STATE[s] = {
    symbol: s,
    price: null,
    oi: null,
    funding: null,
    liquidation: {},
    equity: 1,
    state: "BUILD"
  };
}

function onEvent(symbol, data) {
  Object.assign(STATE[symbol], data);
}

startBinanceWS(PAIRS, onEvent);
startOIPolling(PAIRS, onEvent);
startFundingPolling(PAIRS, onEvent);

setInterval(() => {
  const portfolioState = resolvePortfolioState(STATE, MEMORY);

  for (const s in portfolioState) {
    const S = portfolioState[s];

    // cache last known price
    if (S.price) {
      S._lastPrice = S.price;
    }

    if (!S.price && S.markPrice) {
      S.price = S.markPrice;
    }

    if (!S.price && S._lastPrice) {
      S.price = S._lastPrice;
    }

    if (!S.price) continue;

    const signal = runDecisionEngine(S, MEMORY, portfolioState);

    if (signal) {
      pushState(s, S, signal);
      sendTelegram(
        `📊 ${s}\n` +
        `State: ${signal.state}\n` +
        `Confidence: ${signal.confidence.toFixed(2)}\n` +
        `Harvest: $${signal.harvest}`
      );
    }
  }
}, 3000);
  
