const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculateSMA, quantile, detectZScoreAnomaly, detectIQRAnomaly } = require("../estatistica.js");

test("média móvel usa só as últimas N amostras", () => {
  assert.equal(calculateSMA([1, 2, 3, 4, 5], 2), 4.5);
  assert.equal(calculateSMA([10], 5), 10);
  assert.equal(calculateSMA([], 5), 0);
});

test("quantil interpolado igual ao NumPy", () => {
  const x = [1, 2, 3, 4];
  assert.equal(quantile(x, 0.25), 1.75);   // numpy.quantile([1,2,3,4], .25) == 1.75
  assert.equal(quantile(x, 0.75), 3.25);
  assert.equal(quantile([7], 0.5), 7);
});

test("z-score acusa pico e ignora série constante ou curta", () => {
  const base = [25, 25.2, 24.8, 25.1, 24.9, 25, 25.1, 24.9];
  assert.equal(detectZScoreAnomaly(31, base, 2.5).isAnomaly, true);
  assert.equal(detectZScoreAnomaly(25.1, base, 2.5).isAnomaly, false);
  assert.deepEqual(detectZScoreAnomaly(99, [25, 25, 25, 25, 25], 2.5), { isAnomaly: false, zScore: 0 });
  assert.equal(detectZScoreAnomaly(99, [25, 26], 2.5).isAnomaly, false);
});

test("IQR acusa valor fora das cercas de Tukey", () => {
  const base = [20, 21, 22, 23, 24, 25, 26];
  assert.equal(detectIQRAnomaly(40, base).isAnomaly, true);
  assert.equal(detectIQRAnomaly(5, base).isAnomaly, true);
  assert.equal(detectIQRAnomaly(23, base).isAnomaly, false);
  assert.equal(detectIQRAnomaly(40, [1, 2, 3]).isAnomaly, false);
});
