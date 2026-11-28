import { useEffect, useState, type ChangeEvent } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, Upload } from 'lucide-react';

export interface VideoTestimonialItem {
  id: string;
  ownerName: string;
  businessName: string;
  city: string;
  category: string;
  durationSeconds: number;
  durationLabel: string;
  impactMetric?: string;
  posterUrl?: string;
  headline: string;
  captions: string[];
  accentColor: string;
}

interface PlaceholderVideoProps {
  item: VideoTestimonialItem;
}

export function PlaceholderVideo({ item }: PlaceholderVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [uploadedVideoUrl, setUploadedVideoUrl] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (!isPlaying || uploadedVideoUrl) return;

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= item.durationSeconds) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, uploadedVideoUrl, item.durationSeconds]);

  useEffect(() => {
    return () => {
      if (uploadedVideoUrl) {
        URL.revokeObjectURL(uploadedVideoUrl);
      }
    };
  }, [uploadedVideoUrl]);

  const progressPct = Math.min(
    100,
    Math.round((elapsedSec / Math.max(1, item.durationSeconds)) * 100)
  );
  const captionIndex = Math.min(
    item.captions.length - 1,
    Math.floor((elapsedSec / Math.max(1, item.durationSeconds)) * item.captions.length)
  );

  function formatTime(totalSeconds: number): string {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function handleVideoFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (uploadedVideoUrl) {
      URL.revokeObjectURL(uploadedVideoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setUploadedVideoUrl(nextUrl);
    setIsPlaying(true);
  }

  return (
    <article
      data-testid={`video-testimonial-${item.id}`}
      data-spotlight-card="true"
      className="spotlight-card group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0C111C] transition-colors hover:border-slate-700"
    >
      {/* 16:9 Owner Story Frame */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#090D16]">
        {uploadedVideoUrl ? (
          <video
            src={uploadedVideoUrl}
            controls
            autoPlay
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            {item.posterUrl && !imageFailed ? (
              <img
                src={item.posterUrl}
                alt={`${item.ownerName}, ${item.businessName} in ${item.city}`}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className={`h-full w-full object-cover object-top transition-transform duration-700 ${
                  isPlaying ? 'scale-[1.04]' : 'group-hover:scale-[1.02]'
                }`}
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 25% 25%, ${item.accentColor}30, transparent 55%), linear-gradient(135deg, #131B2E 0%, #090D16 100%)`,
                }}
              />
            )}

            {/* Measured Contrast Scrim for Legible Captions */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/95 via-[#090D16]/35 to-black/35" />

            {/* Top Label & Duration */}
            <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-[11px] font-medium text-white">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 backdrop-blur-md">
                <CheckCircle2 className="h-3 w-3 text-[#22C55E]" aria-hidden="true" />
                <span>Owner Story</span>
              </span>
              <span className="rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono tabular-nums text-slate-100 backdrop-blur-md">
                {isPlaying ? `${formatTime(elapsedSec)} / ` : ''}
                {item.durationLabel}
              </span>
            </div>

            {/* Center Play / Pause Trigger */}
            <div className="absolute inset-0 -translate-y-4 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={`${isPlaying ? 'Pause' : 'Play'} video testimonial from ${item.ownerName}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#FACC15] text-[#090D16] shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] active:scale-95 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Bottom Caption & Progress Bar */}
            <div className="absolute inset-x-0 bottom-0 p-3.5">
              {item.impactMetric && (
                <p className="mb-1 text-[11px] font-bold tracking-wide text-[#FACC15] tabular-nums">
                  {item.impactMetric}
                </p>
              )}
              <p className="text-xs font-medium leading-snug text-white drop-shadow-sm">
                {isPlaying
                  ? `"${item.captions[captionIndex]}"`
                  : item.headline}
              </p>

              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-[#FACC15] transition-all duration-300"
                  style={{ width: `${isPlaying || elapsedSec > 0 ? progressPct : 0}%` }}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Metadata & Upload Action Footer */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <p className="text-xs text-slate-400">
            {item.category} · {item.city}
          </p>
          <h3 className="mt-1 font-display text-base font-bold text-white">
            {item.ownerName}
          </h3>
          <p className="text-xs text-slate-300">{item.businessName}</p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-800 pt-3">
          {uploadedVideoUrl ? (
            <button
              type="button"
              onClick={() => {
                URL.revokeObjectURL(uploadedVideoUrl);
                setUploadedVideoUrl(null);
                setIsPlaying(false);
                setElapsedSec(0);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restore Story</span>
            </button>
          ) : (
            <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#FACC15] hover:text-[#FDE047] whitespace-nowrap">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Attach Client Clip</span>
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoFileChange}
                className="sr-only"
              />
            </label>
          )}

          <button
            type="button"
            onClick={() => {
              if (uploadedVideoUrl) return;
              setIsPlaying((prev) => !prev);
            }}
            className="text-xs font-semibold text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
          >
            {uploadedVideoUrl ? 'Clip Loaded' : isPlaying ? 'Pause Story' : 'Play Story'}
          </button>
        </div>
      </div>
    </article>
  );
}
