import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  Eye,
  Gauge,
  ShieldCheck,
  Smartphone,
  Star,
  TrendingUp,
  Waves,
} from 'lucide-react';
import { FaqSection } from './components/FaqSection';
import { FloatingBackgroundLayer } from './components/FloatingBackgroundLayer';
import { HeroTemplateShowcase } from './components/HeroTemplateShowcase';
import { LuxuryScrollProgressBar } from './components/LuxuryScrollProgressBar';
import { CaseStudiesGridSkeleton } from './components/LoadingSkeletons';
import { PlaceholderVideo } from './components/PlaceholderVideo';
import { SectionFloatingAccents } from './components/SectionFloatingAccents';
import { SiteFooter } from './components/SiteFooter';
import { SpotlightCursorLayer } from './components/SpotlightCursorLayer';
import {
  TemplateStudioSection,
  type ExternalTemplateFilterRequest,
} from './components/TemplateStudioSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import type { FooterSolutionItem } from './utils/footerConfig';
import {
  CASE_STUDIES,
  OWNER_PORTRAITS,
  TRUSTED_BUSINESSES,
  VIDEO_TESTIMONIALS,
} from './data/showcaseData';
import {
  HERO_ENTRANCE_EASE,
  HERO_ROTATING_CATEGORIES,
  HERO_STAGGER_DELAYS,
  ROTATING_CATEGORY_INTERVAL_MS,
  getNextRotatingCategoryIndex,
} from './utils/heroTextMotion';
import {
  INITIAL_SKELETON_MS,
  shouldShowInitialSkeleton,
} from './utils/loadingSkeleton';
import {
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsAppChatUrl,
} from './utils/whatsappWidget';

const HERO_WHATSAPP_START_URL = buildWhatsAppChatUrl(
  DEFAULT_WHATSAPP_NUMBER,
  'Hi Bharathweb! I would like to start my ₹999 website.'
);

const HERO_FEATURE_ITEMS = [
  { label: 'Free SSL Security', icon: 'shield' as const },
  { label: 'Local SEO Ready', icon: 'trending' as const },
  { label: '100% Mobile-First', icon: 'smartphone' as const },
  { label: 'Fast 4G/5G Loading', icon: 'gauge' as const },
];

function renderFeatureIcon(icon: (typeof HERO_FEATURE_ITEMS)[number]['icon']) {
  const cls = 'h-3.5 w-3.5 text-[#FACC15] shrink-0';
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
  }
}

export default function App() {
  const [isCasesHydrated, setIsCasesHydrated] = useState(false);
  const [rotatingCategoryIndex, setRotatingCategoryIndex] = useState(0);
  const [externalFilterRequest, setExternalFilterRequest] =
    useState<ExternalTemplateFilterRequest | null>(null);
  const [isFloatingMotionEnabled, setIsFloatingMotionEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  function handleSelectFooterSolution(solution: FooterSolutionItem) {
    setExternalFilterRequest({
      categoryFilter: solution.categoryFilter,
      searchQuery: solution.searchQuery,
      requestKey: Date.now(),
    });
    const templatesSection = document.getElementById('templates');
    templatesSection?.scrollIntoView({
      behavior: isFloatingMotionEnabled ? 'smooth' : 'auto',
      block: 'start',
    });
  }

  useEffect(() => {
    if (!isFloatingMotionEnabled) return;
    const timer = window.setInterval(() => {
      setRotatingCategoryIndex((prev) => getNextRotatingCategoryIndex(prev));
    }, ROTATING_CATEGORY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isFloatingMotionEnabled]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setIsFloatingMotionEnabled(!event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsCasesHydrated(true);
    }, INITIAL_SKELETON_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const activeRotatingCategory =
    HERO_ROTATING_CATEGORIES[rotatingCategoryIndex] ?? HERO_ROTATING_CATEGORIES[0];

  return (
    <MotionConfig reducedMotion={isFloatingMotionEnabled ? 'user' : 'always'}>
      <div className="relative min-h-screen overflow-x-clip bg-[#0B0D12] text-slate-100">
        {/* Global Multi-Depth Floating Orbs & Glassmorphic Shapes */}
        <FloatingBackgroundLayer enabled={isFloatingMotionEnabled} />

        {/* Interactive Studio Spotlight Cursor, Grid Reveal, Pill Morph & Click Shockwaves */}
        <SpotlightCursorLayer enabled={isFloatingMotionEnabled} />

        {/* Luxury Metallic Gold Top Scroll Progress Bar */}
        <LuxuryScrollProgressBar enabled={isFloatingMotionEnabled} />

        {/* Sticky Glassmorphism Top Navigation Bar */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0D12]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#FACC15] to-[#F59E0B] text-[#090D16] shadow-[0_0_16px_rgba(245,158,11,0.35)]">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  d="M4 5.5H12.5C14.15 5.5 15.5 6.62 15.5 8C15.5 9.1 14.62 10 13.45 10.22C14.85 10.45 15.85 11.45 15.85 12.75C15.85 14.27 14.42 15.5 12.65 15.5H4V5.5Z"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 10.25H13"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>Bharathweb</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#9CA3AF] md:flex"
          >
            <a
              href="#templates"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Templates
            </a>
            <a
              href="#capabilities"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Capabilities
            </a>
            <a
              href="#results"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Results
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href={HERO_WHATSAPP_START_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FACC15] to-[#F59E0B] px-5 py-2 text-xs font-bold text-[#090D16] shadow-[0_0_20px_rgba(250,204,21,0.28)] transition-all duration-150 hover:brightness-105 hover:shadow-[0_0_28px_rgba(250,204,21,0.48)] whitespace-nowrap shrink-0"
            >
              Build at ₹999
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* Upgraded Obsidian Hero Section with Dot-Grid, Gold/Amber Radial Glows, Floating Accents & Showcase */}
        <section className="relative overflow-hidden bg-[#0B0D12]/75 pb-14 pt-10 sm:pb-16 sm:pt-14">
          {/* Subtle Architectural Dot-Grid Fading at Edges */}
          <div
            aria-hidden="true"
            className="hero-dot-grid pointer-events-none absolute inset-0"
          />

          {/* Soft Warm Gold/Amber Ambient Radial Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-8 h-[420px] w-[420px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(245,158,11,0.14) 0%, rgba(250,204,21,0.05) 45%, transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-6%] top-4 h-[500px] w-[520px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(245,158,11,0.17) 0%, rgba(250,204,21,0.06) 45%, transparent 72%)',
            }}
          />

          <SectionFloatingAccents variant="hero" enabled={isFloatingMotionEnabled} />

          <div className="relative z-10 mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Column (50% width): Staggered Entrance Copy, Dynamic Text, CTAs & Social Proof */}
              <div className="min-w-0 lg:col-span-6">
                {/* 1. Eyebrow Pill Badge (120ms stagger step 1) */}
                <motion.div
                  data-testid="hero-stagger-badge"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: HERO_STAGGER_DELAYS.badge,
                    ease: HERO_ENTRANCE_EASE,
                  }}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-gray-200 backdrop-blur-sm sm:gap-2.5 sm:px-3.5 sm:text-xs"
                >
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
                  </span>
                  <span>Built for Indian Small Businesses • Ready in 48 Hours</span>
                </motion.div>

                {/* 2. Main Headline (120ms stagger step 2) + Pop & Periodic Shimmer on ₹999 */}
                <motion.h1
                  data-testid="hero-stagger-headline"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: HERO_STAGGER_DELAYS.headline,
                    ease: HERO_ENTRANCE_EASE,
                  }}
                  className="headline-balance mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
                >
                  <span className="block">Get Your Own Website</span>
                  <span className="mt-2 block">
                    Built{' '}
                    <motion.span
                      data-testid="hero-price-highlight"
                      initial={{ scale: 0.92 }}
                      animate={{ scale: [0.92, 1.05, 1] }}
                      transition={{
                        duration: 0.65,
                        delay: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`price-badge-shimmer inline-block rounded-lg bg-gradient-to-r from-[#FACC15] via-[#FBBF24] to-[#F59E0B] px-3.5 py-0.5 font-extrabold text-[#090D16] shadow-[0_12px_34px_-4px_rgba(250,204,21,0.58)] tabular-nums ${
                        isFloatingMotionEnabled ? '' : 'motion-paused'
                      }`}
                    >
                      for just ₹999
                    </motion.span>
                  </span>
                </motion.h1>

                {/* 3. Subheadline Paragraph (120ms stagger step 3) with 2.5s Vertical Rotating Category */}
                <motion.p
                  data-testid="hero-stagger-subheadline"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: HERO_STAGGER_DELAYS.subheadline,
                    ease: HERO_ENTRANCE_EASE,
                  }}
                  className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-[17px]"
                >
                  Whether it&apos;s for{' '}
                  <span
                    data-testid="hero-rotating-category"
                    className="inline-flex items-center rounded-md border border-[#FACC15]/30 bg-[#FACC15]/10 px-2 py-0.5 align-[-0.18em] font-semibold leading-[1.25] text-[#FACC15]"
                  >
                    <span className="relative inline-grid overflow-hidden">
                      <AnimatePresence initial={false}>
                        <motion.span
                          key={activeRotatingCategory}
                          initial={{ y: 14, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -14, opacity: 0 }}
                          transition={{ duration: 0.24, ease: HERO_ENTRANCE_EASE }}
                          className="col-start-1 row-start-1 inline-block whitespace-nowrap"
                        >
                          {activeRotatingCategory}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </span>{' '}
                  across India—we design and launch a fast, mobile-ready website tailored to bring you daily WhatsApp enquiries.
                </motion.p>

                {/* 4. CTA Button Group (120ms stagger step 4) + Hover Lift, Glow & Arrow Slide */}
                <motion.div
                  data-testid="hero-stagger-ctas"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: HERO_STAGGER_DELAYS.ctas,
                    ease: HERO_ENTRANCE_EASE,
                  }}
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <a
                    href={HERO_WHATSAPP_START_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="hero-primary-cta"
                    className="group inline-flex items-center gap-2 rounded-lg bg-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#090D16] shadow-[0_10px_28px_-5px_rgba(250,204,21,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FDE047] hover:shadow-[0_18px_38px_-4px_rgba(250,204,21,0.68)] active:scale-[0.99] whitespace-nowrap shrink-0"
                  >
                    <span>Start Your ₹999 Website</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href="#templates"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 whitespace-nowrap shrink-0"
                  >
                    <Eye className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                    <span>Explore 10 Live Templates</span>
                  </a>
                </motion.div>

                {/* 5. Social Proof Mini-Bar (120ms stagger step 5) */}
                <motion.div
                  data-testid="hero-social-proof"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: HERO_STAGGER_DELAYS.socialProof,
                    ease: HERO_ENTRANCE_EASE,
                  }}
                  className="mt-7 flex flex-wrap items-center gap-3.5"
                >
                  <div className="flex -space-x-2" aria-hidden="true">
                    {OWNER_PORTRAITS.map((owner) => (
                      <span
                        key={owner.name}
                        title={`${owner.name} — ${owner.business}`}
                        className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#121826] ring-2 ring-[#0B0D12]"
                      >
                        <img
                          src={owner.imageUrl}
                          alt={owner.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="inline-flex items-center gap-0.5 text-[#FACC15]" aria-hidden="true">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <Star className="h-3.5 w-3.5 fill-current" />
                    </span>
                    <span>
                      <strong className="font-semibold text-white tabular-nums">4.9/5</strong>{' '}
                      rated by 120+ Indian business owners
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Right Column (50% width): Sequential Staggered Interactive Template Preview Showcase */}
              <div className="min-w-0 lg:col-span-6">
                <HeroTemplateShowcase motionEnabled={isFloatingMotionEnabled} />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Horizontal Trust & Feature Strip */}
        <section
          aria-label="Trusted by Indian small businesses and core guarantees"
          data-testid="trust-section"
          className="border-y border-white/10 bg-[#0D1017] py-6"
        >
          <div className="mx-auto max-w-6xl px-6">
            {/* Row 1: Seamless Infinite Marquee Ticker (pauses on hover) */}
            <div className="flex items-center gap-5 border-b border-white/10 pb-5">
              <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap">
                Trusted by:
              </span>

              <div
                data-testid="trusted-marquee"
                className={`trusted-marquee min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] ${
                  isFloatingMotionEnabled ? '' : 'trusted-marquee-paused'
                }`}
              >
                <div className="trusted-marquee-track text-xs font-medium text-gray-300">
                  {[0, 1].map((dupIdx) => (
                    <div
                      key={dupIdx}
                      aria-hidden={dupIdx === 1}
                      className="flex shrink-0 items-center gap-6 pr-6"
                    >
                      {TRUSTED_BUSINESSES.map((biz) => (
                        <div
                          key={`${dupIdx}-${biz.name}`}
                          className="flex items-center gap-6"
                        >
                          <span className="whitespace-nowrap text-gray-200 transition-colors hover:text-[#FACC15]">
                            {biz.name}{' '}
                            <span className="font-normal text-gray-400">({biz.city})</span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-3.5 w-px bg-white/10"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: 4 Compact Feature Items + Accessible Floating Motion Toggle */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {HERO_FEATURE_ITEMS.map((item, idx) => (
                  <div key={item.label} className="flex items-center gap-6">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-gray-200 whitespace-nowrap">
                      {renderFeatureIcon(item.icon)}
                      <span>{item.label}</span>
                    </div>
                    {idx < HERO_FEATURE_ITEMS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden h-3.5 w-px bg-white/10 md:inline-block"
                      />
                    )}
                  </div>
                ))}
              </div>

              <button
                type="button"
                data-testid="floating-motion-toggle"
                aria-pressed={isFloatingMotionEnabled}
                onClick={() => setIsFloatingMotionEnabled((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isFloatingMotionEnabled
                    ? 'border-[#FACC15]/40 bg-[#FACC15]/10 text-[#FACC15] shadow-[0_0_16px_rgba(250,204,21,0.12)] hover:border-[#FACC15]/70'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <Waves className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {isFloatingMotionEnabled ? 'Floating Motion: On' : 'Floating Motion: Off'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 10 Ready-to-Launch Templates Showcase */}
        <TemplateStudioSection
          floatingMotionEnabled={isFloatingMotionEnabled}
          externalFilterRequest={externalFilterRequest}
        />

        {/* Capabilities & Process + Adjacent Proof of Impact */}
        <section
          id="capabilities"
          className="relative scroll-mt-20 overflow-hidden py-16 sm:py-20"
        >
          <SectionFloatingAccents variant="capabilities" enabled={isFloatingMotionEnabled} />
          <div className="relative z-10 mx-auto max-w-6xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
                How Bharathweb Works
              </p>
              <h2 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From your WhatsApp brief to a live website in three clear steps
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid gap-6 lg:grid-cols-12"
            >
              <div
                data-spotlight-card="true"
                className="spotlight-card rounded-2xl border border-white/[0.09] bg-[#0E1422]/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#FACC15]/35 lg:col-span-5"
              >
                <p className="font-mono text-xs font-semibold text-[#FACC15]">01.</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  Choose Your Industry Layout
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Pick from proven high-converting structures for gyms, cafés, gaming zones, clinics, coaching centres, or retail stores—built to answer customer questions in under 5 seconds.
                </p>
              </div>

              <div
                data-spotlight-card="true"
                className="spotlight-card rounded-2xl border border-white/[0.09] bg-[#0E1422]/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#FACC15]/35 lg:col-span-4"
              >
                <p className="font-mono text-xs font-semibold text-[#FACC15]">02.</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  Share Photos &amp; Pricing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Send your logo, shop photos, timings, and phone number. No technical jargon or confusing dashboards.
                </p>
              </div>

              <div
                data-spotlight-card="true"
                className="spotlight-card rounded-2xl border border-white/[0.09] bg-[#0E1422]/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#FACC15]/35 lg:col-span-3"
              >
                <p className="font-mono text-xs font-semibold text-[#FACC15]">03.</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  Go Live in 48 Hours
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Review your live link on phone and desktop, connect your domain, and start taking customer calls.
                </p>
              </div>
            </motion.div>

            {/* Proof of Impact immediately adjacent to capability claims */}
            <div id="results" className="mt-16 scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
                    Real Local Business Outcomes
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    Indian small businesses winning daily leads online
                  </h2>
                </div>
                <p className="text-xs text-slate-400">
                  Verified client outcomes across Bengaluru, Jaipur &amp; Pune
                </p>
              </div>

              {shouldShowInitialSkeleton({
                isHydrated: isCasesHydrated,
                hasInteracted: false,
              }) ? (
                <CaseStudiesGridSkeleton />
              ) : (
                <div
                  data-testid="case-studies-grid"
                  className="skeleton-content-reveal mt-8 grid gap-6 md:grid-cols-3"
                >
                  {CASE_STUDIES.map((study) => (
                    <article
                      key={study.id}
                      data-spotlight-card="true"
                      className="spotlight-card flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0C111C]/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#FACC15]/35"
                    >
                      <div>
                        <p className="truncate text-xs text-slate-400">
                          {study.category} · {study.city} · {study.planUsed}
                        </p>
                        <h3 className="mt-2 font-display text-lg font-bold text-white">
                          {study.businessName}
                        </h3>
                        <p className="mt-2 font-mono text-sm font-bold tabular-nums text-[#FACC15]">
                          {study.metric}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {study.summary}
                        </p>
                      </div>

                      <blockquote className="mt-5 border-t border-slate-800 pt-4 text-xs leading-relaxed text-slate-300">
                        &ldquo;{study.quote}&rdquo;
                        <footer className="mt-3 flex items-center gap-2.5">
                          <img
                            src={study.avatarUrl}
                            alt={study.ownerName}
                            referrerPolicy="no-referrer"
                            className="h-8 w-8 shrink-0 rounded-full object-cover object-top ring-1 ring-white/15"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">{study.ownerName}</p>
                            <p className="truncate text-[11px] text-slate-400">{study.ownerRole}</p>
                          </div>
                        </footer>
                      </blockquote>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* What Owners Say: Owner Video Stories under Case Studies */}
            <div data-testid="what-owners-say" className="mt-16 border-t border-slate-800/80 pt-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
                    Client Video Stories
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    What Owners Say
                  </h2>
                </div>
                <p className="text-xs text-slate-400">
                  Short 45-second stories from Indian business owners (click Play or attach your MP4)
                </p>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {VIDEO_TESTIMONIALS.map((video) => (
                  <PlaceholderVideo key={video.id} item={video} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section at the bottom of the page */}
        <FaqSection />
      </main>

        {/* Three-Layer SaaS Agency Footer */}
        <SiteFooter onSelectSolution={handleSelectFooterSolution} />

        {/* Floating Glassmorphic WhatsApp Chat Widget */}
        <WhatsAppWidget />
      </div>
    </MotionConfig>
  );
}
