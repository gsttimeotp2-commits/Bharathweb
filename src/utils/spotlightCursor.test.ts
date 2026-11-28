import test from 'node:test';
import assert from 'node:assert/strict';
import {
  METALLIC_BORDER_RADIUS_PX,
  SHOCKWAVE_LIFETIME_MS,
  SPOTLIGHT_THEME,
  computeMetallicBorderMetrics,
  createShockwaveRipple,
  lerpPointer,
  pruneExpiredRipples,
} from './spotlightCursor';

test('lerpPointer advances smoothly toward target and snaps cleanly', () => {
  const step1 = lerpPointer({ x: 0, y: 0 }, { x: 100, y: 200 }, 0.25);
  assert.equal(step1.x, 25);
  assert.equal(step1.y, 50);

  const snapped = lerpPointer({ x: 99.98, y: 199.97 }, { x: 100, y: 200 }, 0.25);
  assert.equal(snapped.x, 100);
  assert.equal(snapped.y, 200);
});

test('computeMetallicBorderMetrics computes full intensity inside card and fades cleanly outside', () => {
  const rect = { left: 100, top: 200, width: 300, height: 400 };
  const inside = computeMetallicBorderMetrics(220, 350, rect);
  assert.equal(inside.localX, 120);
  assert.equal(inside.localY, 150);
  assert.equal(inside.distance, 0);
  assert.equal(inside.intensity, 1);

  const nearEdge = computeMetallicBorderMetrics(
    100 - METALLIC_BORDER_RADIUS_PX / 2,
    300,
    rect
  );
  assert.ok(nearEdge.intensity > 0.2 && nearEdge.intensity < 0.35);

  const farAway = computeMetallicBorderMetrics(1200, 1200, rect);
  assert.equal(farAway.intensity, 0);
});

test('createShockwaveRipple and pruneExpiredRipples track and expire click ripples cleanly', () => {
  const r1 = createShockwaveRipple(150, 250, 1, 1000);
  const r2 = createShockwaveRipple(400, 500, 2, 1400);

  const activeAt1600 = pruneExpiredRipples([r1, r2], 1600, SHOCKWAVE_LIFETIME_MS);
  assert.equal(activeAt1600.length, 2);

  const activeAt1800 = pruneExpiredRipples([r1, r2], 1800, SHOCKWAVE_LIFETIME_MS);
  assert.deepEqual(
    activeAt1800.map((r) => r.id),
    [2]
  );
});

test('SPOTLIGHT_THEME defines golden studio spotlight and metallic border colors', () => {
  assert.ok(SPOTLIGHT_THEME.primaryCore.includes('253, 224, 71'));
  assert.ok(SPOTLIGHT_THEME.metallicHighlight.includes('254, 240, 138'));
  assert.ok(SPOTLIGHT_THEME.shockwaveCore.includes('253, 224, 71'));
});
