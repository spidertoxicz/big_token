export function passHarvestFilter(S) {
  const h = S.harvest || 0;
  const c = S.confidence || 0;

  if (h < 150_000) return false;        // dulu 300k
  if (h < 500_000 && c < 0.6) return false;

  return true;
}
