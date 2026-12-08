// js/engine.js

/**
 * Calcula la distribución exacta de probabilidad para obtener 0..targetCopies
 * en un número determinado de tiradas.
 */
export function calculateExactProbabilities({
  totalPulls,
  startPity,
  isGuaranteed,
  targetCopies,
  gameConfig
}) {
  const { hardPity, baseRate, softPityStart, softPityIncrement, winRate } = gameConfig;

  // Función de tasa de 5★/6★ según el pity actual (1-indexado)
  const getPullRate = (pity) => {
    if (pity >= hardPity) return 1.0;
    if (pity < softPityStart) return baseRate;
    const rate = baseRate + (pity - softPityStart + 1) * softPityIncrement;
    return Math.min(1.0, rate);
  };

  // Estado DP: dp[copies][guaranteed (0 o 1)][pity (0..hardPity-1)] = probabilidad
  let dp = Array.from({ length: targetCopies + 1 }, () =>
    Array.from({ length: 2 }, () => new Float64Array(hardPity))
  );

  dp[0][isGuaranteed ? 1 : 0][startPity] = 1.0;

  for (let pull = 0; pull < totalPulls; pull++) {
    const nextDp = Array.from({ length: targetCopies + 1 }, () =>
      Array.from({ length: 2 }, () => new Float64Array(hardPity))
    );

    for (let c = 0; c <= targetCopies; c++) {
      for (let g = 0; g <= 1; g++) {
        for (let p = 0; p < hardPity; p++) {
          const prob = dp[c][g][p];
          if (prob === 0) continue;

          const currentPity = p + 1;
          const rate5Star = getPullRate(currentPity);

          // 1. No sale rango máximo: sube el pity
          if (rate5Star < 1.0 && currentPity < hardPity) {
            nextDp[c][g][currentPity] += prob * (1 - rate5Star);
          }

          // 2. Sale rango máximo: se reinicia el pity a 0
          const effectiveWinRate = g === 1 ? 1.0 : winRate;

          // 2a. Gana el promocional (o estaba asegurado)
          const nextCopies = Math.min(targetCopies, c + 1);
          nextDp[nextCopies][0][0] += prob * rate5Star * effectiveWinRate;

          // 2b. Pierde el 50/50 (queda asegurado para el siguiente)
          if (g === 0) {
            nextDp[c][1][0] += prob * rate5Star * (1 - winRate);
          }
        }
      }
    }
    dp = nextDp;
  }

  // Sumar probabilidades por número de copias obtenidas
  const distribution = new Float64Array(targetCopies + 1);
  for (let c = 0; c <= targetCopies; c++) {
    for (let g = 0; g <= 1; g++) {
      for (let p = 0; p < hardPity; p++) {
        distribution[c] += dp[c][g][p];
      }
    }
  }

  // Probabilidad acumulada de obtener AL MENOS k copias (k = 1..targetCopies)
  const cumulativeAtLeast = {};
  let runningSum = 0;
  for (let c = targetCopies; c >= 1; c--) {
    runningSum += distribution[c];
    cumulativeAtLeast[c] = runningSum;
  }

  return {
    exactDistribution: Array.from(distribution),
    atLeast: cumulativeAtLeast
  };
}
