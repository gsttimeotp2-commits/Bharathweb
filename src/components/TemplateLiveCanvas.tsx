import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Building2,
  Clock,
  Coffee,
  Dumbbell,
  Gamepad2,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  Phone,
  Scissors,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from 'lucide-react';
import type { ImageryPresetOption } from '../data/templatesData';
import { getTemplateGalleryImage, getTemplatePresetImage } from '../data/templateImages';
import {
  MODAL_AUTO_SCROLL_TIMING,
  createInitialAutoScrollState,
  stepAutoScrollState,
} from '../utils/templateAutoScroll';
import { getContrastTextColor, type ResolvedTemplateConfig } from '../utils/templateCustomizer';

export type PreviewSectionKey = 'home' | 'services' | 'about' | 'gallery' | 'contact';

const SECTION_JUMP_PILLS: Array<{ id: PreviewSectionKey; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services / Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

interface TemplateLiveCanvasProps {
  config: ResolvedTemplateConfig;
  viewportMode: 'desktop' | 'tablet' | 'mobile';
  expanded?: boolean;
  bodyClassName?: string;
  previewOnly?: boolean;
  disableInternalScroll?: boolean;
  autoScroll?: boolean;
  onUserInterruptAutoScroll?: () => void;
}

function MotifArtwork({
  motif,
  accent,
}: {
  motif: ImageryPresetOption['motif'];
  accent: string;
}) {
  switch (motif) {
    case 'barbell':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <rect x="20" y="56" width="140" height="8" rx="4" fill="#F8FAFC" opacity="0.8" />
          <rect x="14" y="38" width="14" height="44" rx="4" fill={accent} />
          <rect x="30" y="44" width="10" height="32" rx="3" fill={accent} opacity="0.8" />
          <rect x="152" y="38" width="14" height="44" rx="4" fill={accent} />
          <rect x="140" y="44" width="10" height="32" rx="3" fill={accent} opacity="0.8" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <ellipse cx="90" cy="84" rx="48" ry="18" fill="#000000" opacity="0.2" />
          <circle cx="90" cy="64" r="34" fill="#F8EFE6" />
          <circle cx="90" cy="64" r="27" fill={accent} opacity="0.85" />
          <path d="M78 60 C84 48, 96 48, 102 60 C96 72, 84 72, 78 60 Z" fill="#FFFDF9" />
          <path
            d="M124 58 C136 58, 136 74, 123 74"
            stroke="#F8EFE6"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'esports':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <rect
            x="28"
            y="18"
            width="124"
            height="72"
            rx="8"
            fill="#0D081D"
            stroke={accent}
            strokeWidth="3"
          />
          <rect x="38" y="28" width="104" height="52" rx="4" fill="#1E133F" />
          <path
            d="M54 64 L74 44 L92 58 L118 36"
            stroke={accent}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="74" y="90" width="32" height="8" rx="2" fill={accent} />
          <rect x="56" y="98" width="68" height="6" rx="3" fill={accent} opacity="0.6" />
        </svg>
      );
    case 'clinic':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <rect x="46" y="16" width="88" height="88" rx="20" fill={accent} opacity="0.18" />
          <rect x="81" y="34" width="18" height="52" rx="4" fill={accent} />
          <rect x="64" y="51" width="52" height="18" rx="4" fill={accent} />
        </svg>
      );
    case 'boutique':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <path
            d="M52 24 L128 24 L144 98 L36 98 Z"
            fill={accent}
            opacity="0.2"
            stroke={accent}
            strokeWidth="3"
          />
          <path d="M66 36 C78 60, 102 60, 114 36" stroke={accent} strokeWidth="3" fill="none" />
          <circle cx="90" cy="70" r="10" fill={accent} />
        </svg>
      );
    case 'salon':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <ellipse cx="90" cy="60" rx="34" ry="44" fill={accent} opacity="0.16" stroke={accent} strokeWidth="3" />
          <ellipse cx="90" cy="60" rx="22" ry="32" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.65" />
          <circle cx="90" cy="52" r="10" fill={accent} />
          <path d="M72 78 C78 68, 102 68, 108 78" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'academy':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <polygon points="90,22 148,46 90,70 32,46" fill={accent} opacity="0.24" stroke={accent} strokeWidth="3" />
          <path d="M56 58 L56 84 C74 96, 106 96, 124 84 L124 58" fill="none" stroke={accent} strokeWidth="3" />
          <line x1="142" y1="48" x2="142" y2="86" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="142" cy="88" r="4" fill={accent} />
        </svg>
      );
    case 'restaurant':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <path d="M40 82 C40 48, 140 48, 140 82 Z" fill={accent} opacity="0.22" stroke={accent} strokeWidth="3" />
          <line x1="28" y1="86" x2="152" y2="86" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <circle cx="90" cy="40" r="7" fill={accent} />
          <path d="M76 28 C78 20, 82 20, 84 28 M96 28 C98 20, 102 20, 104 28" stroke="#F8FAFC" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'electronics':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <rect x="34" y="24" width="112" height="64" rx="8" fill={accent} opacity="0.18" stroke={accent} strokeWidth="3" />
          <rect x="46" y="34" width="88" height="44" rx="4" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.7" />
          <path d="M22 92 L158 92 L148 102 L32 102 Z" fill={accent} opacity="0.8" />
          <circle cx="90" cy="56" r="10" fill={accent} />
        </svg>
      );
    case 'realestate':
      return (
        <svg viewBox="0 0 180 120" className="h-24 w-36" aria-hidden="true">
          <path d="M36 96 L36 52 L90 22 L144 52 L144 96 Z" fill={accent} opacity="0.18" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
          <rect x="76" y="64" width="28" height="32" rx="2" fill={accent} opacity="0.75" />
          <rect x="50" y="58" width="16" height="16" rx="2" fill="#F8FAFC" opacity="0.65" />
          <rect x="114" y="58" width="16" height="16" rx="2" fill="#F8FAFC" opacity="0.65" />
        </svg>
      );
  }
}

export function CategoryGlyph({
  motif,
  className = 'h-4 w-4',
}: {
  motif: ImageryPresetOption['motif'];
  className?: string;
}) {
  switch (motif) {
    case 'barbell':
      return <Dumbbell className={className} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={className} aria-hidden="true" />;
    case 'esports':
      return <Gamepad2 className={className} aria-hidden="true" />;
    case 'clinic':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'boutique':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'salon':
      return <Scissors className={className} aria-hidden="true" />;
    case 'academy':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'restaurant':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'electronics':
      return <Laptop className={className} aria-hidden="true" />;
    case 'realestate':
      return <Building2 className={className} aria-hidden="true" />;
  }
}

export function TemplateLiveCanvas({
  config,
  viewportMode,
  expanded = false,
  bodyClassName,
  previewOnly = false,
  disableInternalScroll = false,
  autoScroll = false,
  onUserInterruptAutoScroll,
}: TemplateLiveCanvasProps) {
  const { template, brandName, tagline, palette, font, imageryPreset, customImageUrl } = config;
  const activeImageUrl =
    customImageUrl || imageryPreset.imageUrl || getTemplatePresetImage(template.id, imageryPreset.id);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [lastCustomUrl, setLastCustomUrl] = useState(customImageUrl);
  const [activeSection, setActiveSection] = useState<PreviewSectionKey>('home');

  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const autoScrollStateRef = useRef(createInitialAutoScrollState());
  const sectionRefs = useRef<Record<PreviewSectionKey, HTMLDivElement | null>>({
    home: null,
    services: null,
    about: null,
    gallery: null,
    contact: null,
  });

  if (customImageUrl !== lastCustomUrl) {
    setLastCustomUrl(customImageUrl);
    setFailedUrls({});
  }

  useEffect(() => {
    const container = scrollBodyRef.current;
    if (!container || disableInternalScroll) return;
    container.scrollTop = 0;
    autoScrollStateRef.current = createInitialAutoScrollState();
  }, [template.id, viewportMode, disableInternalScroll]);

  useEffect(() => {
    if (!autoScroll || disableInternalScroll) {
      return;
    }
    const container = scrollBodyRef.current;
    if (!container) return;

    autoScrollStateRef.current = {
      ...autoScrollStateRef.current,
      scrollTop: container.scrollTop,
    };

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dtMs = now - lastTimestamp;
      lastTimestamp = now;
      const maxScroll = Math.max(0, container.scrollHeight - container.clientHeight);
      if (maxScroll > 1) {
        const next = stepAutoScrollState(
          autoScrollStateRef.current,
          dtMs,
          maxScroll,
          MODAL_AUTO_SCROLL_TIMING,
        );
        autoScrollStateRef.current = next;
        container.scrollTop = next.scrollTop;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoScroll, disableInternalScroll, template.id, viewportMode]);

  const markUrlFailed = (url: string) => {
    setFailedUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';
  const showHeroImage = Boolean(activeImageUrl) && !failedUrls[activeImageUrl];

  function handleJumpToSection(sectionId: PreviewSectionKey) {
    onUserInterruptAutoScroll?.();
    setActiveSection(sectionId);
    const container = scrollBodyRef.current;
    const target = sectionRefs.current[sectionId];
    if (!container || !target) return;
    if (sectionId === 'home') {
      container.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const offsetTop = Math.max(0, target.offsetTop - container.offsetTop);
    container.scrollTo({ top: offsetTop, behavior: 'smooth' });
  }

  const setRef = (key: PreviewSectionKey) => (el: HTMLDivElement | null) => {
    sectionRefs.current[key] = el;
  };

  const HeroVisualBox = ({
    className = 'h-44',
  }: {
    className?: string;
    captionLight?: boolean;
  }) => {
    const isLightGradient = getContrastTextColor(imageryPreset.gradientTo) === '#090D16';
    return (
      <div
        style={{
          borderColor: palette.border,
          backgroundImage: showHeroImage
            ? undefined
            : `linear-gradient(135deg, ${imageryPreset.gradientFrom}, ${imageryPreset.gradientTo})`,
        }}
        className={`relative flex flex-col items-center justify-center overflow-hidden border ${className}`}
      >
        {showHeroImage ? (
          <>
            <img
              src={activeImageUrl}
              alt={`${brandName} — ${imageryPreset.heroCaption}`}
              referrerPolicy="no-referrer"
              onError={() => markUrlFailed(activeImageUrl)}
              className="h-full w-full object-cover object-center transition-transform duration-300"
            />
            <div
              style={{
                background: `linear-gradient(to top, rgba(9, 13, 22, 0.85) 0%, ${imageryPreset.gradientFrom}40 45%, transparent 100%)`,
              }}
              className="absolute inset-0"
            />
            <div className="absolute inset-x-0 bottom-0 px-3 py-2">
              <p className="text-[11px] font-medium text-white drop-shadow-sm">
                {imageryPreset.heroCaption}
              </p>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center p-4 text-center">
            <MotifArtwork motif={imageryPreset.motif} accent={palette.accent} />
            <p
              style={{ color: isLightGradient ? '#334155' : '#E2E8F0' }}
              className="mt-1 text-[11px] font-medium"
            >
              {imageryPreset.heroCaption}
            </p>
          </div>
        )}
      </div>
    );
  };

  const StandardContactRow = ({ surfaceBg = true }: { surfaceBg?: boolean }) => (
    <div
      ref={setRef('contact')}
      data-testid="template-section-contact"
      style={{ backgroundColor: surfaceBg ? palette.surface : palette.background }}
      className="px-5 py-6"
    >
      <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
        Contact Information
      </h4>
      <div className={`mt-3 grid gap-3 text-xs ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
        <div className="flex items-start gap-2">
          <MapPin style={{ color: palette.accent }} className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Visit Us</p>
            <p style={{ color: palette.mutedText }}>
              {template.contact.address}, {template.contact.city}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Phone style={{ color: palette.accent }} className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Call / WhatsApp</p>
            <p style={{ color: palette.mutedText }}>{template.contact.phone}</p>
            <p style={{ color: palette.mutedText }} className="mt-0.5 inline-flex items-center gap-1">
              <Mail className="h-3 w-3" aria-hidden="true" />
              {template.contact.email}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Clock style={{ color: palette.accent }} className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Opening Hours</p>
            <p style={{ color: palette.mutedText }}>{template.contact.hours}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderGalleryTile = (item: { title: string; caption: string }, idx: number, heightClass = 'h-20') => {
    const tileUrl = getTemplateGalleryImage(template.id, idx);
    const showTileImage = Boolean(tileUrl) && !failedUrls[tileUrl];

    return (
      <div
        style={{
          backgroundImage: showTileImage
            ? undefined
            : `linear-gradient(${120 + idx * 25}deg, ${imageryPreset.gradientFrom}, ${imageryPreset.gradientTo})`,
        }}
        className={`relative flex ${heightClass} items-center justify-center overflow-hidden`}
      >
        {showTileImage ? (
          <>
            <img
              src={tileUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              onError={() => markUrlFailed(tileUrl)}
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </>
        ) : (
          <span style={{ color: palette.accent }} className="opacity-85">
            <CategoryGlyph motif={imageryPreset.motif} />
          </span>
        )}
      </div>
    );
  };

  const renderVariantBody = (): ReactNode => {
    switch (template.layoutVariant) {
      /* 1. FITZONE GYM — Athletic Split Poster + Numbered Membership Tiers */
      case 'athletic-split':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{
                borderColor: palette.border,
                backgroundImage: `linear-gradient(135deg, ${imageryPreset.gradientFrom}55, ${palette.background})`,
              }}
              className="border-b px-5 py-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b" style={{ borderColor: palette.border }}>
                <span style={{ color: palette.accent }} className="text-[11px] font-extrabold uppercase tracking-widest">
                  {tagline}
                </span>
                <span style={{ color: palette.mutedText }} className="font-mono text-[11px] font-bold">
                  {template.about.highlightStat}
                </span>
              </div>

              <div className={`mt-5 grid gap-5 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
                <div className={isMobile ? '' : 'md:col-span-7'}>
                  <h3
                    style={{ fontFamily: font.headingFont }}
                    className="text-3xl font-extrabold uppercase leading-[1.08] tracking-tight sm:text-4xl"
                  >
                    {template.heroHeadline}
                  </h3>
                  <p style={{ color: palette.mutedText }} className="mt-3 text-xs leading-relaxed sm:text-sm">
                    {template.heroSubcopy}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span
                      style={{ backgroundColor: palette.accent, color: palette.accentText }}
                      className="inline-flex items-center rounded-sm px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider"
                    >
                      {template.ctaLabel}
                    </span>
                    <span style={{ color: palette.text }} className="text-xs font-semibold">
                      5:00 AM – 10:00 PM Daily
                    </span>
                  </div>
                </div>
                <div className={isMobile ? '' : 'md:col-span-5'}>
                  <HeroVisualBox className="h-44 rounded-sm" captionLight />
                </div>
              </div>
            </div>

            {/* Stacked Horizontal Numbered Pricing Strips */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 style={{ fontFamily: font.headingFont }} className="text-xl font-extrabold uppercase tracking-wide">
                  Training Memberships
                </h4>
                <span style={{ color: palette.accent }} className="font-mono text-[11px] font-bold uppercase">
                  No Joining Fee
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {template.services.map((service, idx) => (
                  <div
                    key={service.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className={`flex gap-3 rounded-sm border p-3.5 ${
                      isMobile ? 'flex-col' : 'items-center justify-between'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        style={{ color: palette.accent, fontFamily: font.headingFont }}
                        className="font-mono text-2xl font-black tabular-nums"
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <p style={{ fontFamily: font.headingFont }} className="text-sm font-bold uppercase tracking-wide">
                          {service.title}
                        </p>
                        <p style={{ color: palette.mutedText }} className="mt-0.5 text-xs">
                          {service.description}
                        </p>
                      </div>
                    </div>
                    <span
                      style={{ backgroundColor: palette.background, borderColor: palette.border, color: palette.accent }}
                      className="shrink-0 rounded-sm border px-3 py-1.5 font-mono text-xs font-extrabold tabular-nums"
                    >
                      {service.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Coach Manifesto */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-6"
            >
              <p style={{ color: palette.accent }} className="text-[11px] font-bold uppercase tracking-widest">
                {template.about.established}
              </p>
              <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-xl font-extrabold uppercase">
                {template.about.heading}
              </h4>
              <p style={{ color: palette.mutedText }} className="mt-2 max-w-2xl text-xs leading-relaxed sm:text-sm">
                {template.about.story}
              </p>
            </div>

            {/* Bold 2x2 Facility Grid */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-extrabold uppercase">
                Floor &amp; Zones
              </h4>
              <div className={`mt-3 grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="flex items-center gap-3 overflow-hidden rounded-sm border p-2.5"
                  >
                    <div className="w-20 shrink-0 overflow-hidden rounded-sm">
                      {renderGalleryTile(item, idx, 'h-14')}
                    </div>
                    <div>
                      <p style={{ fontFamily: font.headingFont }} className="text-xs font-bold uppercase">
                        {item.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-[11px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );

      /* 2. THE BREW HOUSE CAFE — Centered Editorial Menu + Dotted Leader Prices */
      case 'editorial-menu':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-8 text-center"
            >
              <p style={{ color: palette.accent }} className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                {tagline}
              </p>
              <h3
                style={{ fontFamily: font.headingFont }}
                className="mx-auto mt-2.5 max-w-xl text-2xl font-bold leading-snug sm:text-3xl"
              >
                {template.heroHeadline}
              </h3>
              <p style={{ color: palette.mutedText }} className="mx-auto mt-2.5 max-w-lg text-xs leading-relaxed sm:text-sm">
                {template.heroSubcopy}
              </p>

              <div className="mx-auto mt-5 max-w-md">
                <HeroVisualBox className="h-40 rounded-t-full" />
              </div>

              <div className="mt-5">
                <span
                  style={{ backgroundColor: palette.accent, color: palette.accentText }}
                  className="inline-flex items-center rounded-full px-6 py-2 text-xs font-bold tracking-wide"
                >
                  {template.ctaLabel}
                </span>
              </div>
            </div>

            {/* Printed Bistro Dotted Menu */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <div
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                className="mx-auto max-w-2xl rounded-2xl border p-5"
              >
                <div className="border-b pb-3 text-center" style={{ borderColor: palette.border }}>
                  <p style={{ color: palette.accent }} className="text-[10px] font-bold uppercase tracking-[0.2em]">
                    Freshly Prepared Daily
                  </p>
                  <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-xl font-bold">
                    Café &amp; Kitchen Menu
                  </h4>
                </div>

                <div className="mt-4 space-y-4">
                  {template.services.map((service) => (
                    <div key={service.title}>
                      <div className="flex items-baseline gap-2">
                        <span style={{ fontFamily: font.headingFont }} className="text-sm font-bold">
                          {service.title}
                        </span>
                        <span className="flex-1 border-b border-dotted" style={{ borderColor: palette.border }} />
                        <span style={{ color: palette.accent }} className="font-mono text-xs font-bold tabular-nums">
                          {service.price}
                        </span>
                      </div>
                      <p style={{ color: palette.mutedText }} className="mt-1 text-xs leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Editorial Pull-Quote About */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-7 text-center"
            >
              <p style={{ color: palette.accent }} className="text-xs font-bold">
                {template.about.established} · {template.about.highlightStat}
              </p>
              <h4 style={{ fontFamily: font.headingFont }} className="mx-auto mt-1.5 max-w-lg text-lg font-bold italic">
                &ldquo;{template.about.heading}&rdquo;
              </h4>
              <p style={{ color: palette.mutedText }} className="mx-auto mt-2 max-w-xl text-xs leading-relaxed sm:text-sm">
                {template.about.story}
              </p>
            </div>

            {/* Staggered 2-Col Bakery Showcase */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-center text-lg font-bold">
                From Our Roastery &amp; Oven
              </h4>
              <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="flex items-center gap-3 rounded-xl border p-2.5"
                  >
                    <div className="w-20 shrink-0 overflow-hidden rounded-lg">
                      {renderGalleryTile(item, idx, 'h-16')}
                    </div>
                    <div>
                      <p style={{ fontFamily: font.headingFont }} className="text-xs font-bold">
                        {item.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-[11px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow surfaceBg={false} />
          </>
        );

      /* 3. PIXELARENA GAMING — Esports HUD + Spec Bar + Rate Matrix */
      case 'esports-hud':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              {/* Telemetry HUD Spec Strip */}
              <div
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-[10px]"
              >
                <span style={{ color: palette.accent }} className="font-bold">
                  LIVE LAN STATUS: OPEN TILL 1 AM
                </span>
                <span style={{ color: palette.mutedText }}>RTX 4070 · 240HZ · 1 GBPS FIBER</span>
              </div>

              <div className={`grid gap-5 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
                <div className={isMobile ? '' : 'md:col-span-5'}>
                  <HeroVisualBox className="h-44 rounded-lg" captionLight />
                </div>
                <div className={isMobile ? '' : 'md:col-span-7'}>
                  <p style={{ color: palette.accent }} className="font-mono text-xs font-bold">
                    {tagline}
                  </p>
                  <h3
                    style={{ fontFamily: font.headingFont }}
                    className="mt-1.5 text-2xl font-extrabold uppercase leading-tight sm:text-3xl"
                  >
                    {template.heroHeadline}
                  </h3>
                  <p style={{ color: palette.mutedText }} className="mt-2 text-xs leading-relaxed sm:text-sm">
                    {template.heroSubcopy}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span
                      style={{ backgroundColor: palette.accent, color: palette.accentText }}
                      className="inline-flex items-center rounded px-4 py-2 text-xs font-bold uppercase tracking-wider"
                    >
                      {template.ctaLabel}
                    </span>
                    <span
                      style={{ borderColor: palette.border, color: palette.text }}
                      className="rounded border px-3 py-1.5 font-mono text-[11px] font-bold"
                    >
                      {template.about.highlightStat}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing Top-Border Rate Columns */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-extrabold uppercase tracking-wide">
                Arena Passes &amp; Hourly Slots
              </h4>
              <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : isTablet ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
                {template.services.map((service, idx) => (
                  <div
                    key={service.title}
                    style={{
                      backgroundColor: palette.surface,
                      borderColor: idx === 1 ? palette.accent : palette.border,
                      borderTopColor: palette.accent,
                    }}
                    className="rounded-lg border border-t-2 p-4"
                  >
                    <p style={{ color: palette.mutedText }} className="font-mono text-[10px]">
                      ZONE 0{idx + 1}
                    </p>
                    <p style={{ fontFamily: font.headingFont }} className="mt-1 text-base font-bold uppercase">
                      {service.title}
                    </p>
                    <p style={{ color: palette.accent }} className="mt-1.5 font-mono text-lg font-black tabular-nums">
                      {service.price}
                    </p>
                    <p style={{ color: palette.mutedText }} className="mt-2 text-xs leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* About */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="max-w-xl">
                  <p style={{ color: palette.accent }} className="font-mono text-[11px] font-bold">
                    {template.about.established}
                  </p>
                  <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-lg font-bold">
                    {template.about.heading}
                  </h4>
                  <p style={{ color: palette.mutedText }} className="mt-1.5 text-xs leading-relaxed">
                    {template.about.story}
                  </p>
                </div>
                <div style={{ borderColor: palette.border, backgroundColor: palette.background }} className="rounded-lg border px-4 py-3 text-center">
                  <p style={{ color: palette.accent }} className="font-mono text-xl font-black">
                    40+
                  </p>
                  <p style={{ color: palette.mutedText }} className="text-[10px] uppercase">
                    Tournament Rigs
                  </p>
                </div>
              </div>
            </div>

            {/* 4-Panel Zone Gallery */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-base font-bold uppercase">
                Arena Zones
              </h4>
              <div className={`mt-3 grid gap-2.5 ${isMobile ? 'grid-cols-2' : 'sm:grid-cols-4'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="overflow-hidden rounded-lg border"
                  >
                    {renderGalleryTile(item, idx, 'h-16')}
                    <div className="p-2">
                      <p style={{ color: palette.accent }} className="font-mono text-[9px] font-bold">
                        BAY-0{idx + 1}
                      </p>
                      <p style={{ fontFamily: font.headingFont }} className="text-xs font-bold">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );

      /* 4. AROGYA CLINIC — Calm Patient Intro + Transparent Fee Ledger Table */
      case 'clinical-clean':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-7"
            >
              <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
                <div className={isMobile ? '' : 'md:col-span-6'}>
                  <span
                    style={{ backgroundColor: palette.surface, borderColor: palette.border, color: palette.accent }}
                    className="inline-block rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
                  >
                    {template.about.established} · {template.about.highlightStat}
                  </span>
                  <h3
                    style={{ fontFamily: font.headingFont }}
                    className="mt-3 text-2xl font-bold leading-snug sm:text-3xl"
                  >
                    {template.heroHeadline}
                  </h3>
                  <p style={{ color: palette.mutedText }} className="mt-2.5 text-xs leading-relaxed sm:text-sm">
                    {template.heroSubcopy}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span
                      style={{ backgroundColor: palette.accent, color: palette.accentText }}
                      className="inline-flex items-center rounded-xl px-5 py-2.5 text-xs font-bold"
                    >
                      {template.ctaLabel}
                    </span>
                    <span style={{ color: palette.mutedText }} className="text-xs">
                      {template.contact.phone}
                    </span>
                  </div>
                </div>

                <div className={isMobile ? '' : 'md:col-span-6'}>
                  <div
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="overflow-hidden rounded-2xl border p-2"
                  >
                    <HeroVisualBox className="h-40 rounded-xl" />
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Patient Fee Schedule Ledger */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                  Transparent Treatment &amp; Fee Schedule
                </h4>
                <span style={{ color: palette.accent }} className="text-xs font-semibold">
                  Zero Hidden Charges
                </span>
              </div>

              <div
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                className="mt-4 divide-y overflow-hidden rounded-2xl border"
              >
                {template.services.map((service) => (
                  <div
                    key={service.title}
                    style={{ borderColor: palette.border }}
                    className={`flex gap-3 p-4 ${isMobile ? 'flex-col' : 'items-center justify-between'}`}
                  >
                    <div className="max-w-lg">
                      <p style={{ fontFamily: font.headingFont }} className="text-sm font-bold">
                        {service.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-1 text-xs leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <span
                      style={{ color: palette.accent, backgroundColor: palette.background }}
                      className="shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-bold tabular-nums"
                    >
                      {service.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Doctors Credentials */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-6"
            >
              <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-2 md:items-center'}`}>
                <div>
                  <p style={{ color: palette.accent }} className="text-xs font-bold">
                    Doctor-Led Practice
                  </p>
                  <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-lg font-bold">
                    {template.about.heading}
                  </h4>
                </div>
                <p style={{ color: palette.mutedText }} className="text-xs leading-relaxed sm:text-sm">
                  {template.about.story}
                </p>
              </div>
            </div>

            {/* Facility Gallery */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                Sterile Suites &amp; Diagnostics
              </h4>
              <div className={`mt-3 grid gap-3 ${isMobile ? 'grid-cols-2' : 'sm:grid-cols-4'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="overflow-hidden rounded-2xl border p-1.5"
                  >
                    <div className="overflow-hidden rounded-xl">
                      {renderGalleryTile(item, idx, 'h-20')}
                    </div>
                    <div className="p-2">
                      <p style={{ fontFamily: font.headingFont }} className="text-xs font-bold">
                        {item.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-[10px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );

      /* 5. VASTRA BOUTIQUE — Gallery-First Bridal Atelier Lookbook */
      case 'luxury-lookbook':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-7"
            >
              <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
                <div className={isMobile ? '' : 'md:col-span-6'}>
                  <div
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="border p-2.5"
                  >
                    <HeroVisualBox className="h-52 rounded-none" />
                  </div>
                </div>

                <div className={isMobile ? '' : 'md:col-span-6'}>
                  <p style={{ color: palette.accent }} className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    {tagline}
                  </p>
                  <h3
                    style={{ fontFamily: font.headingFont }}
                    className="mt-2.5 text-2xl font-bold leading-snug sm:text-3xl"
                  >
                    {template.heroHeadline}
                  </h3>
                  <p style={{ color: palette.mutedText }} className="mt-2.5 text-xs leading-relaxed sm:text-sm">
                    {template.heroSubcopy}
                  </p>
                  <div className="mt-5 flex items-center gap-4">
                    <span
                      style={{ backgroundColor: palette.accent, color: palette.accentText }}
                      className="inline-flex items-center px-5 py-2.5 text-xs font-bold tracking-wider"
                    >
                      {template.ctaLabel}
                    </span>
                    <span style={{ color: palette.accent }} className="text-xs font-semibold">
                      {template.about.highlightStat}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Hairline Atelier Offerings */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-center text-xl font-bold">
                Atelier Services &amp; Trousseau Curation
              </h4>
              <div
                style={{ borderColor: palette.border }}
                className={`mt-5 grid gap-5 ${isMobile ? 'grid-cols-1 divide-y' : 'sm:grid-cols-3 sm:divide-x'}`}
              >
                {template.services.map((service) => (
                  <div key={service.title} className={isMobile ? 'pt-3 first:pt-0' : 'sm:px-4 first:pl-0 last:pr-0'}>
                    <p style={{ color: palette.accent }} className="font-mono text-xs font-bold tabular-nums">
                      {service.price}
                    </p>
                    <p style={{ fontFamily: font.headingFont }} className="mt-1 text-base font-bold">
                      {service.title}
                    </p>
                    <p style={{ color: palette.mutedText }} className="mt-1.5 text-xs leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Heritage Weaver Story */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <div className="mx-auto max-w-2xl text-center">
                <p style={{ color: palette.accent }} className="text-[11px] font-bold uppercase tracking-[0.2em]">
                  {template.about.established}
                </p>
                <h4 style={{ fontFamily: font.headingFont }} className="mt-1.5 text-xl font-bold">
                  {template.about.heading}
                </h4>
                <p style={{ color: palette.mutedText }} className="mt-2 text-xs leading-relaxed sm:text-sm">
                  {template.about.story}
                </p>
              </div>
            </div>

            {/* 2x2 Framed Lookbook Grid */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                Bridal &amp; Festive Lookbook
              </h4>
              <div className={`mt-4 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="border p-2.5"
                  >
                    {renderGalleryTile(item, idx, 'h-24')}
                    <div className="pt-2.5">
                      <p style={{ fontFamily: font.headingFont }} className="text-sm font-bold">
                        {item.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-xs">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );

      /* 6. AURA SALON & SPA — Serene Arched Windows + Calm Ritual Menu */
      case 'soft-spa-arch':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-8"
            >
              <div className={`grid gap-6 ${isMobile ? 'grid-cols-1 text-center' : 'md:grid-cols-12 md:items-center'}`}>
                <div className={isMobile ? '' : 'md:col-span-7'}>
                  <p style={{ color: palette.accent }} className="text-xs font-semibold">
                    {tagline}
                  </p>
                  <h3
                    style={{ fontFamily: font.headingFont }}
                    className="mt-2 text-2xl font-bold leading-snug sm:text-3xl"
                  >
                    {template.heroHeadline}
                  </h3>
                  <p style={{ color: palette.mutedText }} className="mt-2.5 text-xs leading-relaxed sm:text-sm">
                    {template.heroSubcopy}
                  </p>
                  <div className="mt-5">
                    <span
                      style={{ backgroundColor: palette.accent, color: palette.accentText }}
                      className="inline-flex items-center rounded-full px-6 py-2.5 text-xs font-bold"
                    >
                      {template.ctaLabel}
                    </span>
                  </div>
                </div>

                <div className={`${isMobile ? 'mx-auto w-48' : 'md:col-span-5 flex justify-center'}`}>
                  <HeroVisualBox className="h-48 w-44 rounded-t-full" />
                </div>
              </div>
            </div>

            {/* Serene 2-Column Ritual Menu */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-6"
            >
              <div className="flex items-baseline justify-between">
                <h4 style={{ fontFamily: font.headingFont }} className="text-xl font-bold">
                  Hair, Skin &amp; Bridal Rituals
                </h4>
                <span style={{ color: palette.accent }} className="text-xs font-semibold">
                  Botanical Care
                </span>
              </div>

              <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
                {template.services.map((service) => (
                  <div
                    key={service.title}
                    style={{ backgroundColor: palette.background, borderColor: palette.border }}
                    className="rounded-2xl border p-4"
                  >
                    <span
                      style={{ backgroundColor: palette.surface, color: palette.accent, borderColor: palette.border }}
                      className="inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums"
                    >
                      {service.price}
                    </span>
                    <p style={{ fontFamily: font.headingFont }} className="mt-2.5 text-sm font-bold">
                      {service.title}
                    </p>
                    <p style={{ color: palette.mutedText }} className="mt-1 text-xs leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Founder Note */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6 text-center"
            >
              <p style={{ color: palette.accent }} className="text-xs font-bold">
                {template.about.established} · {template.about.highlightStat}
              </p>
              <h4 style={{ fontFamily: font.headingFont }} className="mx-auto mt-1 max-w-lg text-lg font-bold">
                {template.about.heading}
              </h4>
              <p style={{ color: palette.mutedText }} className="mx-auto mt-2 max-w-xl text-xs leading-relaxed">
                {template.about.story}
              </p>
            </div>

            {/* Arched Portrait Gallery */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-center text-lg font-bold">
                Inside the Studio
              </h4>
              <div className={`mt-4 grid gap-4 ${isMobile ? 'grid-cols-2' : 'sm:grid-cols-4'}`}>
                {template.gallery.map((item, idx) => (
                  <div key={item.title} className="text-center">
                    <div
                      style={{ borderColor: palette.border }}
                      className="mx-auto overflow-hidden rounded-t-full border"
                    >
                      {renderGalleryTile(item, idx, 'h-24')}
                    </div>
                    <p style={{ fontFamily: font.headingFont }} className="mt-2 text-xs font-bold">
                      {item.title}
                    </p>
                    <p style={{ color: palette.mutedText }} className="text-[10px]">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );

      /* 7. VIDYA COACHING ACADEMY — Structured Portal + KPI Proof Bar */
      case 'academic-portal':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              {/* Academic Proof KPI Strip */}
              <div
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                className="mb-5 grid grid-cols-3 divide-x rounded-xl border text-center"
              >
                <div className="p-2.5">
                  <p style={{ color: palette.accent, fontFamily: font.headingFont }} className="text-base font-extrabold">
                    96%
                  </p>
                  <p style={{ color: palette.mutedText }} className="text-[10px]">
                    Board Distinction
                  </p>
                </div>
                <div style={{ borderColor: palette.border }} className="p-2.5">
                  <p style={{ fontFamily: font.headingFont }} className="text-base font-extrabold">
                    Max 25
                  </p>
                  <p style={{ color: palette.mutedText }} className="text-[10px]">
                    Students / Batch
                  </p>
                </div>
                <div style={{ borderColor: palette.border }} className="p-2.5">
                  <p style={{ fontFamily: font.headingFont }} className="text-base font-extrabold">
                    Weekly
                  </p>
                  <p style={{ color: palette.mutedText }} className="text-[10px]">
                    Parent Reports
                  </p>
                </div>
              </div>

              <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
                <div className={isMobile ? '' : 'md:col-span-7'}>
                  <p style={{ color: palette.accent }} className="text-xs font-bold">
                    {tagline}
                  </p>
                  <h3
                    style={{ fontFamily: font.headingFont }}
                    className="mt-1.5 text-2xl font-bold leading-tight sm:text-3xl"
                  >
                    {template.heroHeadline}
                  </h3>
                  <p style={{ color: palette.mutedText }} className="mt-2.5 text-xs leading-relaxed sm:text-sm">
                    {template.heroSubcopy}
                  </p>
                  <div className="mt-4">
                    <span
                      style={{ backgroundColor: palette.accent, color: palette.accentText }}
                      className="inline-flex items-center rounded-lg px-5 py-2.5 text-xs font-bold"
                    >
                      {template.ctaLabel}
                    </span>
                  </div>
                </div>
                <div className={isMobile ? '' : 'md:col-span-5'}>
                  <HeroVisualBox className="h-40 rounded-xl" />
                </div>
              </div>
            </div>

            {/* Structured Batch Fee Rows */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                2026–27 Academic Batches &amp; Fee Structure
              </h4>
              <div className="mt-4 space-y-2.5">
                {template.services.map((service, idx) => (
                  <div
                    key={service.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className={`flex gap-3 rounded-xl border p-4 ${
                      isMobile ? 'flex-col' : 'items-center justify-between'
                    }`}
                  >
                    <div>
                      <span
                        style={{ color: palette.accent }}
                        className="text-[10px] font-bold uppercase tracking-wider"
                      >
                        Batch 0{idx + 1} · Admissions Open
                      </span>
                      <p style={{ fontFamily: font.headingFont }} className="mt-0.5 text-sm font-bold">
                        {service.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-xs">
                        {service.description}
                      </p>
                    </div>
                    <span
                      style={{ backgroundColor: palette.accent, color: palette.accentText }}
                      className="shrink-0 rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold tabular-nums"
                    >
                      {service.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Faculty Mentorship */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-6"
            >
              <p style={{ color: palette.accent }} className="text-xs font-bold">
                {template.about.established}
              </p>
              <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-lg font-bold">
                {template.about.heading}
              </h4>
              <p style={{ color: palette.mutedText }} className="mt-2 text-xs leading-relaxed sm:text-sm">
                {template.about.story}
              </p>
            </div>

            {/* 2x2 Campus & Toppers Wall */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                Classrooms &amp; Student Achievements
              </h4>
              <div className={`mt-3 grid gap-3 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="flex items-center gap-3 rounded-xl border p-2.5"
                  >
                    <div className="w-20 shrink-0 overflow-hidden rounded-lg">
                      {renderGalleryTile(item, idx, 'h-16')}
                    </div>
                    <div>
                      <p style={{ fontFamily: font.headingFont }} className="text-xs font-bold">
                        {item.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-[11px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );

      /* 8. SWAD DARBAR KITCHEN — Royal Framed Feast + Direct Ordering */
      case 'royal-spice-card':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <div
                style={{ borderColor: palette.accent, backgroundColor: palette.surface }}
                className="rounded-xl border p-5"
              >
                <div className={`grid gap-5 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
                  <div className={isMobile ? '' : 'md:col-span-7'}>
                    <span
                      style={{ backgroundColor: palette.background, color: palette.accent, borderColor: palette.border }}
                      className="inline-block rounded border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest"
                    >
                      {template.about.established} · Zero Swiggy/Zomato Markup
                    </span>
                    <h3
                      style={{ fontFamily: font.headingFont }}
                      className="mt-2.5 text-2xl font-bold leading-tight sm:text-3xl"
                    >
                      {template.heroHeadline}
                    </h3>
                    <p style={{ color: palette.mutedText }} className="mt-2 text-xs leading-relaxed sm:text-sm">
                      {template.heroSubcopy}
                    </p>
                    <div className="mt-4">
                      <span
                        style={{ backgroundColor: palette.accent, color: palette.accentText }}
                        className="inline-flex items-center rounded-lg px-5 py-2.5 text-xs font-bold"
                      >
                        {template.ctaLabel}
                      </span>
                    </div>
                  </div>
                  <div className={isMobile ? '' : 'md:col-span-5'}>
                    <HeroVisualBox className="h-44 rounded-lg" captionLight />
                  </div>
                </div>
              </div>
            </div>

            {/* Royal Thali & Handi Feast Cards */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <div className="text-center">
                <p style={{ color: palette.accent }} className="text-[11px] font-bold uppercase tracking-widest">
                  Direct Kitchen Prices
                </p>
                <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-xl font-bold">
                  Signature Thalis &amp; Dum Combos
                </h4>
              </div>

              <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
                {template.services.map((service) => (
                  <div
                    key={service.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="flex flex-col justify-between rounded-xl border p-4"
                  >
                    <div>
                      <p style={{ fontFamily: font.headingFont }} className="text-sm font-bold">
                        {service.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-1.5 text-xs leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-3 border-t pt-2.5 flex items-center justify-between" style={{ borderColor: palette.border }}>
                      <span style={{ color: palette.accent }} className="font-mono text-sm font-extrabold tabular-nums">
                        {service.price}
                      </span>
                      <span style={{ color: palette.mutedText }} className="text-[10px] font-semibold">
                        Order Hot
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Kitchen Story */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-xl">
                  <p style={{ color: palette.accent }} className="text-xs font-bold">
                    {template.about.highlightStat}
                  </p>
                  <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-lg font-bold">
                    {template.about.heading}
                  </h4>
                  <p style={{ color: palette.mutedText }} className="mt-1.5 text-xs leading-relaxed">
                    {template.about.story}
                  </p>
                </div>
              </div>
            </div>

            {/* Dish Gallery */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                From the Tandoor
              </h4>
              <div className={`mt-3 grid gap-3 ${isMobile ? 'grid-cols-2' : 'sm:grid-cols-4'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="overflow-hidden rounded-xl border"
                  >
                    {renderGalleryTile(item, idx, 'h-20')}
                    <div className="p-2.5">
                      <p style={{ fontFamily: font.headingFont }} className="text-xs font-bold">
                        {item.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-[10px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );

      /* 9. DIGITAL HUB & CARE — Precision Tech Storefront & Stock Catalog */
      case 'tech-catalog-grid':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <div
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-1.5 text-[11px]"
              >
                <span style={{ color: palette.accent }} className="font-bold">
                  21-Point Hardware QC · GST Invoice Included
                </span>
                <span style={{ color: palette.mutedText }} className="font-mono">
                  {template.about.highlightStat}
                </span>
              </div>

              <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
                <div className={isMobile ? '' : 'md:col-span-7'}>
                  <p style={{ color: palette.accent }} className="text-xs font-semibold">
                    {tagline}
                  </p>
                  <h3
                    style={{ fontFamily: font.headingFont }}
                    className="mt-1.5 text-2xl font-bold leading-tight sm:text-3xl"
                  >
                    {template.heroHeadline}
                  </h3>
                  <p style={{ color: palette.mutedText }} className="mt-2.5 text-xs leading-relaxed sm:text-sm">
                    {template.heroSubcopy}
                  </p>
                  <div className="mt-4">
                    <span
                      style={{ backgroundColor: palette.accent, color: palette.accentText }}
                      className="inline-flex items-center rounded-md px-5 py-2 text-xs font-bold"
                    >
                      {template.ctaLabel}
                    </span>
                  </div>
                </div>
                <div className={isMobile ? '' : 'md:col-span-5'}>
                  <HeroVisualBox className="h-44 rounded-md" />
                </div>
              </div>
            </div>

            {/* Hardware & Repair Catalog Cards */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <div className="flex items-baseline justify-between">
                <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                  In-Stock Systems &amp; Express Repair Menu
                </h4>
                <span style={{ color: palette.mutedText }} className="text-xs">
                  Chandigarh Pickup &amp; Drop
                </span>
              </div>
              <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
                {template.services.map((service) => (
                  <div
                    key={service.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="flex flex-col justify-between rounded-md border p-4"
                  >
                    <div>
                      <span
                        style={{ backgroundColor: palette.background, color: palette.accent, borderColor: palette.border }}
                        className="inline-block rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase"
                      >
                        In Stock / Ready
                      </span>
                      <p style={{ fontFamily: font.headingFont }} className="mt-2 text-sm font-bold">
                        {service.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-1 text-xs leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <p style={{ color: palette.accent }} className="mt-3 font-mono text-sm font-extrabold tabular-nums">
                      {service.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-6"
            >
              <div className="grid gap-4 md:grid-cols-12 md:items-center">
                <div className="md:col-span-8">
                  <p style={{ color: palette.accent }} className="text-xs font-bold">
                    {template.about.established}
                  </p>
                  <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-lg font-bold">
                    {template.about.heading}
                  </h4>
                  <p style={{ color: palette.mutedText }} className="mt-1.5 text-xs leading-relaxed">
                    {template.about.story}
                  </p>
                </div>
                <div
                  style={{ borderColor: palette.border, backgroundColor: palette.background }}
                  className="rounded-md border p-3.5 text-center md:col-span-4"
                >
                  <p style={{ color: palette.accent }} className="font-mono text-lg font-bold">
                    {template.about.highlightStat}
                  </p>
                  <p style={{ color: palette.mutedText }} className="text-[11px]">
                    All Refurbished Laptops
                  </p>
                </div>
              </div>
            </div>

            {/* 2-Column Showroom Bays */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                Repair Bench &amp; Inventory Bays
              </h4>
              <div className={`mt-3 grid gap-3 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="flex items-center gap-3 rounded-md border p-2.5"
                  >
                    <div className="w-20 shrink-0 overflow-hidden rounded">
                      {renderGalleryTile(item, idx, 'h-14')}
                    </div>
                    <div>
                      <p style={{ fontFamily: font.headingFont }} className="text-xs font-bold">
                        {item.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-[11px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );

      /* 10. NIRMAN SPACES & HOMES — Widescreen Architectural Folio */
      case 'architectural-folio':
        return (
          <>
            <div
              ref={setRef('home')}
              data-testid="template-section-home"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              {/* Widescreen Top Architectural Render */}
              <HeroVisualBox className="h-44 w-full rounded-xl" captionLight />

              <div className={`mt-5 grid gap-5 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-end'}`}>
                <div className={isMobile ? '' : 'md:col-span-8'}>
                  <p style={{ color: palette.accent }} className="text-xs font-semibold tracking-wider uppercase">
                    {tagline}
                  </p>
                  <h3
                    style={{ fontFamily: font.headingFont }}
                    className="mt-1.5 text-2xl font-bold leading-tight sm:text-3xl"
                  >
                    {template.heroHeadline}
                  </h3>
                  <p style={{ color: palette.mutedText }} className="mt-2 text-xs leading-relaxed sm:text-sm">
                    {template.heroSubcopy}
                  </p>
                </div>
                <div className={`${isMobile ? '' : 'md:col-span-4 md:text-right'}`}>
                  <span
                    style={{ backgroundColor: palette.accent, color: palette.accentText }}
                    className="inline-flex items-center rounded-lg px-5 py-2.5 text-xs font-bold"
                  >
                    {template.ctaLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Brass-Numbered Architectural Scope Grid */}
            <div
              ref={setRef('services')}
              data-testid="template-section-services"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                Turnkey Packages &amp; Itemized BOQ Scopes
              </h4>
              <div className={`mt-4 grid gap-4 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
                {template.services.map((service, idx) => (
                  <div
                    key={service.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border, borderTopColor: palette.accent }}
                    className="rounded-lg border border-t-2 p-4"
                  >
                    <p style={{ color: palette.accent }} className="font-mono text-xs font-bold">
                      SCOPE 0{idx + 1}
                    </p>
                    <p style={{ fontFamily: font.headingFont }} className="mt-1 text-sm font-bold">
                      {service.title}
                    </p>
                    <p style={{ color: palette.accent }} className="mt-1 font-mono text-xs font-extrabold tabular-nums">
                      {service.price}
                    </p>
                    <p style={{ color: palette.mutedText }} className="mt-2 text-xs leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Handover Guarantee Banner */}
            <div
              ref={setRef('about')}
              data-testid="template-section-about"
              style={{ borderColor: palette.border, backgroundColor: palette.surface }}
              className="border-b px-5 py-6"
            >
              <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
                <div className={isMobile ? '' : 'md:col-span-8'}>
                  <p style={{ color: palette.accent }} className="text-xs font-bold uppercase tracking-wider">
                    {template.about.established}
                  </p>
                  <h4 style={{ fontFamily: font.headingFont }} className="mt-1 text-lg font-bold">
                    {template.about.heading}
                  </h4>
                  <p style={{ color: palette.mutedText }} className="mt-1.5 text-xs leading-relaxed">
                    {template.about.story}
                  </p>
                </div>
                <div
                  style={{ borderColor: palette.border, backgroundColor: palette.background }}
                  className={`${isMobile ? '' : 'md:col-span-4'} rounded-lg border p-4 text-center`}
                >
                  <p style={{ color: palette.accent, fontFamily: font.headingFont }} className="text-xl font-extrabold">
                    {template.about.highlightStat}
                  </p>
                  <p style={{ color: palette.mutedText }} className="mt-1 text-[11px]">
                    Fixed 45-Day Delivery
                  </p>
                </div>
              </div>
            </div>

            {/* Completed Interiors Portfolio */}
            <div
              ref={setRef('gallery')}
              data-testid="template-section-gallery"
              style={{ borderColor: palette.border }}
              className="border-b px-5 py-6"
            >
              <h4 style={{ fontFamily: font.headingFont }} className="text-lg font-bold">
                Completed Residences Portfolio
              </h4>
              <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-2' : 'sm:grid-cols-4'}`}>
                {template.gallery.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    className="overflow-hidden rounded-lg border"
                  >
                    {renderGalleryTile(item, idx, 'h-20')}
                    <div className="p-2.5">
                      <p style={{ fontFamily: font.headingFont }} className="text-xs font-bold">
                        {item.title}
                      </p>
                      <p style={{ color: palette.mutedText }} className="mt-0.5 text-[10px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <StandardContactRow />
          </>
        );
    }
  };

  const isCenteredBrandHeader =
    template.layoutVariant === 'editorial-menu' || template.layoutVariant === 'luxury-lookbook';

  return (
    <div
      data-testid="template-live-canvas"
      data-layout-variant={template.layoutVariant}
      style={{
        backgroundColor: palette.background,
        color: palette.text,
        fontFamily: font.bodyFont,
      }}
      className="w-full overflow-hidden rounded-xl border border-slate-700/80 shadow-2xl transition-colors duration-200"
    >
      {/* Template Navigation with Interactive Section Jump Pills */}
      <div
        style={{ borderColor: palette.border, backgroundColor: palette.surface }}
        className={`flex flex-wrap items-center gap-2.5 border-b px-4 py-2.5 sm:px-5 ${
          isCenteredBrandHeader ? 'justify-between' : 'justify-between'
        }`}
      >
        <div
          style={{ fontFamily: font.headingFont }}
          className={`flex items-center gap-2 text-sm font-bold tracking-tight whitespace-nowrap shrink-0 ${
            template.layoutVariant === 'athletic-split' || template.layoutVariant === 'esports-hud'
              ? 'uppercase tracking-wider'
              : ''
          }`}
        >
          <span style={{ color: palette.accent }}>
            <CategoryGlyph motif={imageryPreset.motif} />
          </span>
          <span>{brandName}</span>
        </div>

        {previewOnly ? (
          <div className="flex flex-wrap items-center gap-1" aria-hidden="true">
            {SECTION_JUMP_PILLS.map((pill) => {
              const isSelected = activeSection === pill.id;
              return (
                <span
                  key={pill.id}
                  style={
                    isSelected
                      ? {
                          backgroundColor: palette.accent,
                          color: palette.accentText,
                        }
                      : {
                          color: palette.mutedText,
                          borderColor: palette.border,
                        }
                  }
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap shrink-0 sm:px-2.5 sm:py-1 sm:text-[11px] ${
                    isSelected ? 'shadow-sm' : 'border bg-black/5'
                  }`}
                >
                  {pill.label}
                </span>
              );
            })}
          </div>
        ) : (
          <nav
            aria-label="Preview section navigation"
            className="flex flex-wrap items-center gap-1"
          >
            {SECTION_JUMP_PILLS.map((pill) => {
              const isSelected = activeSection === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  data-testid={`canvas-jump-${pill.id}`}
                  onClick={() => handleJumpToSection(pill.id)}
                  style={
                    isSelected
                      ? {
                          backgroundColor: palette.accent,
                          color: palette.accentText,
                        }
                      : {
                          color: palette.mutedText,
                          borderColor: palette.border,
                        }
                  }
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 sm:px-2.5 sm:py-1 sm:text-[11px] ${
                    isSelected ? 'shadow-sm' : 'border bg-black/5 hover:opacity-90'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Scrollable Website Body */}
      <div
        ref={scrollBodyRef}
        onWheel={() => {
          if (autoScroll) onUserInterruptAutoScroll?.();
        }}
        onTouchStart={() => {
          if (autoScroll) onUserInterruptAutoScroll?.();
        }}
        className={
          disableInternalScroll
            ? 'overflow-visible'
            : `${bodyClassName ?? (expanded ? 'max-h-[60vh]' : 'max-h-[560px]')} overflow-y-auto ${
                autoScroll ? '' : 'scroll-smooth'
              }`
        }
      >
        {renderVariantBody()}
      </div>
    </div>
  );
}
