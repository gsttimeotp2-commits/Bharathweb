import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Maximize2, Pause } from 'lucide-react';
import {
  CARD_AUTO_SCROLL_TIMING,
  CARD_VIRTUAL_CANVAS_WIDTH_PX,
  computeScaledPreviewDimensions,
  createInitialAutoScrollState,
  getAutoScrollProgress,
  stepAutoScrollState,
} from '../utils/templateAutoScroll';
import type { ResolvedTemplateConfig } from '../utils/templateCustomizer';
import { TemplateLiveCanvas } from './TemplateLiveCanvas';

interface TemplateThumbnailPreviewProps {
  config: ResolvedTemplateConfig;
}

export function TemplateThumbnailPreview({ config }: TemplateThumbnailPreviewProps) {
  const shouldReduceMotion = useReducedMotion();
  const { template, brandName, palette } = config;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const rawContentRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollStateRef = useRef(createInitialAutoScrollState());

  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [containerWidth, setContainerWidth] = useState<number>(180);
  const [rawContentHeight, setRawContentHeight] = useState<number>(1260);

  const isPaused = Boolean(shouldReduceMotion) || isHovered || !isVisible;

  useEffect(() => {
    const viewport = viewportRef.current;
    const rawContent = rawContentRef.current;
    if (!viewport || !rawContent) return;

    const updateMeasurements = () => {
      const nextWidth = viewport.clientWidth;
      const nextHeight = rawContent.offsetHeight;
      if (nextWidth > 40) setContainerWidth(nextWidth);
      if (nextHeight > 200) setRawContentHeight(nextHeight);
    };

    updateMeasurements();

    const resizeObserver = new ResizeObserver(() => {
      updateMeasurements();
    });
    resizeObserver.observe(viewport);
    resizeObserver.observe(rawContent);

    return () => resizeObserver.disconnect();
  }, [template.id]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    scrollStateRef.current = {
      ...scrollStateRef.current,
      scrollTop: viewport.scrollTop,
    };

    if (isPaused) {
      return;
    }

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dtMs = now - lastTimestamp;
      lastTimestamp = now;

      const maxScroll = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
      if (maxScroll > 1) {
        const next = stepAutoScrollState(
          scrollStateRef.current,
          dtMs,
          maxScroll,
          CARD_AUTO_SCROLL_TIMING,
        );
        scrollStateRef.current = next;
        viewport.scrollTop = next.scrollTop;

        if (progressBarRef.current) {
          const pct = (getAutoScrollProgress(next.scrollTop, maxScroll) * 100).toFixed(2);
          progressBarRef.current.style.width = `${pct}%`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPaused, containerWidth, rawContentHeight]);

  const { scale, scaledHeight } = computeScaledPreviewDimensions(
    containerWidth,
    CARD_VIRTUAL_CANVAS_WIDTH_PX,
    rawContentHeight,
  );

  const slug =
    brandName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 14) || 'yourshop';

  return (
    <div
      className="flex min-w-0 w-full flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Mini Browser Chrome Bar */}
      <div className="flex h-7 min-w-0 items-center justify-between gap-1.5 border-b border-white/10 bg-[#070A12]/95 px-2.5 text-[9px] text-slate-300">
        <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
        </div>

        <span className="min-w-0 truncate rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[8px] text-slate-200/90">
          {slug}.bharathweb.in
        </span>

        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[7.5px] font-semibold ${
            isHovered ? 'bg-amber-400/15 text-amber-300' : 'bg-emerald-500/15 text-emerald-300'
          }`}
        >
          {isHovered ? (
            <>
              <Pause className="h-2 w-2" aria-hidden="true" />
              <span>Paused</span>
            </>
          ) : (
            <>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Auto</span>
            </>
          )}
        </span>
      </div>

      {/* Auto-Scrolling Full Website Viewport (Taller 288px Showcase) */}
      <div
        ref={viewportRef}
        data-testid="template-auto-scroll-viewport"
        data-template-id={template.id}
        data-auto-scroll-paused={isPaused ? 'true' : 'false'}
        onScroll={() => {
          const vp = viewportRef.current;
          if (!vp || !isHovered) return;
          scrollStateRef.current = {
            ...scrollStateRef.current,
            scrollTop: vp.scrollTop,
          };
          if (progressBarRef.current) {
            const maxScroll = Math.max(0, vp.scrollHeight - vp.clientHeight);
            const pct = (getAutoScrollProgress(vp.scrollTop, maxScroll) * 100).toFixed(2);
            progressBarRef.current.style.width = `${pct}%`;
          }
        }}
        className="relative h-[288px] w-full min-w-0 overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ backgroundColor: palette.background }}
      >
        <div
          className="relative w-full overflow-hidden"
          style={{ height: `${scaledHeight}px` }}
        >
          <div
            ref={rawContentRef}
            style={{
              width: `${CARD_VIRTUAL_CANVAS_WIDTH_PX}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="pointer-events-none absolute left-0 top-0 select-none [&_[data-testid='template-live-canvas']]:rounded-none [&_[data-testid='template-live-canvas']]:border-0 [&_[data-testid='template-live-canvas']]:shadow-none"
          >
            <TemplateLiveCanvas
              config={config}
              viewportMode="desktop"
              previewOnly
              disableInternalScroll
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none sticky bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-black/35 to-transparent"
        />
      </div>

      {/* Smooth Live Scroll Progress Line */}
      <div className="h-[2.5px] w-full bg-black/50">
        <div
          ref={progressBarRef}
          style={{
            width: '0%',
            background: `linear-gradient(90deg, ${palette.accent}, #FACC15)`,
          }}
          className="h-full transition-[width] duration-75"
        />
      </div>

      {/* Expand Mobile View Bar */}
      <div className="flex items-center justify-between border-t border-white/10 bg-[#080C15]/95 px-3 py-2 text-[10.5px] font-semibold text-slate-200 transition-all duration-200 group-hover/thumb:bg-gradient-to-r group-hover/thumb:from-[#FACC15] group-hover/thumb:to-[#F59E0B] group-hover/thumb:text-[#090D16]">
        <span>Full Site Preview</span>
        <Maximize2 className="h-3 w-3 transition-transform duration-200 group-hover/thumb:scale-110" aria-hidden="true" />
      </div>
    </div>
  );
}
