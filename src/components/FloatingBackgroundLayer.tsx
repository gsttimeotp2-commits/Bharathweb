import { useEffect, useRef } from 'react';
import {
  BACKGROUND_FLOATING_SPECS,
  computeFloatingTransform,
  computeGlobalScrollOffset,
  formatTransformCss,
} from '../utils/floatingMotion';
import { subscribeFloatingFrame } from '../utils/floatingEnvironment';

interface FloatingBackgroundLayerProps {
  enabled: boolean;
}

const ELEMENT_VISUALS: Record<
  string,
  {
    wrapperClass: string;
    innerClass: string;
    innerStyle?: Record<string, string>;
    hasInnerRing?: boolean;
  }
> = {
  'bg-orb-amber-nw': {
    wrapperClass: '-left-28 top-[4%] h-[480px] w-[480px]',
    innerClass: 'h-full w-full rounded-full',
    innerStyle: {
      background:
        'radial-gradient(circle, rgba(245,158,11,0.18) 0%, rgba(250,204,21,0.08) 42%, transparent 70%)',
    },
  },
  'bg-orb-indigo-ne': {
    wrapperClass: '-right-24 top-[12%] h-[520px] w-[520px]',
    innerClass: 'h-full w-full rounded-full',
    innerStyle: {
      background:
        'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(56,189,248,0.09) 45%, transparent 72%)',
    },
  },
  'bg-orb-emerald-sw': {
    wrapperClass: '-left-24 top-[50%] h-[460px] w-[460px]',
    innerClass: 'h-full w-full rounded-full',
    innerStyle: {
      background:
        'radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(20,184,166,0.07) 44%, transparent 72%)',
    },
  },
  'bg-orb-violet-se': {
    wrapperClass: '-right-20 top-[66%] h-[500px] w-[500px]',
    innerClass: 'h-full w-full rounded-full',
    innerStyle: {
      background:
        'radial-gradient(circle, rgba(168,85,247,0.17) 0%, rgba(245,158,11,0.07) 45%, transparent 72%)',
    },
  },
  'bg-ring-left': {
    wrapperClass: 'left-[3%] top-[24%] hidden h-28 w-28 sm:block',
    innerClass:
      'h-full w-full rounded-full border border-white/[0.13] bg-gradient-to-br from-white/[0.05] via-transparent to-[#FACC15]/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_0_28px_rgba(250,204,21,0.08)]',
    hasInnerRing: true,
  },
  'bg-prism-right': {
    wrapperClass: 'right-[4%] top-[36%] hidden h-24 w-24 sm:block',
    innerClass:
      'h-full w-full rotate-12 rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#38BDF8]/[0.1] via-white/[0.03] to-transparent shadow-[inset_0_1px_1px_rgba(255,255,255,0.16),0_0_24px_rgba(56,189,248,0.1)]',
  },
  'bg-prism-lower-left': {
    wrapperClass: 'left-[5%] top-[74%] hidden h-20 w-20 sm:block',
    innerClass:
      'h-full w-full -rotate-12 rounded-2xl border border-[#FACC15]/25 bg-gradient-to-tr from-[#FACC15]/[0.1] via-white/[0.02] to-transparent shadow-[0_0_22px_rgba(250,204,21,0.1)]',
  },
  'bg-near-gold-glow': {
    wrapperClass: 'right-[7%] top-[20%] h-9 w-9 sm:h-12 sm:w-12',
    innerClass:
      'h-full w-full rounded-full border border-[#FDE047]/40 bg-gradient-to-br from-[#FACC15]/45 via-[#F59E0B]/18 to-transparent shadow-[0_0_24px_rgba(250,204,21,0.3)]',
  },
  'bg-near-cyan-ring': {
    wrapperClass: 'left-[7%] top-[44%] h-10 w-10 sm:h-14 sm:w-14',
    innerClass:
      'h-full w-full rounded-full border border-[#38BDF8]/40 bg-gradient-to-tr from-[#38BDF8]/22 to-white/[0.04] shadow-[0_0_22px_rgba(56,189,248,0.22)]',
  },
  'bg-near-amber-diamond': {
    wrapperClass: 'right-[8%] top-[58%] h-8 w-8 sm:h-11 sm:w-11',
    innerClass:
      'h-full w-full rotate-45 rounded-xl border border-[#A855F7]/40 bg-gradient-to-br from-[#A855F7]/28 via-[#FACC15]/12 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.24)]',
  },
};

export function FloatingBackgroundLayer({ enabled }: FloatingBackgroundLayerProps) {
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!enabled) {
      BACKGROUND_FLOATING_SPECS.forEach((spec) => {
        const el = itemRefs.current[spec.id];
        if (el) {
          el.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg)';
        }
      });
      return;
    }

    return subscribeFloatingFrame(({ timeSec, pointerNormX, pointerNormY, scrollY, viewportWidth }) => {
      const viewportScale = viewportWidth < 640 ? 0.52 : viewportWidth < 1024 ? 0.78 : 1;
      const globalScrollOffset = computeGlobalScrollOffset(scrollY);

      BACKGROUND_FLOATING_SPECS.forEach((spec) => {
        const el = itemRefs.current[spec.id];
        if (!el) return;
        const transform = computeFloatingTransform({
          timeSec,
          spec,
          pointerNormX,
          pointerNormY,
          scrollOffset: globalScrollOffset,
          enabled: true,
          viewportScale,
        });
        el.style.transform = formatTransformCss(transform);
      });
    });
  }, [enabled]);

  return (
    <div
      aria-hidden="true"
      data-testid="floating-background-layer"
      data-floating-motion={enabled ? 'active' : 'paused'}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {BACKGROUND_FLOATING_SPECS.map((spec) => {
        const visual = ELEMENT_VISUALS[spec.id];
        if (!visual) return null;

        return (
          <div
            key={spec.id}
            ref={(node) => {
              itemRefs.current[spec.id] = node;
            }}
            data-floating-id={spec.id}
            data-floating-depth={spec.tier}
            className={`pointer-events-none absolute will-change-transform ${visual.wrapperClass}`}
          >
            <div className={visual.innerClass} style={visual.innerStyle}>
              {visual.hasInnerRing && (
                <div className="m-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] rounded-full border border-white/[0.08]" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
