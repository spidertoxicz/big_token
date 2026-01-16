export function resolveState({ price, oi, funding, oiDelta, confidence }) {
  // default
  let state = "IDLE";

  // belum ada data
  if (!price || !oi) return state;

  // SETUP: ada tekanan tapi belum eksekusi
  if (
    Math.abs(oiDelta) > 0.03 &&        // OI naik/turun signifikan
    Math.abs(funding) > 0.0003         // funding berat satu sisi
  ) {
    state = "SETUP";
  }

  // SIGNAL: confidence cukup kuat
  if (
    state === "SETUP" &&
    confidence >= 0.65
  ) {
    state = "SIGNAL";
  }

  return state;
}
