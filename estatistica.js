/**
 * Algoritmos de tratamento de dados do Sentinela (mineração de dados em tempo real).
 * Funções puras: rodam no navegador (index.html) e no Node (tests/).
 */

/**
 * Média Móvel Simples (SMA): y[n] = (x[n] + x[n-1] + ... + x[n-N+1]) / N.
 * Com menos de N amostras, faz a média do que houver.
 */
function calculateSMA(buffer, N) {
  if (!buffer.length || !(N >= 1)) return 0;
  const janela = buffer.slice(-Math.floor(N));
  return janela.reduce((acc, v) => acc + v, 0) / janela.length;
}

/** Quantil com interpolação linear (mesmo método padrão do NumPy e do R tipo 7). */
function quantile(sorted, q) {
  if (!sorted.length) return NaN;
  const pos = (sorted.length - 1) * q;
  const base = Math.floor(pos);
  const resto = pos - base;
  return sorted[base + 1] !== undefined ? sorted[base] + resto * (sorted[base + 1] - sorted[base]) : sorted[base];
}

/**
 * Anomalia por Z-Score: Z = (x - µ) / σ, comparando a nova leitura com as anteriores.
 * Precisa de pelo menos 5 amostras; série constante (σ = 0) não acusa anomalia.
 */
function detectZScoreAnomaly(value, buffer, threshold) {
  if (buffer.length < 5) return { isAnomaly: false, zScore: 0 };
  const mean = buffer.reduce((acc, v) => acc + v, 0) / buffer.length;
  const variance = buffer.reduce((acc, v) => acc + (v - mean) ** 2, 0) / buffer.length;
  const stdDev = Math.sqrt(variance);
  if (stdDev === 0) return { isAnomaly: false, zScore: 0 };
  const zScore = (value - mean) / stdDev;
  return { isAnomaly: Math.abs(zScore) > threshold, zScore };
}

/**
 * Anomalia por IQR (regra de Tukey): fora de [Q1 - 1,5·IQR, Q3 + 1,5·IQR].
 * Precisa de pelo menos 6 amostras. Devolve também um indicador parecido com o Z para exibir.
 */
function detectIQRAnomaly(value, buffer) {
  if (buffer.length < 6) return { isAnomaly: false, zScore: 0 };
  const sorted = [...buffer].sort((a, b) => a - b);
  const q1 = quantile(sorted, 0.25);
  const q3 = quantile(sorted, 0.75);
  const iqr = q3 - q1;
  const isAnomaly = value < q1 - 1.5 * iqr || value > q3 + 1.5 * iqr;
  const pseudoZ = iqr > 0 ? (value - (q1 + q3) / 2) / iqr : 0;
  return { isAnomaly, zScore: pseudoZ };
}

if (typeof module !== "undefined") {
  module.exports = { calculateSMA, quantile, detectZScoreAnomaly, detectIQRAnomaly };
}
