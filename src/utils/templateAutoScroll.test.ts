import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CARD_AUTO_SCROLL_TIMING,
  CARD_PREVIEW_VIEWPORT_HEIGHT_PX,
  computeScaledPreviewDimensions,
  createInitialAutoScrollState,
  getAutoScrollProgress,
  stepAutoScrollState,
} from './templateAutoScroll';

test('card preview viewport height supports tall showcase proportion', () => {
  assert.ok(CARD_PREVIEW_VIEWPORT_HEIGHT_PX >= 280);
});

test('auto-scroll transitions smoothly across pause-top, scroll-down, pause-bottom, scroll-up loop', () => {
  let state = createInitialAutoScrollState();
  const maxScroll = 240;

  // Holds at top before scrolling down
  for (let i = 0; i < 10; i++) {
    state = stepAutoScrollState(state, 90, maxScroll, CARD_AUTO_SCROLL_TIMING);
  }
  assert.equal(state.phase, 'pause-top');
  assert.equal(state.scrollTop, 0);

  // Advances into scroll-down once holdTopMs elapses
  state = stepAutoScrollState(state, 100, maxScroll, CARD_AUTO_SCROLL_TIMING);
  assert.equal(state.phase, 'scroll-down');

  // Reaches maxScroll and enters pause-bottom
  for (let i = 0; i < 80; i++) {
    state = stepAutoScrollState(state, 100, maxScroll, CARD_AUTO_SCROLL_TIMING);
    if (state.phase === 'pause-bottom') break;
  }
  assert.equal(state.phase, 'pause-bottom');
  assert.equal(state.scrollTop, maxScroll);

  // Holds at bottom, then rewinds cleanly back to pause-top
  for (let i = 0; i < 20; i++) {
    state = stepAutoScrollState(state, 100, maxScroll, CARD_AUTO_SCROLL_TIMING);
    if (state.phase === 'scroll-up') break;
  }
  assert.equal(state.phase, 'scroll-up');

  for (let i = 0; i < 30; i++) {
    state = stepAutoScrollState(state, 100, maxScroll, CARD_AUTO_SCROLL_TIMING);
    if (state.phase === 'pause-top') break;
  }
  assert.equal(state.phase, 'pause-top');
  assert.equal(state.scrollTop, 0);
});

test('stepAutoScrollState handles non-scrollable container safely', () => {
  const initial = createInitialAutoScrollState();
  const next = stepAutoScrollState(initial, 100, 0);
  assert.equal(next.phase, 'pause-top');
  assert.equal(next.scrollTop, 0);
});

test('computeScaledPreviewDimensions preserves aspect ratio and computes progress cleanly', () => {
  const dims = computeScaledPreviewDimensions(180, 480, 1280);
  assert.ok(Math.abs(dims.scale - 0.375) < 0.001);
  assert.equal(dims.scaledHeight, 480);

  assert.equal(getAutoScrollProgress(0, 280), 0);
  assert.equal(getAutoScrollProgress(140, 280), 0.5);
  assert.equal(getAutoScrollProgress(400, 280), 1);
});
