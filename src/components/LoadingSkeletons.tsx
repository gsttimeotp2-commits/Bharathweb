import {
  CASE_STUDY_SKELETON_COUNT,
  TEMPLATE_SKELETON_COUNT,
} from '../utils/loadingSkeleton';

export function TemplateStudioGridSkeleton() {
  return (
    <div
      data-testid="template-cards-skeleton"
      role="status"
      aria-busy="true"
      aria-label="Loading 10 Indian business website templates"
      className="mt-8 grid items-stretch gap-x-4 gap-y-7 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5"
    >
      <span className="sr-only">Loading 10 Indian business website templates...</span>
      {Array.from({ length: TEMPLATE_SKELETON_COUNT }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="relative flex h-full flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#0C111C] px-3.5 pb-4 pt-5"
        >
          {/* Floating Gold Corner Badge Skeleton */}
          <div className="skeleton-shimmer-gold absolute -top-2.5 right-3 h-4 w-20 rounded-full border border-[#FACC15]/25" />

          <div className="flex flex-col">
            {/* Category + Popular Badge Row */}
            <div className="mb-2 flex h-5 items-center justify-between gap-1.5">
              <div className="skeleton-shimmer h-3 w-20 rounded" />
              {idx % 3 === 1 && (
                <div className="skeleton-shimmer-gold h-3.5 w-14 rounded-full" />
              )}
            </div>

            {/* Miniature Browser Preview Skeleton matching chrome + 288px viewport + bottom action bar */}
            <div className="mb-3.5 overflow-hidden rounded-xl border border-slate-800 bg-[#090D16]">
              <div className="flex h-7 items-center justify-between border-b border-slate-800/80 px-2.5">
                <div className="skeleton-shimmer h-2 w-10 rounded" />
                <div className="skeleton-shimmer h-2.5 w-20 rounded" />
                <div className="skeleton-shimmer h-3 w-8 rounded" />
              </div>
              <div className="flex h-[288px] flex-col justify-between p-2.5">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5">
                  <div className="skeleton-shimmer h-2.5 w-24 rounded" />
                  <div className="skeleton-shimmer-gold h-3 w-10 rounded-sm" />
                </div>

                <div className="grid grid-cols-12 items-center gap-2 py-1">
                  <div className="skeleton-shimmer col-span-5 h-24 rounded-md border border-slate-800/80" />
                  <div className="col-span-7 space-y-2">
                    <div className="skeleton-shimmer h-3 w-full rounded" />
                    <div className="skeleton-shimmer h-3 w-4/5 rounded" />
                    <div className="skeleton-shimmer-gold h-4 w-16 rounded-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  <div className="skeleton-shimmer h-14 rounded-sm border border-slate-800/70" />
                  <div className="skeleton-shimmer h-14 rounded-sm border border-slate-800/70" />
                  <div className="skeleton-shimmer h-14 rounded-sm border border-slate-800/70" />
                </div>

                <div className="skeleton-shimmer h-12 w-full rounded border border-slate-800/70" />
              </div>

              <div className="flex h-[32px] items-center justify-between border-t border-slate-800/80 bg-[#090D16] px-3">
                <div className="skeleton-shimmer h-2.5 w-24 rounded" />
                <div className="skeleton-shimmer h-2.5 w-3 rounded" />
              </div>
            </div>

            {/* Business Name, City & Feature Summary */}
            <div className="skeleton-shimmer h-4 w-4/5 rounded" />
            <div className="skeleton-shimmer mt-1.5 h-3 w-1/2 rounded" />
            <div className="mt-2 h-8 space-y-1.5">
              <div className="skeleton-shimmer h-3 w-full rounded" />
              <div className="skeleton-shimmer h-3 w-5/6 rounded" />
            </div>
            <div className="mt-3 flex gap-1.5">
              <div className="skeleton-shimmer h-4 w-16 rounded-md" />
              <div className="skeleton-shimmer h-4 w-24 rounded-md" />
            </div>
          </div>

          {/* Card Footer Action Buttons */}
          <div className="mt-3.5 space-y-2 border-t border-slate-800/80 pt-3">
            <div className="skeleton-shimmer h-[33px] w-full rounded-lg border border-slate-800/80" />
            <div className="skeleton-shimmer-gold h-[36px] w-full rounded-lg border border-[#FACC15]/20" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CaseStudiesGridSkeleton() {
  return (
    <div
      data-testid="case-studies-skeleton"
      role="status"
      aria-busy="true"
      aria-label="Loading verified local business case studies"
      className="mt-8 grid gap-6 md:grid-cols-3"
    >
      <span className="sr-only">Loading verified client case studies...</span>
      {Array.from({ length: CASE_STUDY_SKELETON_COUNT }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0C111C] p-6"
        >
          <div>
            {/* Category · City · Plan Meta */}
            <div className="skeleton-shimmer h-3.5 w-3/4 rounded" />

            {/* Business Name */}
            <div className="skeleton-shimmer mt-2.5 h-5 w-2/3 rounded" />

            {/* Impact Metric in Gold */}
            <div className="skeleton-shimmer-gold mt-2.5 h-4 w-1/2 rounded" />

            {/* 3-line Summary */}
            <div className="mt-4 space-y-2">
              <div className="skeleton-shimmer h-3.5 w-full rounded" />
              <div className="skeleton-shimmer h-3.5 w-11/12 rounded" />
              <div className="skeleton-shimmer h-3.5 w-4/5 rounded" />
            </div>
          </div>

          {/* Quote & Owner Avatar Footer */}
          <div className="mt-5 border-t border-slate-800 pt-4">
            <div className="space-y-1.5">
              <div className="skeleton-shimmer h-3 w-full rounded" />
              <div className="skeleton-shimmer h-3 w-5/6 rounded" />
            </div>
            <div className="mt-3.5 flex items-center gap-2.5">
              <div className="skeleton-shimmer h-8 w-8 shrink-0 rounded-full" />
              <div className="flex-1 space-y-1.5">
                <div className="skeleton-shimmer h-3 w-28 rounded" />
                <div className="skeleton-shimmer h-2.5 w-40 rounded" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
