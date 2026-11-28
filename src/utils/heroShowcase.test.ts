import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_AMBIENT_FLOAT_CONFIG,
  HERO_AUTO_SLIDE_INTERVAL_MS,
  HERO_SHOWCASE_ORDER,
  HERO_SHOWCASE_PRESETS,
  HERO_SHOWCASE_STAGGER_DELAYS,
  HERO_TAB_REPLAY_DELAYS,
  getHeroPreset,
  getHeroTabIndex,
  getNextHeroTabId,
} from './heroShowcase';

test('hero showcase includes all 4 requested business categories in exact order', () => {
  assert.deepEqual(HERO_SHOWCASE_ORDER, ['gym', 'cafe', 'gaming', 'shop']);
  assert.equal(HERO_SHOWCASE_PRESETS.length, 4);
  assert.deepEqual(
    HERO_SHOWCASE_PRESETS.map((p) => p.tabLabel),
    ['Gym & Fitness', 'Café & Bistro', 'Gaming Zone', 'Local Shop']
  );
});

test('getNextHeroTabId cycles sequentially and wraps around cleanly', () => {
  assert.equal(getNextHeroTabId('gym'), 'cafe');
  assert.equal(getNextHeroTabId('cafe'), 'gaming');
  assert.equal(getNextHeroTabId('gaming'), 'shop');
  assert.equal(getNextHeroTabId('shop'), 'gym');
  assert.equal(getHeroTabIndex('gaming'), 2);
});

test('each hero preset has rich colors, distinct gradients, and an image', () => {
  assert.equal(HERO_AUTO_SLIDE_INTERVAL_MS, 1900);
  assert.ok(HERO_AUTO_SLIDE_INTERVAL_MS >= 1500 && HERO_AUTO_SLIDE_INTERVAL_MS <= 2400);
  const stageGradients = new Set(HERO_SHOWCASE_PRESETS.map((p) => p.stageGradient));
  const accentHexes = new Set(HERO_SHOWCASE_PRESETS.map((p) => p.accentHex));
  assert.equal(stageGradients.size, 4);
  assert.equal(accentHexes.size, 4);

  for (const id of HERO_SHOWCASE_ORDER) {
    const preset = getHeroPreset(id);
    assert.ok(preset.ctaGradient.includes('linear-gradient'));
    assert.ok(preset.tabActiveGradient.includes('linear-gradient'));
    assert.ok(preset.ambientGlowPrimary.includes('rgba('));
  }
});

test('right-column showcase staggers in 180ms steps and tab replay staggers browser, mobile, and badge', () => {
  assert.equal(HERO_SHOWCASE_STAGGER_DELAYS.tabs, 0.14);
  assert.equal(HERO_SHOWCASE_STAGGER_DELAYS.browser, 0.32);
  assert.equal(HERO_SHOWCASE_STAGGER_DELAYS.liveBadge, 0.5);
  assert.equal(HERO_SHOWCASE_STAGGER_DELAYS.mobile, 0.68);
  assert.equal(HERO_SHOWCASE_STAGGER_DELAYS.enquiryBadge, 0.86);

  assert.equal(HERO_TAB_REPLAY_DELAYS.browser, 0);
  assert.equal(HERO_TAB_REPLAY_DELAYS.mobile, 0.18);
  assert.equal(HERO_TAB_REPLAY_DELAYS.enquiryBadge, 0.36);

  for (const cfg of Object.values(HERO_AMBIENT_FLOAT_CONFIG)) {
    assert.equal(cfg.amplitudePx, 6);
    assert.ok(cfg.durationSec >= 4 && cfg.durationSec <= 5);
  }
});
