import { useEffect } from 'react';
import {
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import type { ResolvedTemplateConfig } from '../utils/templateCustomizer';
import {
  buildBookingWhatsAppUrl,
  extractCityDisplay,
} from '../utils/templateFilter';

interface BookingSummaryDrawerProps {
  config: ResolvedTemplateConfig | null;
  onClose: () => void;
}

export function BookingSummaryDrawer({
  config,
  onClose,
}: BookingSummaryDrawerProps) {
  useEffect(() => {
    if (!config) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [config, onClose]);

  if (!config) {
    return null;
  }

  const { template, brandName, tagline, palette, font } = config;
  const cityLabel = extractCityDisplay(tagline, template.contact.city);
  const whatsappBookingUrl = buildBookingWhatsAppUrl(config);

  return (
    <div
      data-testid="booking-summary-drawer"
      className="fixed inset-0 z-[70] flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-slate-800 bg-[#0B101B] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          {/* Drawer Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FACC15]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Booking Summary · ₹999 Launch</span>
              </p>
              <h3
                id="booking-drawer-title"
                className="mt-1 font-display text-xl font-bold text-white"
              >
                Ready to Launch Your Website
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking summary drawer"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#0C111C] text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Selected Configuration Card */}
          <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#090D16] p-5">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div>
                <p className="text-[11px] text-slate-400">Selected Template</p>
                <p className="mt-0.5 font-display text-base font-bold text-white">
                  {template.defaultBrandName}
                </p>
                <p className="text-xs text-[#FACC15]">{template.categoryLabel}</p>
              </div>
              <span className="rounded-lg border border-[#FACC15]/30 bg-[#FACC15]/10 px-2.5 py-1 font-mono text-sm font-extrabold tabular-nums text-[#FACC15]">
                ₹999
              </span>
            </div>

            <dl className="space-y-3 text-xs">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400">Business Name</dt>
                <dd
                  data-testid="drawer-business-name"
                  className="text-right font-semibold text-white"
                >
                  {brandName}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-3">
                <dt className="inline-flex items-center gap-1 text-slate-400">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>City / Location</span>
                </dt>
                <dd
                  data-testid="drawer-city"
                  className="max-w-[210px] text-right font-semibold text-slate-200"
                >
                  {cityLabel}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-1 text-slate-400">
                  <Palette className="h-3 w-3" aria-hidden="true" />
                  <span>Accent Color</span>
                </dt>
                <dd
                  data-testid="drawer-accent-color"
                  className="inline-flex items-center gap-2 font-mono font-semibold text-white"
                >
                  <span
                    style={{ backgroundColor: palette.accent }}
                    className="h-3.5 w-3.5 rounded-full border border-white/25"
                  />
                  <span>{palette.accent.toUpperCase()}</span>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-400">Font Style</dt>
                <dd className="font-semibold text-slate-200">{font.label}</dd>
              </div>
            </dl>
          </div>

          {/* Included Deliverables */}
          <div className="rounded-xl border border-slate-800/80 bg-[#0C111C]/70 p-4">
            <p className="text-xs font-semibold text-white">Included with your ₹999 build</p>
            <ul className="mt-3 space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>Custom brand colors, typography &amp; Indian pricing layout</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>5-section mobile-first site (Home, Services, About, Gallery, Contact)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>Direct WhatsApp leads button + Google Maps location setup</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span>Ready for your review in 24–48 hours</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Drawer Action Footer */}
        <div className="mt-8 border-t border-slate-800 pt-5">
          <a
            href={whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="drawer-book-whatsapp-btn"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-bold text-[#052E16] shadow-[0_12px_28px_-6px_rgba(37,211,102,0.45)] transition-all hover:brightness-105"
          >
            <span>Book via WhatsApp</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </aside>
    </div>
  );
}
