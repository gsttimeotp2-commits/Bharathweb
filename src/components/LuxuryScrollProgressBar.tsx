import { useEffect, useRef } from 'react';
import {
  computeScrollProgress,
  computeSparkOpacity,
  stepSmoothProgress,
} from '../utils/scrollProgress';

interface LuxuryScrollProgressBarProps {
  enabled?: boolean;
}

export function LuxuryScrollProgressBar({
  enabled = true,
}: LuxuryScrollProgressBarProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === 'undefined') return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
    const isSmoothMode = enabled && !prefersReducedMotion;

    let rafId = 0;
    let lastTimestamp = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let lastAriaPercent = -1;

    const readTargetProgress = () => {
      const doc = document.documentElement;
      const scrollY = window.scrollY || doc.scrollTop || 0;
      const scrollHeight = Math.max(
        doc.scrollHeight,
        document.body ? document.body.scrollHeight : 0
      );
      const clientHeight = window.innerHeight || doc.clientHeight || 0;
      return computeScrollProgress(scrollY, scrollHeight, clientHeight);
    };

    const applyVisualState = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const viewportWidth =
        document.documentElement.clientWidth || window.innerWidth || 0;
      const tipX = clamped * viewportWidth;
      const sparkOpacity = computeSparkOpacity(clamped);

      root.style.setProperty('--scroll-progress', clamped.toFixed(5));
      root.style.setProperty('--scroll-tip-x', `${tipX.toFixed(2)}px`);
      root.style.setProperty('--scroll-spark-opacity', String(sparkOpacity));

      const roundedPercent = Math.round(clamped * 100);
      if (roundedPercent !== lastAriaPercent) {
        lastAriaPercent = roundedPercent;
        root.setAttribute('aria-valuenow', String(roundedPercent));
      }
    };

    const tick = (timestamp: number) => {
      rafId = 0;
      const deltaMs = lastTimestamp > 0 ? timestamp - lastTimestamp : 16;
      lastTimestamp = timestamp;

      if (!isSmoothMode) {
        currentProgress = targetProgress;
        applyVisualState(currentProgress);
        lastTimestamp = 0;
        return;
      }

      currentProgress = stepSmoothProgress(currentProgress, targetProgress, deltaMs);
      applyVisualState(currentProgress);

      if (Math.abs(targetProgress - currentProgress) >= 0.0005) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentProgress = targetProgress;
        applyVisualState(currentProgress);
        lastTimestamp = 0;
      }
    };

    const scheduleUpdate = () => {
      targetProgress = readTargetProgress();
      if (!isSmoothMode) {
        currentProgress = targetProgress;
        applyVisualState(currentProgress);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Initialize immediately on mount
    targetProgress = readTargetProgress();
    currentProgress = targetProgress;
    applyVisualState(currentProgress);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(() => {
        scheduleUpdate();
      });
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enabled]);

  return (
    <div
      ref={rootRef}
      data-testid="luxury-scroll-progress"
      data-reduced-motion={enabled ? 'false' : 'true'}
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="luxury-scroll-progress-root"
    >
      {/* Ambient golden under-glow scaled cleanly so clip-path never clips the bloom */}
      <div className="luxury-scroll-progress-glow" aria-hidden="true" />

      {/* Crisp metallic brushed-gold fill clipped without stretching the gradient */}
      <div className="luxury-scroll-progress-fill" aria-hidden="true">
        <div className="luxury-scroll-progress-shimmer" />
      </div>

      {/* Bright glowing leading-edge spark at the exact fill tip */}
      <div className="luxury-scroll-progress-spark" aria-hidden="true" />
    </div>
  );
}
