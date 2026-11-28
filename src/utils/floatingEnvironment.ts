type FrameListener = (state: {
  timeSec: number;
  pointerNormX: number;
  pointerNormY: number;
  scrollY: number;
  viewportHeight: number;
  viewportWidth: number;
}) => void;

const listeners = new Set<FrameListener>();

let targetPtrX = 0;
let targetPtrY = 0;
let smoothPtrX = 0;
let smoothPtrY = 0;
let smoothScrollY = 0;
let rafId: number | null = null;
let startMs: number | null = null;
let attached = false;

function handlePointerMove(event: PointerEvent) {
  const vw = window.innerWidth || 1;
  const vh = window.innerHeight || 1;
  targetPtrX = (event.clientX / vw) * 2 - 1;
  targetPtrY = (event.clientY / vh) * 2 - 1;
}

function handlePointerLeave() {
  targetPtrX = 0;
  targetPtrY = 0;
}

function tick(nowMs: number) {
  if (startMs === null) {
    startMs = nowMs;
  }

  // Smooth exponential easing (~60fps liquid inertia)
  smoothPtrX += (targetPtrX - smoothPtrX) * 0.085;
  smoothPtrY += (targetPtrY - smoothPtrY) * 0.085;

  const rawScrollY = window.scrollY || 0;
  smoothScrollY += (rawScrollY - smoothScrollY) * 0.14;

  const timeSec = (nowMs - startMs) / 1000;
  const viewportHeight = window.innerHeight || 900;
  const viewportWidth = window.innerWidth || 1440;

  listeners.forEach((listener) => {
    listener({
      timeSec,
      pointerNormX: smoothPtrX,
      pointerNormY: smoothPtrY,
      scrollY: smoothScrollY,
      viewportHeight,
      viewportWidth,
    });
  });

  if (listeners.size > 0) {
    rafId = window.requestAnimationFrame(tick);
  } else {
    rafId = null;
  }
}

function ensureAttached() {
  if (attached || typeof window === 'undefined') return;
  attached = true;
  smoothScrollY = window.scrollY || 0;
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
}

function detachIfUnused() {
  if (!attached || listeners.size > 0 || typeof window === 'undefined') return;
  attached = false;
  window.removeEventListener('pointermove', handlePointerMove);
  window.removeEventListener('pointerleave', handlePointerLeave);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  startMs = null;
}

export function subscribeFloatingFrame(listener: FrameListener): () => void {
  listeners.add(listener);
  ensureAttached();
  if (rafId === null && typeof window !== 'undefined') {
    rafId = window.requestAnimationFrame(tick);
  }
  return () => {
    listeners.delete(listener);
    detachIfUnused();
  };
}
