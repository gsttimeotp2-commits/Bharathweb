import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_COPY_BLUR_CLEAR,
  HERO_COPY_BLUR_INITIAL,
  HERO_FLANK_CARDS,
  SECTION_STAGGER_TIMINGS,
  createBlurCardVariants,
  createStaggerContainerVariants,
  getHeroFlankOrderedDelays,
} from './staggerReveal';

test('hero flank preview cards alternate sides with strictly increasing one-by-one delays', () => {
  assert.equal(HERO_FLANK_CARDS.length, 6);
  const delays = getHeroFlankOrderedDelays();

  for (let i = 1; i < delays.length; i += 1) {
    assert.ok(
      delays[i] > delays[i - 1],
      `Expected delay[${i}] (${delays[i]}) > delay[${i - 1}] (${delays[i - 1]})`
    );
    assert.ok(delays[i] - delays[i - 1] >= 0.14, 'Stagger gap should be clearly perceptible');
  }

  const leftCount = HERO_FLANK_CARDS.filter((c) => c.side === 'left').length;
  const rightCount = HERO_FLANK_CARDS.filter((c) => c.side === 'right').length;
  assert.equal(leftCount, 3);
  assert.equal(rightCount, 3);
});

test('createStaggerContainerVariants sets unmistakable one-by-one stagger timings', () => {
  const container = createStaggerContainerVariants(SECTION_STAGGER_TIMINGS.templatesSec, 0.08);
  const visible = container.visible as {
    transition: { staggerChildren: number; delayChildren: number };
  };
  assert.equal(visible.transition.staggerChildren, 0.12);
  assert.equal(visible.transition.delayChildren, 0.08);
  assert.ok(SECTION_STAGGER_TIMINGS.processSec >= 0.14);
  assert.ok(SECTION_STAGGER_TIMINGS.caseStudiesSec >= 0.14);
});

test('createBlurCardVariants transitions from blurred/scaled to crisp and honors reduced motion', () => {
  const normal = createBlurCardVariants({
    reducedMotion: false,
    yPx: 30,
    scaleFrom: 0.92,
    blurPx: 6,
  });
  assert.deepEqual(normal.hidden, {
    opacity: 0,
    y: 30,
    scale: 0.92,
    filter: 'blur(6px)',
  });
  assert.equal((normal.visible as { opacity: number }).opacity, 1);
  assert.equal((normal.visible as { scale: number }).scale, 1);
  assert.equal((normal.visible as { filter: string }).filter, HERO_COPY_BLUR_CLEAR);

  const reduced = createBlurCardVariants({ reducedMotion: true });
  assert.equal((reduced.hidden as { opacity: number }).opacity, 1);
  assert.equal((reduced.hidden as { filter: string }).filter, HERO_COPY_BLUR_CLEAR);
  assert.equal(HERO_COPY_BLUR_INITIAL, 'blur(8px)');
});
