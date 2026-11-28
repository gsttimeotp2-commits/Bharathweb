import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  DEFAULT_WELCOME_MESSAGE,
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsAppChatUrl,
} from '../utils/whatsappWidget';

interface WhatsAppWidgetProps {
  selectedCategoryLabel?: string;
}

function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.03L2 22l5.09-1.33a9.98 9.98 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2Zm5.83 14.18c-.25.7-1.44 1.34-2 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

export function WhatsAppWidget({ selectedCategoryLabel }: WhatsAppWidgetProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const hoverTimerRef = useRef<number | null>(null);

  const isOpen = isHovered || isPinnedOpen;

  const chatUrl = buildWhatsAppChatUrl(
    DEFAULT_WHATSAPP_NUMBER,
    selectedCategoryLabel
      ? `Hi Bharathweb! I'm interested in a ₹999 ${selectedCategoryLabel} website.`
      : 'Hi Bharathweb! I would like to build a website at ₹999.'
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsPinnedOpen(false);
        setIsHovered(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (hoverTimerRef.current) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  function handleMouseEnter() {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
    }
    setIsHovered(true);
  }

  function handleMouseLeave() {
    hoverTimerRef.current = window.setTimeout(() => {
      setIsHovered(false);
    }, 180);
  }

  function handleToggleClick() {
    setIsPinnedOpen((prev) => !prev);
  }

  return (
    <div
      data-testid="whatsapp-widget-root"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      {/* Mini Glass-Card Chat Preview Popup */}
      {isOpen && (
        <div
          id="whatsapp-chat-popup"
          role="dialog"
          aria-label="WhatsApp live chat preview"
          data-testid="whatsapp-chat-popup"
          className="w-[300px] overflow-hidden rounded-2xl border border-white/15 bg-[#0E1422]/85 p-4 text-slate-100 shadow-[0_18px_45px_rgba(0,0,0,0.55),0_0_32px_rgba(37,211,102,0.18)] backdrop-blur-xl transition-all duration-200 sm:w-[320px]"
        >
          {/* Agent Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div className="flex items-center gap-3">
              {/* Agent Avatar */}
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#25D366]/50 bg-gradient-to-br from-[#25D366]/30 via-[#128C7E]/40 to-[#090D16] text-xs font-bold text-white shadow-[0_0_15px_rgba(37,211,102,0.28)]">
                <svg
                  viewBox="0 0 36 36"
                  className="h-8 w-8 text-slate-100"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="13" r="5.5" fill="currentColor" opacity="0.92" />
                  <path
                    d="M8.5 29c1.6-4.8 5.2-7.2 9.5-7.2s7.9 2.4 9.5 7.2"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0E1422] bg-[#25D366]"
                />
              </div>

              <div>
                <p className="font-display text-sm font-bold text-white">
                  Bharathweb Desk
                </p>
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#25D366]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]"
                  />
                  <span>Online</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsPinnedOpen(false);
                setIsHovered(false);
              }}
              aria-label="Close WhatsApp chat preview"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Glass Chat Bubble */}
          <div className="mt-3.5 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-3 shadow-inner">
            <p className="text-sm leading-relaxed text-slate-100">
              {DEFAULT_WELCOME_MESSAGE}
            </p>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Replies in under 5 mins · ₹999 Website Launch
            </p>
          </div>

          {/* Start Chat CTA */}
          <a
            href={chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="whatsapp-start-chat-link"
            className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-[#052E16] shadow-[0_8px_22px_rgba(37,211,102,0.38)] transition-all duration-150 hover:bg-[#2CE574] hover:shadow-[0_10px_28px_rgba(37,211,102,0.52)] active:scale-[0.99] whitespace-nowrap"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Start Chat</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Floating WhatsApp Trigger Button — Sleek silhouette with subtle hover pulse */}
      <div className="group relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full border border-[#25D366]/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-ping motion-reduce:animate-none"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full bg-[#25D366]/15 opacity-70 blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#25D366]/30 group-hover:opacity-100"
        />
        <button
          type="button"
          onClick={handleToggleClick}
          aria-expanded={isOpen}
          aria-controls="whatsapp-chat-popup"
          aria-label="Open WhatsApp chat preview"
          className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-gradient-to-br from-[#2CE574] to-[#1FA855] text-[#052E16] shadow-[0_8px_24px_rgba(37,211,102,0.34)] ring-1 ring-white/10 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:shadow-[0_10px_30px_rgba(37,211,102,0.52)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] active:scale-95 cursor-pointer sm:h-13 sm:w-13"
        >
          <WhatsAppIcon className="h-6 w-6 transition-transform duration-200 group-hover:scale-105" />
        </button>
      </div>
    </div>
  );
}
