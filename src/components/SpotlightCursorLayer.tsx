import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  SHOCKWAVE_LIFETIME_MS,
  SPOTLIGHT_LERP_FACTOR,
  computeFrameLerpFactor,
  computeMetallicBorderMetrics,
  createShockwaveRipple,
  isInteractiveTarget,
  lerpPointer,
  pruneExpiredRipples,
  type ShockwaveRipple,
  type SpotlightPoint,
} from '../utils/spotlightCursor';

interface SpotlightCursorLayerProps {
  enabled?: boolean;
}

export function SpotlightCursorLayer({ enabled = true }: SpotlightCursorLayerProps) {
  const [isPointerDevice, setIsPointerDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });
  const [hasMoved, setHasMoved] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [ripples, setRipples] = useState<ShockwaveRipple[]>([]);

  const targetRef = useRef<SpotlightPoint>({ x: -1000, y: -1000 });
  const currentRef = useRef<SpotlightPoint>({ x: -1000, y: -1000 });
  const activeRef = useRef(false);
  const interactiveRef = useRef(false);
  const needsCardUpdateRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);
  const rippleCounterRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onMediaChange = (event: MediaQueryListEvent) => {
      setIsPointerDevice(event.matches);
    };
    mq.addEventListener('change', onMediaChange);
    return () => mq.removeEventListener('change', onMediaChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled || !isPointerDevice) {
      root.style.setProperty('--spotlight-active', '0');
      setHasMoved(false);
      setIsInteractive(false);
      return;
    }

    const updateCards = (cx: number, cy: number) => {
      const cards = document.querySelectorAll<HTMLElement>('[data-spotlight-card="true"]');
      for (let i = 0; i < cards.length; i += 1) {
        const card = cards[i];
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -380 || rect.top > window.innerHeight + 380) {
          if (card.style.getPropertyValue('--card-glow') !== '0') {
            card.style.setProperty('--card-glow', '0');
          }
          continue;
        }
        const metrics = computeMetallicBorderMetrics(cx, cy, rect);
        card.style.setProperty('--card-x', `${metrics.localX.toFixed(1)}px`);
        card.style.setProperty('--card-y', `${metrics.localY.toFixed(1)}px`);
        card.style.setProperty('--card-glow', String(metrics.intensity));
      }
    };

    const tick = (timestamp: number) => {
      const dt = lastFrameTimeRef.current > 0 ? timestamp - lastFrameTimeRef.current : 16;
      lastFrameTimeRef.current = timestamp;
      const factor = computeFrameLerpFactor(dt, SPOTLIGHT_LERP_FACTOR);
      const next = lerpPointer(currentRef.current, targetRef.current, factor);
      const changed =
        next.x !== currentRef.current.x ||
        next.y !== currentRef.current.y ||
        needsCardUpdateRef.current;

      currentRef.current = next;

      if (activeRef.current && changed) {
        root.style.setProperty('--mouse-x', `${next.x.toFixed(1)}px`);
        root.style.setProperty('--mouse-y', `${next.y.toFixed(1)}px`);
        root.style.setProperty('--spotlight-active', '1');
        updateCards(next.x, next.y);
        needsCardUpdateRef.current = false;
      }

      const settled =
        next.x === targetRef.current.x && next.y === targetRef.current.y;

      if (!settled && activeRef.current) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        rafIdRef.current = null;
        lastFrameTimeRef.current = 0;
      }
    };

    const scheduleFrame = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const syncInteractive = (target: EventTarget | null) => {
      const nextInteractive = isInteractiveTarget(target);
      if (nextInteractive !== interactiveRef.current) {
        interactiveRef.current = nextInteractive;
        setIsInteractive(nextInteractive);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetRef.current = { x: event.clientX, y: event.clientY };
      if (!activeRef.current) {
        currentRef.current = { x: event.clientX, y: event.clientY };
        activeRef.current = true;
        setHasMoved(true);
        needsCardUpdateRef.current = true;
      }
      syncInteractive(event.target);
      scheduleFrame();
    };

    const handleScroll = () => {
      if (!activeRef.current) return;
      needsCardUpdateRef.current = true;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      activeRef.current = false;
      interactiveRef.current = false;
      setHasMoved(false);
      setIsInteractive(false);
      root.style.setProperty('--spotlight-active', '0');
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetRef.current = { x: event.clientX, y: event.clientY };
      currentRef.current = { x: event.clientX, y: event.clientY };
      if (!activeRef.current) {
        activeRef.current = true;
        setHasMoved(true);
      }
      needsCardUpdateRef.current = true;
      scheduleFrame();

      const now = Date.now();
      rippleCounterRef.current += 1;
      const nextRipple = createShockwaveRipple(
        event.clientX,
        event.clientY,
        rippleCounterRef.current,
        now
      );

      setRipples((prev) => [
        ...pruneExpiredRipples(prev, now, SHOCKWAVE_LIFETIME_MS).slice(-6),
        nextRipple,
      ]);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true, capture: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      window.removeEventListener('pointermove', handlePointerMove, { capture: true });
      window.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      root.style.setProperty('--spotlight-active', '0');
    };
  }, [enabled, isPointerDevice]);

  useEffect(() => {
    if (ripples.length === 0) return;
    const timer = window.setTimeout(() => {
      setRipples((prev) => pruneExpiredRipples(prev, Date.now(), SHOCKWAVE_LIFETIME_MS));
    }, SHOCKWAVE_LIFETIME_MS + 40);
    return () => window.clearTimeout(timer);
  }, [ripples]);

  if (!enabled || !isPointerDevice) {
    return null;
  }

  return (
    <>
      {/* 1. Hidden Architectural Grid + Diamond Micro-Texture Illuminated Above Section Surfaces */}
      <div
        aria-hidden="true"
        data-testid="spotlight-grid-overlay"
        className={`spotlight-grid-reveal pointer-events-none fixed inset-0 z-[35] transition-opacity duration-300 ${
          hasMoved ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 2. Smooth Additive Studio Radial Light Source (--mouse-x, --mouse-y) */}
      <div
        aria-hidden="true"
        data-testid="spotlight-beam-overlay"
        className={`spotlight-beam-overlay pointer-events-none fixed inset-0 z-[36] transition-opacity duration-300 ${
          hasMoved ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 3. Dual-Ring Expanding Click Shockwave Ripples */}
      <div
        aria-hidden="true"
        data-testid="spotlight-ripples-layer"
        className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden"
      >
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            data-testid="spotlight-shockwave-ring"
            style={{
              left: `${ripple.x}px`,
              top: `${ripple.y}px`,
            }}
            className="spotlight-shockwave"
          >
            <span className="spotlight-shockwave-inner" />
          </span>
        ))}
      </div>

      {/* 4. Interactive Frosted-Glass Pill Morph + mix-blend-mode: difference Cursor Follower */}
      <div
        aria-hidden="true"
        data-testid="spotlight-cursor-follower"
        data-cursor-mode={isInteractive ? 'interactive' : 'default'}
        className={`spotlight-cursor-follower ${
          hasMoved ? 'is-visible' : ''
        } ${isInteractive ? 'is-interactive' : ''}`}
      >
        <motion.span
          initial={false}
          animate={{
            width: isInteractive ? 86 : 26,
            height: isInteractive ? 40 : 26,
            scale: isInteractive ? 1.14 : 1,
            backgroundColor: isInteractive
              ? 'rgba(255, 255, 255, 0.94)'
              : 'rgba(253, 224, 71, 0.14)',
            borderColor: isInteractive
              ? 'rgba(255, 255, 255, 1)'
              : 'rgba(250, 204, 21, 0.85)',
          }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={`spotlight-cursor-pill ${
            isInteractive ? 'is-interactive' : ''
          }`}
        >
          <span className="spotlight-cursor-core" />
        </motion.span>
      </div>
    </>
  );
}
