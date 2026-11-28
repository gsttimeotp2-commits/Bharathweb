import { useEffect, useRef } from 'react';
import {
  LayoutGrid,
  MessageCircle,
  Rocket,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  SECTION_FLOATING_SPECS,
  computeFloatingTransform,
  computeSectionLocalScrollOffset,
  formatTransformCss,
  type FloatingSectionVariant,
} from '../utils/floatingMotion';
import { subscribeFloatingFrame } from '../utils/floatingEnvironment';

interface SectionFloatingAccentsProps {
  variant: FloatingSectionVariant;
  enabled: boolean;
  excludeIds?: string[];
}

function renderAccentContent(specId: string) {
  switch (specId) {
    case 'hero-far-orb':
      return (
        <div
          className="h-64 w-64 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(250,204,21,0.16) 0%, rgba(245,158,11,0.06) 45%, transparent 72%)',
          }}
        />
      );
    case 'hero-mid-ring':
      return (
        <div className="h-20 w-20 rounded-full border border-[#FACC15]/25 bg-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_0_24px_rgba(250,204,21,0.1)]" />
      );
    case 'hero-near-card-speed':
      return (
        <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/85 px-3 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.45),0_0_20px_rgba(250,204,21,0.12)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FACC15]/20 text-[#FACC15]">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-[10px] font-semibold tracking-wide text-slate-200 whitespace-nowrap">
            48h Go-Live
          </span>
        </div>
      );
    case 'hero-near-card-whatsapp':
      return (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-[#0C1917]/85 px-3 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.45),0_0_20px_rgba(16,185,129,0.14)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-[10px] font-semibold tracking-wide text-emerald-100 whitespace-nowrap">
            Direct Leads
          </span>
        </div>
      );

    case 'templates-far-orb':
      return (
        <div
          className="h-72 w-72 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.15) 0%, rgba(99,102,241,0.07) 45%, transparent 72%)',
          }}
        />
      );
    case 'templates-mid-prism':
      return (
        <div className="h-16 w-16 rotate-12 rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.06] to-transparent shadow-[0_0_24px_rgba(56,189,248,0.12)]" />
      );
    case 'templates-near-card-design':
      return (
        <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/85 px-3 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#38BDF8]/20 text-[#38BDF8]">
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-[10px] font-semibold text-slate-200 whitespace-nowrap">
            10 Live Themes
          </span>
        </div>
      );
    case 'templates-near-ring':
      return (
        <div className="h-10 w-10 rounded-full border border-[#FACC15]/35 bg-[#FACC15]/10 shadow-[0_0_20px_rgba(250,204,21,0.22)]" />
      );

    case 'capabilities-far-orb':
      return (
        <div
          className="h-68 w-68 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(16,185,129,0.14) 0%, rgba(250,204,21,0.06) 45%, transparent 72%)',
          }}
        />
      );
    case 'capabilities-mid-ring':
      return (
        <div className="h-18 w-18 rounded-full border border-emerald-400/25 bg-emerald-400/[0.05] shadow-[0_0_22px_rgba(16,185,129,0.12)]" />
      );
    case 'capabilities-near-card-growth':
      return (
        <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/85 px-3 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FACC15]/20 text-[#FACC15]">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-[10px] font-semibold text-slate-200 whitespace-nowrap">
            Local SEO Built-in
          </span>
        </div>
      );

    case 'cta-far-orb':
      return (
        <div
          className="h-72 w-72 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(250,204,21,0.16) 0%, rgba(168,85,247,0.09) 45%, transparent 72%)',
          }}
        />
      );
    case 'cta-mid-prism':
      return (
        <div className="h-14 w-14 -rotate-12 rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.06] shadow-[0_0_24px_rgba(250,204,21,0.14)]" />
      );
    case 'cta-near-card-launch':
      return (
        <div className="flex items-center gap-2 rounded-xl border border-[#FACC15]/30 bg-[#141724]/90 px-3 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.48),0_0_20px_rgba(250,204,21,0.15)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FACC15]/20 text-[#FACC15]">
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-[10px] font-semibold text-amber-100 whitespace-nowrap">
            Launch at ₹999
          </span>
        </div>
      );
    default:
      return (
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.05]">
          <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
        </div>
      );
  }
}

const POSITION_CLASSES: Record<string, string> = {
  // Hero outer margins & subtle corner shapes
  'hero-far-orb': 'left-[8%] top-6',
  'hero-mid-ring': 'right-8 top-6 sm:right-[10%]',
  'hero-near-card-speed': 'left-7 top-24 hidden min-[1400px]:flex',
  'hero-near-card-whatsapp': 'right-7 top-44 hidden min-[1400px]:flex',

  // Templates showcase margins
  'templates-far-orb': 'right-[6%] top-12',
  'templates-mid-prism': 'left-7 top-10 hidden sm:block',
  'templates-near-card-design': 'right-7 top-56 hidden min-[1400px]:flex',
  'templates-near-ring': 'left-8 bottom-12 hidden md:block',

  // Capabilities / Results margins
  'capabilities-far-orb': 'left-[6%] top-20',
  'capabilities-mid-ring': 'right-8 top-16 hidden sm:block',
  'capabilities-near-card-growth': 'right-7 top-36 hidden min-[1400px]:flex',

  // CTA BriefBuilder margins
  'cta-far-orb': 'right-[8%] bottom-8',
  'cta-mid-prism': 'left-7 top-14 hidden sm:block',
  'cta-near-card-launch': 'right-7 top-24 hidden min-[1400px]:flex',
};

export function SectionFloatingAccents({
  variant,
  enabled,
  excludeIds = [],
}: SectionFloatingAccentsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const specs = SECTION_FLOATING_SPECS[variant].filter(
    (spec) => !excludeIds.includes(spec.id)
  );

  useEffect(() => {
    if (!enabled) {
      specs.forEach((spec) => {
        const el = itemRefs.current[spec.id];
        if (el) {
          el.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg)';
        }
      });
      return;
    }

    return subscribeFloatingFrame(
      ({ timeSec, pointerNormX, pointerNormY, viewportHeight, viewportWidth }) => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        // Skip work if section is well outside viewport
        if (rect.bottom < -320 || rect.top > viewportHeight + 320) return;

        const scrollOffset = computeSectionLocalScrollOffset(
          rect.top,
          rect.height,
          viewportHeight
        );
        const viewportScale = viewportWidth < 640 ? 0.52 : viewportWidth < 1024 ? 0.78 : 1;

        specs.forEach((spec) => {
          const el = itemRefs.current[spec.id];
          if (!el) return;
          const transform = computeFloatingTransform({
            timeSec,
            spec,
            pointerNormX,
            pointerNormY,
            scrollOffset,
            enabled: true,
            viewportScale,
          });
          el.style.transform = formatTransformCss(transform);
        });
      }
    );
  }, [enabled, specs]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid={`section-floating-${variant}`}
      data-floating-motion={enabled ? 'active' : 'paused'}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {specs.map((spec) => (
        <div
          key={spec.id}
          ref={(node) => {
            itemRefs.current[spec.id] = node;
          }}
          data-floating-id={spec.id}
          data-floating-depth={spec.tier}
          className={`pointer-events-none absolute will-change-transform ${
            POSITION_CLASSES[spec.id] ?? 'left-4 top-8'
          }`}
        >
          {renderAccentContent(spec.id)}
        </div>
      ))}
    </div>
  );
}
