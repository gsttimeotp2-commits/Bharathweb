import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CASE_STUDY_SKELETON_COUNT,
  INITIAL_SKELETON_MS,
  TEMPLATE_SKELETON_COUNT,
  shouldShowInitialSkeleton,
} from './loadingSkeleton';

test('initial skeleton constants match 10 templates and 3 case studies', () => {
  assert.equal(TEMPLATE_SKELETON_COUNT, 10);
  assert.equal(CASE_STUDY_SKELETON_COUNT, 3);
  assert.ok(INITIAL_SKELETON_MS >= 300 && INITIAL_SKELETON_MS <= 1000);
});

test('shouldShowInitialSkeleton shows skeletons only prior to hydration and user interaction', () => {
  assert.equal(shouldShowInitialSkeleton({ isHydrated: false, hasInteracted: false }), true);
  assert.equal(shouldShowInitialSkeleton({ isHydrated: true, hasInteracted: false }), false);
  assert.equal(shouldShowInitialSkeleton({ isHydrated: false, hasInteracted: true }), false);
  assert.equal(shouldShowInitialSkeleton({ isHydrated: true, hasInteracted: true }), false);
});
