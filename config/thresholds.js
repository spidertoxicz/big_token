export function getThreshold(S) {
  // default base
  let threshold = 0.65;

  // Guard
  if (!S || S.funding === undefined) {
    return threshold;
  }

  const absFunding = Math.abs(S.funding);

  /*
   1️⃣ Funding ekstrem → lebih permisif
   Karena imbalance sudah jelas
  */
  if (absFunding > 0.001) {
    threshold = 0.60;
  }

  /*
   2️⃣ BTC sebagai leader → lebih ketat
   Jangan asal follow
  */
  if (S.symbol === "BTCUSDT") {
    threshold = Math.max(threshold, 0.70);
  }

  /*
   3️⃣ Confidence floor (safety net)
  */
  if (threshold < 0.60) threshold = 0.60;
  if (threshold > 0.75) threshold = 0.75;

  return threshold;
}
