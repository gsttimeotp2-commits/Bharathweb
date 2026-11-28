export const INITIAL_SKELETON_MS = 550;
export const TEMPLATE_SKELETON_COUNT = 10;
export const CASE_STUDY_SKELETON_COUNT = 3;

export function shouldShowInitialSkeleton(state: {
  isHydrated: boolean;
  hasInteracted: boolean;
}): boolean {
  return !state.isHydrated && !state.hasInteracted;
}
