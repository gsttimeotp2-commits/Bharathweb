import { useEffect, useState } from 'react';
import { ArrowRight, Mail, MessageCircle, X } from 'lucide-react';
import {
  FOOTER_BRAND_COPY,
  FOOTER_EXPLORE_LINKS,
  FOOTER_SOLUTION_ITEMS,
  getLegalDocument,
  type FooterSolutionItem,
  type LegalDocId,
} from '../utils/footerConfig';
import {
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsAppChatUrl,
} from '../utils/whatsappWidget';

interface SiteFooterProps {
  onSelectSolution?: (solution: FooterSolutionItem) => void;
}

function UpiAcceptedBadge() {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-slate-200"
      title="UPI Accepted"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path d="M5.5 4.5L13.5 12L5.5 19.5V4.5Z" fill="#FF6B00" />
        <path d="M11.5 4.5L19.5 12L11.5 19.5V4.5Z" fill="#10B981" />
      </svg>
      <span>UPI</span>
    </div>
  );
}

function RazorpayAcceptedBadge() {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-slate-200"
      title="Razorpay Accepted"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M15.6 3.5L9.2 14.3L12.8 14.3L8.4 20.5L18.4 10.6L14.2 10.6L17.9 3.5H15.6Z"
          fill="#38BDF8"
        />
        <path
          d="M6.4 10.2L4.5 16.5L8.2 16.5L10.3 10.2H6.4Z"
          fill="#0284C7"
        />
      </svg>
      <span>Razorpay</span>
    </div>
  );
}

export function SiteFooter({ onSelectSolution }: SiteFooterProps) {
  const [activeLegalDocId, setActiveLegalDocId] = useState<LegalDocId | null>(null);

  const whatsAppFooterUrl = buildWhatsAppChatUrl(
    DEFAULT_WHATSAPP_NUMBER,
    'Hi Bharathweb! I want to launch my business website in 48 hours starting at ₹999.'
  );

  useEffect(() => {
    if (!activeLegalDocId) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveLegalDocId(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLegalDocId]);

  const activeLegalDoc = activeLegalDocId ? getLegalDocument(activeLegalDocId) : null;

  return (
    <footer
      data-testid="site-footer"
      className="relative z-10 overflow-hidden border-t border-white/10 bg-[#080B12] pt-16 sm:pt-20"
    >
      {/* Subtle atmospheric glow behind footer layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_22%_0%,rgba(255,107,0,0.09),transparent_55%),radial-gradient(ellipse_at_78%_0%,rgba(16,185,129,0.08),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Layer 1: Pre-Footer Glassmorphism CTA Card with Saffron-Orange & Emerald Gradient Border */}
        <div
          data-testid="footer-prefooter-cta"
          className="relative rounded-3xl p-[1px] shadow-[0_24px_70px_-24px_rgba(255,107,0,0.28),0_20px_60px_-28px_rgba(16,185,129,0.25)]"
          style={{
            background:
              'radial-gradient(circle at 12% 18%, rgba(255, 107, 0, 0.72) 0%, rgba(245, 158, 11, 0.25) 36%, rgba(255, 255, 255, 0.1) 60%, rgba(16, 185, 129, 0.68) 100%)',
          }}
        >
          <div
            data-spotlight-card="true"
            className="spotlight-card relative overflow-hidden rounded-[23px] bg-[#0B101B]/90 px-6 py-10 backdrop-blur-xl sm:px-12 sm:py-12"
          >
            {/* Soft interior saffron & emerald ambient wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#FF6B00]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="headline-balance font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {FOOTER_BRAND_COPY.preFooterHeadline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {FOOTER_BRAND_COPY.preFooterSubtext}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <a
                  href="#templates"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B00] via-[#F59E0B] to-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#080B12] shadow-[0_0_28px_rgba(255,107,0,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(255,107,0,0.62)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00] whitespace-nowrap"
                >
                  <span>{FOOTER_BRAND_COPY.preFooterPrimaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={whatsAppFooterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.12)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/65 hover:bg-emerald-500/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{FOOTER_BRAND_COPY.preFooterWhatsAppCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Layer 2: Main 4-Column Footer Grid */}
        <div
          data-testid="footer-main-grid"
          className="mt-16 grid gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12"
        >
          {/* Column 1 (Brand) */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight whitespace-nowrap"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF6B00] via-[#F59E0B] to-[#FACC15] text-[#080B12] shadow-[0_0_18px_rgba(255,107,0,0.35)]">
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
                </svg>
              </span>
              <span className="bg-gradient-to-r from-[#FF6B00] via-[#F59E0B] to-[#FACC15] bg-clip-text text-transparent">
                {FOOTER_BRAND_COPY.name}
              </span>
            </a>

            <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-slate-400">
              {FOOTER_BRAND_COPY.tagline}
            </p>

            {/* Green pulsing Accepting new projects status badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{FOOTER_BRAND_COPY.statusLabel}</span>
            </div>
          </div>

          {/* Column 2 (Explore) */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-block transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:outline-none whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 (Solutions) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Solutions
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              {FOOTER_SOLUTION_ITEMS.map((solution) => (
                <li key={solution.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSolution?.(solution)}
                    className="inline-block text-left transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:outline-none cursor-pointer whitespace-nowrap"
                  >
                    {solution.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 (Contact & Trust) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Contact &amp; Trust
            </h3>
            <div className="mt-4 space-y-4">
              <a
                href={`mailto:${FOOTER_BRAND_COPY.supportEmail}`}
                className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#FACC15]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FF6B00]" aria-hidden="true" />
                <span>{FOOTER_BRAND_COPY.supportEmail}</span>
              </a>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200">
                  {FOOTER_BRAND_COPY.madeInIndiaLabel}
                </span>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-medium text-slate-500">
                  Payments Accepted
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <UpiAcceptedBadge />
                  <RazorpayAcceptedBadge />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Layer 3: Bottom Legal Bar */}
        <div
          data-testid="footer-bottom-bar"
          className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 text-xs text-slate-400 sm:flex-row sm:items-center"
        >
          <p>{FOOTER_BRAND_COPY.copyright}</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveLegalDocId('privacy')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalDocId('terms')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </div>

      {/* Layer 3 Watermark: Massive ultra-faint background wordmark spanning bottom width */}
      <div
        aria-hidden="true"
        data-testid="footer-watermark"
        className="pointer-events-none relative mx-auto w-full max-w-[1440px] select-none overflow-hidden px-3 pt-2 pb-4 text-center sm:px-6 sm:pb-3"
      >
        <p className="mx-auto w-full font-display text-[clamp(2.5rem,12.2vw,11.2rem)] font-black leading-[0.84] tracking-[0.04em] text-white/[0.032] whitespace-nowrap">
          {FOOTER_BRAND_COPY.watermarkText}
        </p>
      </div>

      {/* Accessible Privacy / Terms Modal */}
      {activeLegalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-legal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveLegalDocId(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0C111D] p-6 text-slate-200 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3
                  id="footer-legal-title"
                  className="font-display text-xl font-bold text-white"
                >
                  {activeLegalDoc.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {activeLegalDoc.updatedLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLegalDocId(null)}
                aria-label="Close legal dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {activeLegalDoc.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-sm font-semibold text-white">
                    {section.heading}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
