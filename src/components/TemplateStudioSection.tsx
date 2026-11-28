import { useEffect, useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import {
  ArrowRight,
  Clock,
  Coffee,
  Compass,
  Cpu,
  Eye,
  Flame,
  Gamepad2,
  Gem,
  Layers,
  MapPin,
  MessageCircle,
  Palette,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import {
  BUSINESS_TEMPLATES,
  type TemplateId,
} from '../data/templatesData';
import {
  createDefaultCustomization,
  resolveTemplateConfig,
} from '../utils/templateCustomizer';
import {
  MOST_POPULAR_TEMPLATE_IDS,
  TEMPLATE_CATEGORY_FILTERS,
  filterTemplates,
  getTemplateCornerBadge,
  type CornerBadgeIconKey,
  type TemplateCategoryFilterId,
} from '../utils/templateFilter';
import {
  INITIAL_SKELETON_MS,
  shouldShowInitialSkeleton,
} from '../utils/loadingSkeleton';
import { BookingSummaryDrawer } from './BookingSummaryDrawer';
import { TemplateStudioGridSkeleton } from './LoadingSkeletons';
import { SectionFloatingAccents } from './SectionFloatingAccents';
import { TemplateThumbnailPreview } from './TemplateThumbnailPreview';
import {
  SECTION_STAGGER_TIMINGS,
  createBlurCardVariants,
  createStaggerContainerVariants,
} from '../utils/staggerReveal';
import {
  TemplateSandboxModal,
  type SandboxDeviceMode,
} from './TemplateSandboxModal';

export interface ExternalTemplateFilterRequest {
  categoryFilter: TemplateCategoryFilterId;
  searchQuery: string;
  requestKey: number;
}

interface TemplateStudioSectionProps {
  floatingMotionEnabled?: boolean;
  externalFilterRequest?: ExternalTemplateFilterRequest | null;
}

const INCLUDED_VALUE_ITEMS = [
  {
    title: 'Brand Colors & Typography',
    icon: Palette,
  },
  {
    title: '5-Section Mobile-Ready Site',
    icon: Layers,
  },
  {
    title: 'One-Tap WhatsApp & Google Maps',
    icon: MessageCircle,
  },
  {
    title: '24–48 Hr Launch Support',
    icon: Clock,
  },
];

const TEMPLATE_GRID_VARIANTS: Variants = createStaggerContainerVariants(
  SECTION_STAGGER_TIMINGS.templatesSec,
  0.08
);

function CornerBadgeIcon({
  iconKey,
  className,
}: {
  iconKey: CornerBadgeIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={className} aria-hidden="true" />;
    case 'gamepad':
      return <Gamepad2 className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'gem':
      return <Gem className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
  }
}

export function TemplateStudioSection({
  floatingMotionEnabled = true,
  externalFilterRequest = null,
}: TemplateStudioSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [categoryFilter, setCategoryFilter] = useState<TemplateCategoryFilterId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sandboxState, setSandboxState] = useState<{
    templateId: TemplateId;
    deviceMode: SandboxDeviceMode;
  } | null>(null);
  const [bookingTemplateId, setBookingTemplateId] = useState<TemplateId | null>(null);
  const [isInitialHydrated, setIsInitialHydrated] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsInitialHydrated(true);
    }, INITIAL_SKELETON_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!externalFilterRequest) return;
    setHasInteracted(true);
    setCategoryFilter(externalFilterRequest.categoryFilter);
    setSearchQuery(externalFilterRequest.searchQuery);
  }, [externalFilterRequest]);

  const showInitialSkeleton = shouldShowInitialSkeleton({
    isHydrated: isInitialHydrated,
    hasInteracted,
  });

  const visibleTemplates = filterTemplates(BUSINESS_TEMPLATES, categoryFilter, searchQuery);

  const templateCardVariants: Variants = createBlurCardVariants({
    reducedMotion: Boolean(shouldReduceMotion),
    yPx: 30,
    scaleFrom: 0.92,
    blurPx: 6,
    durationSec: 0.48,
  });

  const sandboxResolved = sandboxState
    ? resolveTemplateConfig(createDefaultCustomization(sandboxState.templateId))
    : null;
  const bookingResolved = bookingTemplateId
    ? resolveTemplateConfig(createDefaultCustomization(bookingTemplateId))
    : null;

  function openSandbox(templateId: TemplateId, deviceMode: SandboxDeviceMode = 'desktop') {
    setHasInteracted(true);
    setSandboxState({ templateId, deviceMode });
  }

  function openBookingDrawer(templateId: TemplateId) {
    setHasInteracted(true);
    setSandboxState(null);
    setBookingTemplateId(templateId);
  }

  return (
    <section
      id="templates"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.08] bg-[#090D16]/85 py-16 sm:py-20"
    >
      <SectionFloatingAccents variant="templates" enabled={floatingMotionEnabled} />
      <div className="relative z-10 mx-auto max-w-[1320px] px-6">
        {/* 1. HERO & TRUST UPGRADE */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#FACC15]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ready-to-Launch Indian SMB Templates</span>
          </p>
          <h2 className="headline-balance mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            10 Ready-to-Launch Indian Business Templates —{' '}
            <span className="text-[#FACC15]">
              Preview industry designs and launch at ₹999
            </span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
            Every template includes Services, About Us, Gallery/Portfolio, and Contact sections. Preview any template on mobile or desktop before you book.
          </p>

          {/* 3 Inline Trust Badges */}
          <div
            data-testid="template-hero-trust-badges"
            className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-200"
          >
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              ✓ Ready in 24–48 Hrs
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-200">
              ✓ Mobile-First Design
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-200">
              ✓ Direct WhatsApp Integration
            </span>
          </div>
        </div>

        {/* 2. CATEGORY FILTER BAR & LIVE SEARCH */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-800/90 bg-[#0C111C]/90 p-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter templates by business category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {TEMPLATE_CATEGORY_FILTERS.map((filter) => {
              const selected = categoryFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-testid={`filter-pill-${filter.id}`}
                  onClick={() => {
                    setHasInteracted(true);
                    setCategoryFilter(filter.id);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#FACC15] text-[#090D16] shadow-[0_4px_14px_rgba(250,204,21,0.28)]'
                      : 'border border-slate-800 bg-[#090D16] text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="template-search-input"
              aria-label="Search templates by business type"
              value={searchQuery}
              onChange={(e) => {
                setHasInteracted(true);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search by business type, e.g., Dental, Café, Gym..."
              className="w-full rounded-xl border border-slate-700/90 bg-[#090D16] py-2 pl-9 pr-8 text-xs text-white placeholder:text-slate-400 focus:border-[#FACC15] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear template search"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* 3. UNIFORM CARD GRID & MICRO-INTERACTIONS (ALL 10 CARDS) */}
        {showInitialSkeleton ? (
          <TemplateStudioGridSkeleton />
        ) : visibleTemplates.length === 0 ? (
          <div
            data-testid="template-empty-state"
            className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-[#0C111C] px-6 py-12 text-center"
          >
            <p className="font-display text-lg font-bold text-white">
              No templates match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Try searching for Gym, Café, Dental, Boutique, Academy, or reset your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#090D16] hover:bg-[#FDE047] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show All 10 Templates</span>
            </button>
          </div>
        ) : (
          <motion.div
            key={categoryFilter}
            variants={TEMPLATE_GRID_VARIANTS}
            initial="hidden"
            animate={hasInteracted ? 'visible' : undefined}
            whileInView={hasInteracted ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.05 }}
            data-testid="template-cards-grid"
            className="mt-8 grid items-stretch gap-x-4 gap-y-7 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5"
          >
            {visibleTemplates.map((tpl) => {
              const isSelected =
                sandboxState?.templateId === tpl.id || bookingTemplateId === tpl.id;
              const isPopular = MOST_POPULAR_TEMPLATE_IDS.has(tpl.id);
              const cornerBadge = getTemplateCornerBadge(tpl.id);
              const tplResolved = resolveTemplateConfig(createDefaultCustomization(tpl.id));
              const brandAccent = tplResolved.palette.accent;

              return (
                <motion.article
                  key={tpl.id}
                  variants={templateCardVariants}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -6, transition: { duration: 0.2, ease: 'easeOut' } }
                  }
                  data-testid={`template-card-${tpl.id}`}
                  data-spotlight-card="true"
                  style={{
                    backgroundImage: `radial-gradient(125% 65% at 50% 0%, ${brandAccent}24 0%, rgba(16, 23, 39, 0.92) 48%, rgba(9, 13, 22, 0.98) 100%)`,
                  }}
                  className={`spotlight-card group relative flex h-full min-w-0 flex-col justify-between rounded-2xl border px-3.5 pb-4 pt-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_14px_34px_-16px_rgba(0,0,0,0.75)] transition-[border-color,box-shadow,transform] duration-250 hover:border-[#FACC15]/75 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_22px_48px_-12px_rgba(250,204,21,0.3)] ${
                    isSelected
                      ? 'border-[#FACC15] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_16px_38px_-10px_rgba(250,204,21,0.28)]'
                      : 'border-white/[0.11]'
                  }`}
                >
                  {/* Top Luminous Brand-to-Gold Accent Strip */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${brandAccent}, #FACC15, transparent)`,
                    }}
                  />

                  {/* Gold-Gradient Bordered Categorized Corner Badge */}
                  <div
                    data-testid={`corner-badge-${tpl.id}`}
                    className={`pointer-events-none absolute -top-2.5 right-3 z-20 inline-flex bg-gradient-to-r p-[1px] shadow-[0_8px_18px_-2px_rgba(245,158,11,0.5)] transition-[filter] duration-200 group-hover:brightness-115 ${cornerBadge.borderGradientClass} ${cornerBadge.shapeClass}`}
                  >
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[9.5px] font-bold tracking-wide whitespace-nowrap ${cornerBadge.innerStyleClass} ${cornerBadge.shapeClass}`}
                    >
                      <CornerBadgeIcon
                        iconKey={cornerBadge.icon}
                        className={`h-2.5 w-2.5 shrink-0 ${cornerBadge.iconColorClass}`}
                      />
                      <span>{cornerBadge.label}</span>
                    </span>
                  </div>

                  {/* Top Category + Popularity + Taller Clickable Live Thumbnail */}
                  <div className="flex min-w-0 flex-col">
                    <div className="mb-2.5 flex h-5 items-center justify-between gap-1.5">
                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[10.5px] font-bold text-[#FDE047]">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{
                            backgroundColor: brandAccent,
                            boxShadow: `0 0 8px ${brandAccent}`,
                          }}
                        />
                        <span className="truncate">{tpl.categoryLabel}</span>
                      </span>
                      {isPopular && (
                        <span
                          data-testid={`popular-badge-${tpl.id}`}
                          className="shrink-0 rounded-full border border-[#FACC15]/50 bg-[#FACC15]/15 px-2 py-0.5 text-[9px] font-bold tracking-wide text-[#FDE047] shadow-[0_0_12px_rgba(250,204,21,0.2)]"
                        >
                          Most Popular
                        </span>
                      )}
                    </div>

                    {/* Clickable Taller Miniature Template Thumbnail -> Opens Preview on Mobile */}
                    <button
                      type="button"
                      data-testid={`expand-thumbnail-${tpl.id}`}
                      aria-label={`Expand mobile view for ${tpl.categoryLabel}`}
                      onClick={() => openSandbox(tpl.id, 'mobile')}
                      style={{
                        backgroundColor: tplResolved.palette.background,
                        borderColor: `${brandAccent}45`,
                        boxShadow: `0 10px 26px -10px ${brandAccent}45`,
                      }}
                      className="group/thumb relative mb-3.5 block w-full min-w-0 overflow-hidden rounded-xl border text-left transition-all duration-200 hover:border-[#FACC15] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FACC15] cursor-pointer"
                    >
                      <TemplateThumbnailPreview config={tplResolved} />
                    </button>

                    {/* Full-Width Brand Name + Clean City Line */}
                    <h3 className="truncate font-display text-[14.5px] font-bold leading-snug text-white">
                      {tplResolved.brandName}
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-[10.5px] font-medium text-slate-400">
                      <MapPin className="h-3 w-3 shrink-0 text-[#FACC15]" aria-hidden="true" />
                      <span className="truncate">{tpl.contact.city}</span>
                    </p>

                    <p className="mt-2 line-clamp-2 h-8 overflow-hidden text-[11.5px] leading-4 text-slate-300">
                      {tpl.keyFeatures[0]}
                    </p>

                    {/* Craft Highlights Row: Single Uniform Line Across All 10 Cards */}
                    <div className="mt-3 flex items-center gap-1.5 text-[9.5px] font-semibold">
                      <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 text-slate-200 whitespace-nowrap">
                        5 Sections
                      </span>
                      <span
                        className="min-w-0 truncate rounded-md border px-2 py-0.5 whitespace-nowrap"
                        style={{
                          borderColor: `${brandAccent}45`,
                          backgroundColor: `${brandAccent}16`,
                          color: '#F8FAFC',
                        }}
                      >
                        {tpl.about.highlightStat}
                      </span>
                    </div>
                  </div>

                  {/* Cleanly Aligned Rich Card Footer Actions */}
                  <div className="mt-3.5 space-y-2 border-t border-white/10 pt-3">
                    <button
                      type="button"
                      data-testid={`quick-view-${tpl.id}`}
                      aria-label={`Quick View ${tpl.categoryLabel} template`}
                      onClick={() => openSandbox(tpl.id, 'desktop')}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-2 text-[11.5px] font-semibold text-slate-100 transition-all hover:border-[#FACC15]/70 hover:bg-[#FACC15]/10 hover:text-[#FACC15] cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quick View</span>
                    </button>

                    <button
                      type="button"
                      data-testid={`launch-card-${tpl.id}`}
                      onClick={() => openBookingDrawer(tpl.id)}
                      className="group/launch inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FACC15] via-[#FBBF24] to-[#F59E0B] px-2.5 py-2.5 text-[11.5px] font-extrabold text-[#090D16] shadow-[0_8px_22px_-4px_rgba(250,204,21,0.45)] transition-all duration-150 hover:brightness-105 hover:shadow-[0_12px_28px_-4px_rgba(250,204,21,0.65)] active:scale-[0.99] cursor-pointer whitespace-nowrap"
                    >
                      <span>Launch This Template — ₹999</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover/launch:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}

        {/* 5. VALUE STRIP ("Everything Included at ₹999") */}
        <div
          data-testid="everything-included-strip"
          data-spotlight-card="true"
          className="spotlight-card mt-8 rounded-2xl border border-slate-800 bg-[#0C111C]/90 px-5 py-4"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="shrink-0">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                Everything Included at ₹999
              </p>
            </div>

            <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {INCLUDED_VALUE_ITEMS.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-800/80 bg-[#090D16] px-3 py-2.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FACC15]/15 text-[#FACC15]">
                      <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-slate-200">{item.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Device Preview Modal */}
      <TemplateSandboxModal
        config={sandboxResolved}
        initialDeviceMode={sandboxState?.deviceMode ?? 'desktop'}
        onClose={() => setSandboxState(null)}
        onSelectTemplate={(id) =>
          setSandboxState((prev) => ({
            templateId: id,
            deviceMode: prev?.deviceMode ?? 'desktop',
          }))
        }
        onLaunchBooking={(id) => openBookingDrawer(id)}
      />

      {/* Instant Booking Summary Drawer */}
      <BookingSummaryDrawer
        config={bookingResolved}
        onClose={() => setBookingTemplateId(null)}
      />
    </section>
  );
}
