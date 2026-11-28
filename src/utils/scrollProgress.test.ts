import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LUXURY_GOLD_PALETTE,
  computeScrollProgress,
  computeSparkOpacity,
  stepSmoothProgress,
} from './scrollProgress';

test('LUXURY_GOLD_PALETTE includes brushed metallic gold stops', () => {
  assert.equal(LUXURY_GOLD_PALETTE.deepAmber, '#B8860B');
  assert.equal(LUXURY_GOLD_PALETTE.classicGold, '#D4AF37');
  assert.equal(LUXURY_GOLD_PALETTE.champagneGold, '#F9DF7B');
  assert.equal(LUXURY_GOLD_PALETTE.warmBronze, '#AA771C');
});

test('computeScrollProgress clamps accurately across top, mid, bottom, and non-scrollable pages', () => {
  assert.equal(computeScrollProgress(0, 2000, 900), 0);
  assert.equal(computeScrollProgress(550, 2000, 900), 0.5);
  assert.equal(computeScrollProgress(1100, 2000, 900), 1);
  assert.equal(computeScrollProgress(1500, 2000, 900), 1);
  assert.equal(computeScrollProgress(-40, 2000, 900), 0);
  assert.equal(computeScrollProgress(100, 900, 900), 0);
});

test('stepSmoothProgress interpolates smoothly and snaps at epsilon threshold', () => {
  const mid = stepSmoothProgress(0, 1, 16);
  assert.ok(mid > 0.2 && mid < 0.4);

  const snapped = stepSmoothProgress(0.9996, 1, 16);
  assert.equal(snapped, 1);
});

test('computeSparkOpacity hides spark at rest and illuminates smoothly once scrolling starts', () => {
  assert.equal(computeSparkOpacity(0), 0);
  assert.equal(computeSparkOpacity(0.002), 0);
  const ramp = computeSparkOpacity(0.011);
  assert.ok(ramp > 0.4 && ramp < 0.6);
  assert.equal(computeSparkOpacity(0.5), 1);
});
