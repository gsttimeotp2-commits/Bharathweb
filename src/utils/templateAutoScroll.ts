export type AutoScrollPhase = 'pause-top' | 'scroll-down' | 'pause-bottom' | 'scroll-up';

export interface AutoScrollTiming {
  holdTopMs: number;
  holdBottomMs: number;
  scrollDownPxPerSec: number;
  scrollUpPxPerSec: number;
}

export interface AutoScrollState {
  phase: AutoScrollPhase;
  scrollTop: number;
  phaseElapsedMs: number;
}

export const CARD_VIRTUAL_CANVAS_WIDTH_PX = 480;
export const CARD_PREVIEW_VIEWPORT_HEIGHT_PX = 288;

export const CARD_AUTO_SCROLL_TIMING: AutoScrollTiming = {
  holdTopMs: 1000,
  holdBottomMs: 1300,
  scrollDownPxPerSec: 46,
  scrollUpPxPerSec: 280,
};

export const MODAL_AUTO_SCROLL_TIMING: AutoScrollTiming = {
  holdTopMs: 800,
  holdBottomMs: 1200,
  scrollDownPxPerSec: 78,
  scrollUpPxPerSec: 380,
};

export function createInitialAutoScrollState(): AutoScrollState {
  return {
    phase: 'pause-top',
    scrollTop: 0,
    phaseElapsedMs: 0,
  };
}

export function stepAutoScrollState(
  prev: AutoScrollState,
  dtMs: number,
  maxScroll: number,
  timing: AutoScrollTiming = CARD_AUTO_SCROLL_TIMING,
): AutoScrollState {
  if (maxScroll <= 1 || dtMs <= 0) {
    return {
      phase: 'pause-top',
      scrollTop: 0,
      phaseElapsedMs: 0,
    };
  }

  const safeDtMs = Math.min(dtMs, 100);
  const currentScroll = Math.max(0, Math.min(maxScroll, prev.scrollTop));

  switch (prev.phase) {
    case 'pause-top': {
      const nextElapsed = prev.phaseElapsedMs + safeDtMs;
      if (nextElapsed >= timing.holdTopMs) {
        return {
          phase: 'scroll-down',
          scrollTop: 0,
          phaseElapsedMs: 0,
        };
      }
      return {
        phase: 'pause-top',
        scrollTop: 0,
        phaseElapsedMs: nextElapsed,
      };
    }

    case 'scroll-down': {
      const deltaPx = (timing.scrollDownPxPerSec * safeDtMs) / 1000;
      const nextScroll = currentScroll + deltaPx;
      if (nextScroll >= maxScroll) {
        return {
          phase: 'pause-bottom',
          scrollTop: maxScroll,
          phaseElapsedMs: 0,
        };
      }
      return {
        phase: 'scroll-down',
        scrollTop: nextScroll,
        phaseElapsedMs: prev.phaseElapsedMs + safeDtMs,
      };
    }

    case 'pause-bottom': {
      const nextElapsed = prev.phaseElapsedMs + safeDtMs;
      if (nextElapsed >= timing.holdBottomMs) {
        return {
          phase: 'scroll-up',
          scrollTop: maxScroll,
          phaseElapsedMs: 0,
        };
      }
      return {
        phase: 'pause-bottom',
        scrollTop: maxScroll,
        phaseElapsedMs: nextElapsed,
      };
    }

    case 'scroll-up': {
      const deltaPx = (timing.scrollUpPxPerSec * safeDtMs) / 1000;
      const nextScroll = currentScroll - deltaPx;
      if (nextScroll <= 0) {
        return {
          phase: 'pause-top',
          scrollTop: 0,
          phaseElapsedMs: 0,
        };
      }
      return {
        phase: 'scroll-up',
        scrollTop: nextScroll,
        phaseElapsedMs: prev.phaseElapsedMs + safeDtMs,
      };
    }
  }
}

export function getAutoScrollProgress(scrollTop: number, maxScroll: number): number {
  if (maxScroll <= 0) return 0;
  return Math.max(0, Math.min(1, scrollTop / maxScroll));
}

export function computeScaledPreviewDimensions(
  containerWidth: number,
  virtualWidth: number = CARD_VIRTUAL_CANVAS_WIDTH_PX,
  rawContentHeight: number = 1200,
): { scale: number; scaledHeight: number } {
  const safeContainer = containerWidth > 40 ? containerWidth : 180;
  const safeVirtual = virtualWidth > 0 ? virtualWidth : CARD_VIRTUAL_CANVAS_WIDTH_PX;
  const scale = safeContainer / safeVirtual;
  const scaledHeight = Math.max(CARD_PREVIEW_VIEWPORT_HEIGHT_PX, Math.ceil(rawContentHeight * scale));
  return { scale, scaledHeight };
}
