import {BUSINESS} from '../data/siteData';

interface ServiceAreaSectionProps {
  onContactClick: () => void;
}

export function ServiceAreaSection({onContactClick}: ServiceAreaSectionProps) {
  return (
    <section className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 sm:mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand-700 mb-2">
              Service area
            </p>
            <h2 className="font-display text-[2.25rem] sm:text-5xl font-semibold tracking-tight leading-[1.06] text-balance">
              <span className="text-ink block">Lee County,</span>
              <span className="text-brand-700 block">cleaned locally.</span>
            </h2>
          </div>

          <p className="text-sm text-ink-muted max-w-xs leading-relaxed">
            Based in {BUSINESS.cityZip}. Serving homes, storefronts, and commercial buildings across Southwest Florida.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {BUSINESS.communities.map((area) => (
            <div
              key={area.name}
              className="rounded-2xl bg-white px-5 py-4 border border-ink/6"
            >
              <p className="font-display text-base font-semibold text-ink">
                {area.name}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                {area.note}
              </p>
            </div>
          ))}

          <button
            type="button"
            onClick={onContactClick}
            className="text-left rounded-2xl bg-mist hover:bg-brand-100 px-5 py-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
          >
            <p className="font-display text-base font-semibold text-ink">
              Not listed?
            </p>
            <p className="mt-0.5 text-xs font-semibold text-brand-700 underline underline-offset-2">
              Call or text {BUSINESS.phoneDisplay}
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
