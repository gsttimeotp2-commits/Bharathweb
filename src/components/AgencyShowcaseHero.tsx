import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, ChevronUp, Pause, Play } from 'lucide-react';
import { AgencyHeroThreeScene } from './AgencyHeroThreeScene';
import {
  AGENCY_HERO_TIMINGS,
  STUDIO_CAMERA_PRESETS,
  STUDIO_THEME_PRESETS,
  type StudioCameraPresetId,
  type StudioThemePresetId,
} from '../utils/agencyHeroSceneConfig';

interface AgencyShowcaseHeroProps {
  onStartProject: () => void;
}

export function AgencyShowcaseHero({ onStartProject }: AgencyShowcaseHeroProps) {
  const [isDesignHovered, setIsDesignHovered] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<StudioCameraPresetId>('hero');
  const [themePreset, setThemePreset] = useState<StudioThemePresetId>('amber');
  const [isDockCollapsed, setIsDockCollapsed] = useState(false);
  const [isScenePaused, setIsScenePaused] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'h' || event.key === 'H') {
        setIsDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      aria-label="Web design agency equation hero"
      data-testid="agency-showcase-hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0D0D0F] pb-24 pt-12 text-[#F5F5F7]"
    >
      {/* Full-Bleed Three.js Studio Sculpture Canvas */}
      <AgencyHeroThreeScene
        cameraPreset={cameraPreset}
        themePreset={themePreset}
        isDesignHovered={isDesignHovered}
        isPaused={isScenePaused}
      />

      {/* Subtle Ambient Radial Glows (#0D0D0F base + warm orange & magenta blooms) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 22% 46%, rgba(255, 140, 0, 0.11) 0%, rgba(217, 70, 239, 0.06) 32%, transparent 62%), radial-gradient(circle at 76% 42%, rgba(217, 70, 239, 0.08) 0%, rgba(255, 140, 0, 0.05) 38%, transparent 70%)',
        }}
      />

      {/* Left-Aligned Handwritten Equation Typography + Magenta Accent + Minimal CTA */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl text-left">
          <h1
            className="select-none space-y-2 sm:space-y-4"
            style={{ fontFamily: 'var(--font-hand)' }}
          >
            {/* Line 1: "Your Idea" */}
            <motion.span
              data-testid="agency-line-idea"
              initial={{ opacity: 0, x: -56 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: AGENCY_HERO_TIMINGS.slideDurationSec,
                delay: AGENCY_HERO_TIMINGS.ideaDelaySec,
                ease: 'easeOut',
              }}
              className="block text-5xl font-bold leading-[1.04] tracking-tight text-[#F5F5F7] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
            >
              Your Idea
            </motion.span>

            {/* Line 2 (indented right): "+ Our Design" */}
            <motion.span
              data-testid="agency-line-design"
              initial={{ opacity: 0, x: -56 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: AGENCY_HERO_TIMINGS.slideDurationSec,
                delay: AGENCY_HERO_TIMINGS.designDelaySec,
                ease: 'easeOut',
              }}
              onMouseEnter={() => setIsDesignHovered(true)}
              onMouseLeave={() => setIsDesignHovered(false)}
              className="agency-design-glow block w-fit cursor-default pl-6 text-5xl font-bold leading-[1.04] tracking-tight sm:pl-12 sm:text-6xl md:pl-16 md:text-7xl lg:text-[5.25rem]"
            >
              + Our Design
            </motion.span>

            {/* Line 3: "= Your Website" */}
            <motion.span
              data-testid="agency-line-website"
              initial={{ opacity: 0, x: -56 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: AGENCY_HERO_TIMINGS.slideDurationSec,
                delay: AGENCY_HERO_TIMINGS.websiteDelaySec,
                ease: 'easeOut',
              }}
              className="block text-5xl font-bold leading-[1.04] tracking-tight text-[#F5F5F7] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
            >
              = Your Website
            </motion.span>
          </h1>

          {/* Glowing Neon Magenta/Purple Horizontal Accent Bar (draws left -> right after text settles) */}
          <div className="mt-5 max-w-[260px] sm:mt-7 sm:max-w-[360px] md:max-w-[430px]">
            <motion.div
              data-testid="agency-magenta-underline"
              initial={{ scaleX: 0, opacity: 0.4 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                duration: AGENCY_HERO_TIMINGS.underlineDurationSec,
                delay: AGENCY_HERO_TIMINGS.underlineDelaySec,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: 'left center' }}
              className="agency-magenta-bar h-1.5 w-full rounded-full sm:h-2"
            />
          </div>

          {/* Sleek Minimal "Start Your Project" CTA Button (fades in last) */}
          <motion.div
            data-testid="agency-cta-wrapper"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: AGENCY_HERO_TIMINGS.ctaDurationSec,
              delay: AGENCY_HERO_TIMINGS.ctaDelaySec,
              ease: 'easeOut',
            }}
            className="mt-8 sm:mt-10"
          >
            <button
              type="button"
              data-testid="agency-start-project-cta"
              onClick={onStartProject}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#F5F5F7]/20 bg-[#15151A]/95 px-6 py-3 text-sm font-semibold tracking-wide text-[#F5F5F7] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF8C00]/70 hover:text-white hover:shadow-[0_12px_36px_rgba(255,140,0,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D946EF]"
            >
              <span>Start Your Project</span>
              <ArrowRight
                className="h-4 w-4 text-[#FF8C00] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Compact Collapsible Bottom Control Dock for the 3D Scene (solid rgba, zero backdrop-blur) */}
      <div
        data-testid="agency-three-dock"
        className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex flex-col items-center px-4"
      >
        <button
          type="button"
          data-testid="agency-dock-toggle"
          aria-expanded={!isDockCollapsed}
          onClick={() => setIsDockCollapsed((prev) => !prev)}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#121217]/92 px-3 py-1 text-[11px] font-medium text-[#D1D5DB] transition-colors hover:text-white"
        >
          {isDockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5 text-[#FF8C00]" aria-hidden="true" />
              <span>Show 3D Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5 text-[#FF8C00]" aria-hidden="true" />
              <span>Hide 3D Controls</span>
            </>
          )}
        </button>

        {!isDockCollapsed && (
          <div
            role="region"
            aria-label="3D Studio Sculpture Controls"
            className="pointer-events-auto flex max-w-[min(680px,94vw)] flex-wrap items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121217]/92 px-3 py-2 text-xs shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center gap-1" role="group" aria-label="Camera views">
              {(Object.keys(STUDIO_CAMERA_PRESETS) as StudioCameraPresetId[]).map((presetKey) => {
                const preset = STUDIO_CAMERA_PRESETS[presetKey];
                const active = cameraPreset === presetKey;
                return (
                  <button
                    key={presetKey}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCameraPreset(presetKey)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-[#FF8C00]/20 text-[#FFB35C] ring-1 ring-[#FF8C00]/60'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

            <div className="flex items-center gap-1" role="group" aria-label="Lighting finish">
              {(Object.keys(STUDIO_THEME_PRESETS) as StudioThemePresetId[]).map((themeKey) => {
                const preset = STUDIO_THEME_PRESETS[themeKey];
                const active = themePreset === themeKey;
                return (
                  <button
                    key={themeKey}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setThemePreset(themeKey)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-[#D946EF]/20 text-[#F5D0FE] ring-1 ring-[#D946EF]/60'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: themeKey === 'amber' ? '#FF8C00' : '#D946EF',
                      }}
                    />
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

            <button
              type="button"
              data-testid="agency-three-motion-toggle"
              aria-pressed={!isScenePaused}
              onClick={() => setIsScenePaused((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:bg-white/10"
            >
              {isScenePaused ? (
                <>
                  <Play className="h-3 w-3 text-[#FF8C00]" aria-hidden="true" />
                  <span>Resume 3D</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-[#FF8C00]" aria-hidden="true" />
                  <span>Pause 3D</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
