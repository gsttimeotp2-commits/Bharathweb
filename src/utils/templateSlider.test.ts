import test from 'node:test';
import assert from 'node:assert/strict';
import { BUSINESS_TEMPLATES } from '../data/templatesData';
import {
  FAST_SLIDE_INTERVAL_MS,
  clampSlideIndex,
  formatSlidePosition,
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideAtmosphere,
} from './templateSlider';

test('fast slide interval is tuned for crisp 2.4s rotation', () => {
  assert.ok(FAST_SLIDE_INTERVAL_MS >= 1800 && FAST_SLIDE_INTERVAL_MS <= 3000);
});

test('getNextSlideIndex and getPrevSlideIndex wrap cleanly across all 10 templates', () => {
  assert.equal(getNextSlideIndex(0, 10), 1);
  assert.equal(getNextSlideIndex(9, 10), 0);
  assert.equal(getPrevSlideIndex(0, 10), 9);
  assert.equal(getPrevSlideIndex(4, 10), 3);
  assert.equal(clampSlideIndex(-1, 10), 9);
  assert.equal(clampSlideIndex(0, 0), 0);
});

test('formatSlidePosition formats zero-padded slide counter cleanly', () => {
  assert.equal(formatSlidePosition(0, 10), '01 / 10');
  assert.equal(formatSlidePosition(9, 10), '10 / 10');
  assert.equal(formatSlidePosition(1, 2), '02 / 02');
});

test('every template has a distinct rich slide atmosphere preset', () => {
  const stageGradients = new Set<string>();
  for (const tpl of BUSINESS_TEMPLATES) {
    const atmosphere = getSlideAtmosphere(tpl.id);
    assert.ok(atmosphere.stageGradient.length > 0);
    assert.ok(atmosphere.ctaGradient.includes('linear-gradient'));
    assert.ok(atmosphere.glowPrimary.startsWith('rgba('));
    stageGradients.add(atmosphere.stageGradient);
  }
  assert.equal(stageGradients.size, BUSINESS_TEMPLATES.length);
});
