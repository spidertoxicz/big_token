import { computeLiquidationHeatmap } from "./liquidation_heatmap.js";
import { computeLiquidationValue } from "./liquidation_value.js";
import { computeHardness } from "./liquidation_hardness.js";
import { updateTrailing } from "./liquidation_trailing.js";
import { computeConfidence } from "./confidence_score.js";
import { riskSizing } from "./risk_sizing.js";
import { rebalancePosition } from "./position_rebalancer.js";
import { resolveTCState } from "../engine/tc_state_machine.js";

// ===== MODE =====
const MODE = "BIGCAP";   // <-- FIXED

export function runDecisionEngine(S, memory, portfolioState) {

  // ===== LIQUIDATION MAP =====
  S.liquidation.heatmap = computeLiquidationHeatmap(S);
  S.liquidation.value   = computeLiquidationValue(S);
  S.liquidation.hardness = computeHardness(S);

  updateTrailing(S);

  // ===== MARKET STATE =====
  S.state = resolveTCState(S, memory);

  // ===== CONFIDENCE =====
  S.confidence = computeConfidence(S);

  // ===== BIGCAP THRESHOLD =====
  let threshold = 0.15;

  if (portfolioState === "DEFENSIVE") threshold += 0.05;
  if (portfolioState === "AGGRESSIVE") threshold -= 0.05;

  // ===== FILTER =====
  if (S.confidence < threshold) return null;

  // ===== RISK =====
  const baseRisk = riskSizing(S);
  const finalRisk = rebalancePosition(baseRisk, portfolioState);

  return {
    symbol: S.symbol,
    state: S.state,
    confidence: S.confidence,
    liq: Math.round(S.liquidation.value),
    hardness: Number(S.liquidation.hardness.toFixed(2)),
    risk: Number(finalRisk.toFixed(2))
  };
}
