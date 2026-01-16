import { resolveState } from "./state_machine.js";
import { computeConfidence } from "../logic/confidence_score.js";

export function runDecisionEngine(S) {
  const confidence = computeConfidence(S);

  const state = resolveState({
    price: S.price,
    oi: S.oi,
    funding: S.funding,
    oiDelta: S.oiDelta,
    confidence
  });

  let bias = "NEUTRAL";
  if (S.oiDelta > 0 && S.funding > 0) bias = "LONG";
  if (S.oiDelta < 0 && S.funding < 0) bias = "SHORT";

  // hanya SIGNAL yang boleh kirim alert entry
  if (state !== "SIGNAL") {
    return {
      state,
      confidence,
      bias,
      entryAllowed: false
    };
  }

  return {
    state,
    confidence,
    bias,
    entryAllowed: true
  };
}
