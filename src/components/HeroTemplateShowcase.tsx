import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Clock,
  Coffee,
  Dumbbell,
  Gamepad2,
  Lock,
  MapPin,
  Store,
  Zap,
} from 'lucide-react';
import tplGymFloorImg from '../assets/images/tpl_gym_floor_1795619396283.jpg';
import tplCafeBrewImg from '../assets/images/tpl_cafe_brew_1795619397127.jpg';
import tplEsportsArenaImg from '../assets/images/tpl_esports_arena_1795619397378.jpg';
import tplSilkBoutiqueImg from '../assets/images/tpl_silk_boutique_1795619397900.jpg';
import {
  HERO_AMBIENT_FLOAT_CONFIG,
  HERO_AUTO_SLIDE_INTERVAL_MS,
  HERO_SHOWCASE_EASE,
  HERO_SHOWCASE_PRESETS,
  HERO_SHOWCASE_STAGGER_DELAYS,
  HERO_TAB_REPLAY_DELAYS,
  getHeroPreset,
  getNextHeroTabId,
  type HeroShowcaseTabId,
} from '../utils/heroShowcase';

const HERO_IMAGES: Record<HeroShowcaseTabId, { src: string; alt: string }> = {
  gym: { src: tplGymFloorImg, alt: 'FitZone Club modern gym training floor' },
  cafe: { src: tplCafeBrewImg, alt: 'Chai and Crust artisan coffee bar' },
  gaming: { src: tplEsportsArenaImg, alt: 'PixelArena esports gaming rigs' },
  shop: { src: tplSilkBoutiqueImg, alt: 'Vastra Studio handloom silk boutique' },
};

function PresetIcon({ id, color }: { id: HeroShowcaseTabId; color: string }) {
  const style = { color };
  switch (id) {
    case 'gym':
      return <Dumbbell className="h-4 w-4" style={style} aria-hidden="true" />;
    case 'cafe':
      return <Coffee className="h-4 w-4" style={style} aria-hidden="true" />;
    case 'gaming':
      return <Gamepad2 className="h-4 w-4" style={style} aria-hidden="true" />;
    case 'shop':
      return <Store className="h-4 w-4" style={style} aria-hidden="true" />;
  }
}

function WhatsAppMicroIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.03L2 22l5.09-1.33a9.98 9.98 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2Zm5.83 14.18c-.25.7-1.44 1.34-2 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

interface HeroTemplateShowcaseProps {
  motionEnabled?: boolean;
}

export function HeroTemplateShowcase({ motionEnabled = true }: HeroTemplateShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const animateMotion = motionEnabled && !shouldReduceMotion;
  const [activeTabId, setActiveTabId] = useState<HeroShowcaseTabId>('gym');
  const [replayCount, setReplayCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleSelectTab = (tabId: HeroShowcaseTabId) => {
    setActiveTabId(tabId);
    setReplayCount((prev) => prev + 1);
  };

  useEffect(() => {
    if (isPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveTabId((prev) => getNextHeroTabId(prev));
      setReplayCount((prev) => prev + 1);
    }, HERO_AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeTabId, replayCount]);

  const active = getHeroPreset(activeTabId);
  const heroPhoto = HERO_IMAGES[active.id];
  const isTabReplay = replayCount > 0;

  return (
    <div
      data-testid="hero-template-showcase"
      data-active-tab={active.id}
      data-replay-count={replayCount}
      data-paused={isPaused ? 'true' : 'false'}
      className="relative"
    >
      {/* Dynamic Rich Ambient Aura Glow Behind Stage */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 30% 35%, ${active.ambientGlowPrimary}, transparent 60%), radial-gradient(circle at 82% 72%, ${active.ambientGlowSecondary}, transparent 58%)`,
        }}
        className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl blur-2xl transition-all duration-300"
      />

      {/* 1. Category Switcher Tabs (Right-column stagger step 1) */}
      <motion.div
        role="tablist"
        aria-label="Preview business category websites"
        data-testid="hero-showcase-tabs"
        initial={animateMotion ? { opacity: 0, y: 20, scale: 0.96 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.46,
          delay: HERO_SHOWCASE_STAGGER_DELAYS.tabs,
          ease: HERO_SHOWCASE_EASE,
        }}
        className="mb-4 flex flex-wrap items-center gap-2"
      >
        {HERO_SHOWCASE_PRESETS.map((preset) => {
          const isSelected = preset.id === active.id;
          return (
            <button
              key={preset.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`hero-tab-${preset.id}`}
              onClick={() => handleSelectTab(preset.id)}
              style={
                isSelected
                  ? {
                      background: preset.tabActiveGradient,
                      color: preset.tabActiveTextHex,
                      boxShadow: `0 8px 24px -4px ${preset.ambientGlowPrimary}`,
                    }
                  : undefined
              }
              className={`relative overflow-hidden rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'scale-[1.03]'
                  : 'border border-white/15 bg-white/[0.06] text-gray-200 hover:border-white/30 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="relative z-10">{preset.tabLabel}</span>
              {isSelected && !isPaused && animateMotion && (
                <motion.span
                  key={`tab-progress-${preset.id}-${replayCount}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: HERO_AUTO_SLIDE_INTERVAL_MS / 1000,
                    ease: 'linear',
                  }}
                  style={{ transformOrigin: 'left center' }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-white/75"
                />
              )}
            </button>
          );
        })}
      </motion.div>

      {/* Layered Mockup Stage (hovering preview pauses auto-slide) */}
      <div
        data-testid="hero-preview-stage"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative pb-12 sm:pb-[72px] sm:pr-6"
      >
        {/* 3. Top-Right Floating Glassmorphism Badge (Stagger step 3 + post-entrance ~6px float) */}
        <motion.div
          data-testid="hero-badge-live-48h"
          initial={animateMotion ? { opacity: 0, y: 20, scale: 0.96 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.48,
            delay: HERO_SHOWCASE_STAGGER_DELAYS.liveBadge,
            ease: HERO_SHOWCASE_EASE,
          }}
          className="absolute -top-3.5 right-2 z-30 sm:right-1"
        >
          <motion.div
            data-testid="hero-float-live-48h"
            animate={
              animateMotion
                ? { y: [0, -HERO_AMBIENT_FLOAT_CONFIG.liveBadge.amplitudePx, 0] }
                : { y: 0 }
            }
            transition={
              animateMotion
                ? {
                    duration: HERO_AMBIENT_FLOAT_CONFIG.liveBadge.durationSec,
                    delay: HERO_AMBIENT_FLOAT_CONFIG.liveBadge.startDelaySec,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0 }
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#131826]/95 px-3 py-1.5 text-[11px] font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <Zap className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
            <span>Live in 48 Hrs</span>
          </motion.div>
        </motion.div>

        {/* 2. Sleek Glassmorphism Browser / Laptop Mockup (Stagger step 2 + Tab Replay step 1) */}
        <motion.div
          key={`browser-stage-${replayCount}`}
          data-testid="hero-browser-mockup"
          data-spotlight-card="true"
          initial={animateMotion ? { opacity: 0, y: 24, scale: 0.94 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: isTabReplay ? 0.36 : 0.48,
            delay: isTabReplay
              ? HERO_TAB_REPLAY_DELAYS.browser
              : HERO_SHOWCASE_STAGGER_DELAYS.browser,
            ease: HERO_SHOWCASE_EASE,
          }}
          className={`spotlight-card relative overflow-hidden rounded-2xl border bg-[#0E121D]/90 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-300 ${active.borderTintClass}`}
        >
          {/* Browser Chrome Bar */}
          <div className="flex items-center justify-between gap-3 border-b border-white/15 bg-[#0B0E17]/95 px-3.5 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>

            <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] text-gray-200">
              <Lock className="h-3 w-3 shrink-0 text-emerald-400" aria-hidden="true" />
              <span className="truncate font-mono">{active.domain}</span>
            </div>

            <span className="hidden w-12 sm:inline" aria-hidden="true" />
          </div>

          {/* Synchronized Slide Content Inside Browser */}
          <motion.div
            key={`browser-content-${active.id}`}
            initial={animateMotion ? { opacity: 0.45, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: HERO_SHOWCASE_EASE }}
            className={`relative overflow-hidden bg-gradient-to-br ${active.stageGradient} p-4 sm:p-5 sm:pb-11`}
          >
            {/* Luminous Corner Radial Accent */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at 88% 12%, ${active.ambientGlowPrimary}, transparent 55%)`,
              }}
              className="pointer-events-none absolute inset-0"
            />

            {/* Mini Site Header */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2">
                <div
                  style={{ borderColor: `${active.accentHex}55` }}
                  className="flex h-6 w-6 items-center justify-center rounded-md border bg-black/50 shadow-sm"
                >
                  <PresetIcon id={active.id} color={active.accentHex} />
                </div>
                <span className="font-display text-xs font-bold tracking-tight text-white">
                  {active.brandName}
                </span>
              </div>

              <div className="hidden items-center gap-3 text-[10px] font-medium text-gray-200/90 sm:flex">
                {active.navItems.map((link) => (
                  <span key={link}>{link}</span>
                ))}
              </div>
            </div>

            {/* Mini Site Hero Grid */}
            <div className="relative z-10 mt-3 grid items-start gap-3.5 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <p
                  style={{ color: active.accentHex }}
                  className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wide"
                >
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{active.location}</span>
                </p>

                <h3 className="mt-1.5 min-h-[2.5em] font-display text-lg font-extrabold leading-tight text-white sm:text-xl">
                  {active.headline}
                </h3>

                <p className="mt-1.5 min-h-[3.25em] text-[11px] leading-relaxed text-gray-200/90">
                  {active.subline}
                </p>

                <div className="mt-3.5 flex items-center gap-2.5">
                  <span
                    style={{
                      background: active.ctaGradient,
                      color: active.accentTextHex,
                      boxShadow: `0 10px 24px -6px ${active.ambientGlowPrimary}`,
                    }}
                    className="inline-flex items-center rounded-md px-3.5 py-1.5 text-[11px] font-extrabold"
                  >
                    {active.ctaLabel}
                  </span>
                  <span className="rounded-md border border-white/15 bg-black/35 px-2 py-1 font-mono text-[10px] font-bold tabular-nums text-white">
                    {active.priceTag}
                  </span>
                </div>
              </div>

              {/* Rich Visual Photo + Open Daily Card positioned cleanly above bottom phone frame */}
              <div className="overflow-hidden rounded-xl border border-white/15 bg-black/45 shadow-lg sm:col-span-5">
                <div className="relative h-14 w-full overflow-hidden">
                  <img
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                  />
                  <span
                    style={{
                      background: active.ctaGradient,
                      color: active.accentTextHex,
                    }}
                    className="absolute right-2 top-1.5 rounded-full px-2 py-0.5 text-[9px] font-extrabold shadow"
                  >
                    {active.tabLabel}
                  </span>
                </div>
                <div className="p-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-white">Open Daily</span>
                    <span
                      style={{ color: active.accentHex }}
                      className="inline-flex items-center gap-1 font-mono font-semibold tabular-nums"
                    >
                      <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                      {active.timings.split('–')[0].trim()}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[9.5px] text-gray-300 tabular-nums">
                    {active.timings}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Highlights Reserved Cleanly Left of Overlapping Mobile Frame */}
            <div className="relative z-10 mt-4 grid grid-cols-2 gap-1.5 pr-0 sm:grid-cols-3 sm:pr-44">
              {active.highlights.map((item, idx) => (
                <motion.div
                  key={`${active.id}-${replayCount}-${item.label}`}
                  initial={animateMotion ? { opacity: 0, y: 12, scale: 0.95 } : false}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.28,
                    delay: (isTabReplay ? 0.08 : HERO_SHOWCASE_STAGGER_DELAYS.browser + 0.14) + idx * 0.07,
                    ease: HERO_SHOWCASE_EASE,
                  }}
                  className="rounded-lg border border-white/15 bg-black/35 px-2 py-1.5 backdrop-blur-sm"
                >
                  <p className="text-[9px] font-medium text-gray-300">{item.label}</p>
                  <p className="mt-0.5 truncate text-[10px] font-bold text-white">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* 4. Overlapping Mobile Phone Mockup (Stagger step 4 + Tab Replay step 2 + post-entrance ~6px float) */}
        <motion.div
          key={`mobile-stage-${replayCount}`}
          data-testid="hero-mobile-mockup"
          initial={animateMotion ? { opacity: 0, y: 24, scale: 0.94 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: isTabReplay ? 0.36 : 0.48,
            delay: isTabReplay
              ? HERO_TAB_REPLAY_DELAYS.mobile
              : HERO_SHOWCASE_STAGGER_DELAYS.mobile,
            ease: HERO_SHOWCASE_EASE,
          }}
          className="relative z-20 ml-auto -mt-10 mr-1 w-[160px] sm:absolute sm:-bottom-6 sm:right-0 sm:mt-0 sm:mr-0 sm:w-[160px]"
        >
          <motion.div
            data-testid="hero-float-mobile"
            animate={
              animateMotion
                ? { y: [0, -HERO_AMBIENT_FLOAT_CONFIG.mobile.amplitudePx, 0] }
                : { y: 0 }
            }
            transition={
              animateMotion
                ? {
                    duration: HERO_AMBIENT_FLOAT_CONFIG.mobile.durationSec,
                    delay: isTabReplay ? 0.56 : HERO_AMBIENT_FLOAT_CONFIG.mobile.startDelaySec,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0 }
            }
            className="rounded-[24px] border-[3px] border-slate-500/80 bg-[#090B10] p-1.5 shadow-[0_24px_55px_rgba(0,0,0,0.92)] transition-colors duration-300"
          >
            <div
              className={`overflow-hidden rounded-[18px] border border-white/15 bg-gradient-to-b ${active.mobileSurfaceGradient}`}
            >
              {/* Phone Status Bar */}
              <div className="flex items-center justify-between bg-black/60 px-3 py-1 text-[9px] font-semibold text-gray-200">
                <span className="tabular-nums">9:41</span>
                <span aria-hidden="true" className="h-2.5 w-10 rounded-full bg-black" />
                <span>5G</span>
              </div>

              {/* Phone Screen Content */}
              <div className="p-2.5">
                <div className="flex items-center gap-1.5 border-b border-white/15 pb-1.5">
                  <PresetIcon id={active.id} color={active.accentHex} />
                  <span className="truncate font-display text-[10px] font-bold text-white">
                    {active.brandName}
                  </span>
                </div>

                <div className="mt-2 h-11 w-full overflow-hidden rounded-md border border-white/15">
                  <img
                    src={heroPhoto.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="mt-1.5 font-display text-[11px] font-extrabold leading-tight text-white">
                  {active.headline}
                </p>
                <p className="mt-0.5 text-[9px] text-gray-200/85">{active.timings}</p>

                <div
                  style={{
                    background: active.ctaGradient,
                    color: active.accentTextHex,
                  }}
                  className="mt-2 rounded-md py-1 text-center text-[10px] font-extrabold shadow"
                >
                  {active.ctaLabel}
                </div>

                <div className="mt-1.5 flex items-center justify-center gap-1 rounded-md border border-[#25D366]/45 bg-[#25D366]/15 py-1 text-[9px] font-semibold text-[#4ADE80]">
                  <WhatsAppMicroIcon />
                  <span>WhatsApp Desk</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* 5. Bottom-Left Floating Glassmorphism Micro-Badge (Stagger step 5 + Tab Replay step 3 + post-entrance ~6px float) */}
        <motion.div
          key={`enquiry-stage-${replayCount}`}
          data-testid="hero-badge-whatsapp-enquiries"
          initial={animateMotion ? { opacity: 0, y: 22, scale: 0.94 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: isTabReplay ? 0.36 : 0.48,
            delay: isTabReplay
              ? HERO_TAB_REPLAY_DELAYS.enquiryBadge
              : HERO_SHOWCASE_STAGGER_DELAYS.enquiryBadge,
            ease: HERO_SHOWCASE_EASE,
          }}
          className="relative z-30 mt-3 inline-flex sm:absolute sm:bottom-1 sm:left-3 sm:mt-0"
        >
          <motion.div
            data-testid="hero-float-enquiry"
            animate={
              animateMotion
                ? { y: [0, -HERO_AMBIENT_FLOAT_CONFIG.enquiryBadge.amplitudePx, 0] }
                : { y: 0 }
            }
            transition={
              animateMotion
                ? {
                    duration: HERO_AMBIENT_FLOAT_CONFIG.enquiryBadge.durationSec,
                    delay: isTabReplay
                      ? 0.72
                      : HERO_AMBIENT_FLOAT_CONFIG.enquiryBadge.startDelaySec,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0 }
            }
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#121622]/95 px-3.5 py-2 text-[11px] font-semibold text-white shadow-[0_14px_34px_rgba(0,0,0,0.7)] backdrop-blur-xl"
          >
            <WhatsAppMicroIcon />
            <span className="tabular-nums">{active.enquiryStat}</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
