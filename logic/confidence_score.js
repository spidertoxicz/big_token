export function computeConfidence(S) {
  let score = 0;

  // Guard
  if (!S.price || !S.oi || S.funding === undefined) {
    return 0;
  }

  const oiDelta = S.oiDelta || 0;
  const funding = S.funding || 0;
  const priceChange = S.priceChange || 0;

  /*
   1️⃣ OI DELTA (MAX 0.4)
   Big token = OI adalah raja
  */
  const absOi = Math.abs(oiDelta);

  if (absOi > 0.10) score += 0.4;
  else if (absOi > 0.07) score += 0.3;
  else if (absOi > 0.04) score += 0.2;
  else if (absOi > 0.02) score += 0.1;

  /*
   2️⃣ FUNDING BIAS (MAX 0.35)
   Funding ekstrim = tekanan satu sisi
  */
  const absFunding = Math.abs(funding);

  if (absFunding > 0.001) score += 0.35;
  else if (absFunding > 0.0007) score += 0.25;
  else if (absFunding > 0.0004) score += 0.15;
  else if (absFunding > 0.0002) score += 0.1;

  /*
   3️⃣ PRICE REACTION (MAX 0.25)
   OI naik tapi harga stagnan = tekanan
  */
  const absPrice = Math.abs(priceChange);

  if (absPrice < 0.002 && absOi > 0.05) score += 0.25;
  else if (absPrice < 0.004 && absOi > 0.03) score += 0.15;
  else if (absPrice < 0.006) score += 0.05;

  // Clamp biar rapi
  if (score > 1) score = 1;

  return Number(score.toFixed(2));
}
