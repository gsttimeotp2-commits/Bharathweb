import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Lock,
  Monitor,
  Pause,
  Play,
  Smartphone,
  Tablet,
  Wifi,
  X,
} from 'lucide-react';
import {
  BUSINESS_TEMPLATES,
  type TemplateId,
} from '../data/templatesData';
import type { ResolvedTemplateConfig } from '../utils/templateCustomizer';
import { TemplateLiveCanvas } from './TemplateLiveCanvas';

export type SandboxDeviceMode = 'mobile' | 'tablet' | 'desktop';

interface TemplateSandboxModalProps {
  config: ResolvedTemplateConfig | null;
  initialDeviceMode: SandboxDeviceMode;
  onClose: () => void;
  onSelectTemplate: (templateId: TemplateId) => void;
  onLaunchBooking: (templateId: TemplateId) => void;
}

export function TemplateSandboxModal({
  config,
  initialDeviceMode,
  onClose,
  onSelectTemplate,
  onLaunchBooking,
}: TemplateSandboxModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [deviceMode, setDeviceMode] = useState<SandboxDeviceMode>(initialDeviceMode);
  const [isAutoScroll, setIsAutoScroll] = useState<boolean>(() => !shouldReduceMotion);
  const [lastOpenKey, setLastOpenKey] = useState<string>('');

  const openKey = config ? `${config.template.id}-${initialDeviceMode}` : '';
  if (config && openKey !== lastOpenKey) {
    setLastOpenKey(openKey);
    setDeviceMode(initialDeviceMode);
    setIsAutoScroll(!shouldReduceMotion);
  }
  if (!config && lastOpenKey !== '') {
    setLastOpenKey('');
  }

  useEffect(() => {
    if (!config) return;
    const activeId = config.template.id;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      const currentIdx = BUSINESS_TEMPLATES.findIndex((t) => t.id === activeId);
      if (currentIdx === -1) return;

      if (event.key === 'ArrowRight' && document.activeElement?.tagName !== 'INPUT') {
        const nextIdx = (currentIdx + 1) % BUSINESS_TEMPLATES.length;
        onSelectTemplate(BUSINESS_TEMPLATES[nextIdx].id);
      } else if (event.key === 'ArrowLeft' && document.activeElement?.tagName !== 'INPUT') {
        const prevIdx =
          (currentIdx - 1 + BUSINESS_TEMPLATES.length) % BUSINESS_TEMPLATES.length;
        onSelectTemplate(BUSINESS_TEMPLATES[prevIdx].id);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [config, onClose, onSelectTemplate]);

  if (!config) {
    return null;
  }

  const { template, brandName } = config;
  const currentIndex = BUSINESS_TEMPLATES.findIndex((t) => t.id === template.id);
  const prevTemplate =
    BUSINESS_TEMPLATES[
      (currentIndex - 1 + BUSINESS_TEMPLATES.length) % BUSINESS_TEMPLATES.length
    ];
  const nextTemplate =
    BUSINESS_TEMPLATES[(currentIndex + 1) % BUSINESS_TEMPLATES.length];

  const slug =
    brandName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 18) || 'yourshop';

  return (
    <div
      data-testid="template-sandbox-modal"
      className="fixed inset-0 z-[60] flex flex-col bg-[#060911]/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sandbox-modal-title"
      onClick={onClose}
    >
      {/* Top Modal Header + Device Switcher + Primary Launch CTA */}
      <header
        className="flex flex-col gap-2.5 border-b border-slate-800 bg-[#090D16]/95 px-4 py-3 sm:px-6 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden items-center gap-1 rounded-lg border border-slate-800 bg-[#0C111C] p-1 sm:flex">
              <button
                type="button"
                onClick={() => onSelectTemplate(prevTemplate.id)}
                aria-label={`Previous template: ${prevTemplate.categoryLabel}`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTemplate(nextTemplate.id)}
                aria-label={`Next template: ${nextTemplate.categoryLabel}`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-[#FACC15]">
                {template.categoryLabel} · Live Template Preview ({currentIndex + 1}/
                {BUSINESS_TEMPLATES.length})
              </p>
              <h3
                id="sandbox-modal-title"
                className="truncate font-display text-sm font-bold text-white sm:text-base"
              >
                {brandName} — {template.contact.city}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${brandName} live preview mobile`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#0C111C] text-slate-200 transition-colors hover:border-slate-500 hover:text-white lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Device Switcher */}
        <div
          role="group"
          aria-label="Preview device viewport"
          className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-slate-800 bg-[#0C111C] p-1 lg:self-auto"
        >
          <button
            type="button"
            data-testid="sandbox-device-mobile"
            onClick={() => setDeviceMode('mobile')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              deviceMode === 'mobile'
                ? 'bg-[#FACC15] text-[#090D16]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mobile (390px)</span>
          </button>
          <button
            type="button"
            data-testid="sandbox-device-tablet"
            onClick={() => setDeviceMode('tablet')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              deviceMode === 'tablet'
                ? 'bg-[#FACC15] text-[#090D16]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Tablet (768px)</span>
            <span className="sm:hidden">Tablet</span>
          </button>
          <button
            type="button"
            data-testid="sandbox-device-desktop"
            onClick={() => setDeviceMode('desktop')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              deviceMode === 'desktop'
                ? 'bg-[#FACC15] text-[#090D16]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Desktop (100%)</span>
            <span className="sm:hidden">Desktop</span>
          </button>
        </div>

        {/* Right Actions: Auto-Scroll Toggle, Launch ₹999, Close */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="sandbox-auto-scroll-toggle"
            aria-pressed={isAutoScroll}
            onClick={() => setIsAutoScroll((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap sm:py-2 ${
              isAutoScroll
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                : 'border-slate-700 bg-[#0C111C] text-slate-300 hover:border-slate-500 hover:text-white'
            }`}
          >
            {isAutoScroll ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Auto-Scrolling</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Auto-Scroll</span>
              </>
            )}
          </button>

          <button
            type="button"
            data-testid="sandbox-launch-btn"
            onClick={() => onLaunchBooking(template.id)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FACC15] px-3 py-1.5 text-xs font-bold text-[#090D16] shadow-[0_0_20px_rgba(250,204,21,0.3)] transition-colors hover:bg-[#FDE047] sm:flex-none sm:px-3.5 sm:py-2 cursor-pointer whitespace-nowrap"
          >
            <span>Launch This Template — ₹999</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${brandName} live preview`}
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#0C111C] text-slate-200 transition-colors hover:border-slate-500 hover:text-white lg:inline-flex cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Main Live Device Frame Stage */}
      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        <div
          className="mx-auto flex max-w-6xl justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {deviceMode === 'mobile' ? (
            <div
              data-testid="mobile-device-frame"
              className="w-[390px] max-w-full rounded-[42px] border-[6px] border-slate-700/90 bg-[#0B0F19] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.85)] transition-all duration-300"
            >
              <div className="overflow-hidden rounded-[32px] border border-slate-800 bg-[#070A11]">
                {/* Realistic Mobile Status Bar */}
                <div className="flex items-center justify-between bg-[#090D16] px-6 pb-2 pt-2.5 text-[11px] font-semibold text-slate-200">
                  <span className="tabular-nums">9:41</span>
                  <div
                    aria-hidden="true"
                    className="flex h-5 w-24 items-center justify-end rounded-full bg-black px-2"
                  >
                    <span className="h-2 w-2 rounded-full bg-slate-800 ring-1 ring-slate-700" />
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <span className="text-[10px] font-bold">5G</span>
                    <Wifi className="h-3 w-3" aria-hidden="true" />
                    <BatteryCharging className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                  </div>
                </div>

                {/* Mobile URL Bar */}
                <div className="border-b border-slate-800/90 bg-[#0C111C] px-3 pb-2 pt-1">
                  <div className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-[#070A11] px-3 py-1 text-[11px] text-slate-300">
                    <Lock className="h-3 w-3 text-[#22C55E]" aria-hidden="true" />
                    <span className="truncate font-mono">https://{slug}.bharathweb.in</span>
                  </div>
                </div>

                <div className="[&_[data-testid='template-live-canvas']]:rounded-none [&_[data-testid='template-live-canvas']]:border-0 [&_[data-testid='template-live-canvas']]:shadow-none">
                  <TemplateLiveCanvas
                    config={config}
                    viewportMode="mobile"
                    expanded
                    autoScroll={isAutoScroll}
                    onUserInterruptAutoScroll={() => setIsAutoScroll(false)}
                    bodyClassName="max-h-[calc(100vh-270px)] min-h-[340px] overflow-y-auto"
                  />
                </div>

                <div className="flex items-center justify-center bg-[#090D16] py-2">
                  <span aria-hidden="true" className="h-1 w-28 rounded-full bg-slate-600/80" />
                </div>
              </div>
            </div>
          ) : (
            <div
              data-testid={
                deviceMode === 'tablet' ? 'tablet-device-frame' : 'desktop-device-frame'
              }
              className={`overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0F19] shadow-[0_28px_80px_rgba(0,0,0,0.8)] transition-all duration-300 ${
                deviceMode === 'tablet' ? 'w-[768px] max-w-full p-2.5' : 'w-full'
              }`}
            >
              {/* Browser URL Chrome Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#0D111C] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/75" />
                </div>
                <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-800 bg-[#070A11] px-3 py-1 text-[11px] text-slate-300">
                  <Lock className="h-3 w-3 shrink-0 text-[#22C55E]" aria-hidden="true" />
                  <span className="truncate font-mono">https://{slug}.bharathweb.in</span>
                </div>
                <span className="text-[11px] font-medium text-slate-400">
                  {deviceMode === 'tablet' ? 'Tablet 768px' : 'Desktop 100%'}
                </span>
              </div>

              <div className="[&_[data-testid='template-live-canvas']]:rounded-none [&_[data-testid='template-live-canvas']]:border-0 [&_[data-testid='template-live-canvas']]:shadow-none">
                <TemplateLiveCanvas
                  config={config}
                  viewportMode={deviceMode}
                  expanded
                  autoScroll={isAutoScroll}
                  onUserInterruptAutoScroll={() => setIsAutoScroll(false)}
                  bodyClassName="max-h-[calc(100vh-210px)] min-h-[420px] overflow-y-auto"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
