import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_ROTATING_CATEGORIES,
  HERO_STAGGER_DELAYS,
  ROTATING_CATEGORY_INTERVAL_MS,
  getNextRotatingCategoryIndex,
} from './heroTextMotion';

test('hero rotating categories match exact sequence and 2.5s interval', () => {
  assert.deepEqual([...HERO_ROTATING_CATEGORIES], [
    'a gym',
    'a café',
    'a gaming zone',
    'a salon',
    'a clinic',
    'any local shop',
  ]);
  assert.equal(ROTATING_CATEGORY_INTERVAL_MS, 2500);
});

test('getNextRotatingCategoryIndex cycles and wraps cleanly', () => {
  assert.equal(getNextRotatingCategoryIndex(0), 1);
  assert.equal(getNextRotatingCategoryIndex(4), 5);
  assert.equal(getNextRotatingCategoryIndex(5), 0);
  assert.equal(getNextRotatingCategoryIndex(0, 0), 0);
});

test('hero stagger delays progress sequentially in ~120ms steps', () => {
  assert.equal(HERO_STAGGER_DELAYS.badge, 0.1);
  assert.equal(HERO_STAGGER_DELAYS.headline, 0.22);
  assert.equal(HERO_STAGGER_DELAYS.subheadline, 0.34);
  assert.equal(HERO_STAGGER_DELAYS.ctas, 0.46);
  assert.equal(HERO_STAGGER_DELAYS.socialProof, 0.58);
});
