import {ArrowRight} from 'lucide-react';
import {ALL_SERVICE_TAGS, SERVICE_CARDS} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
  onViewAll: () => void;
}

export function ServicesSection({onSelectService, onViewAll}: ServicesSectionProps) {
  return (
    <section id="services" className="bg-paper py-14 sm:py-16 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 sm:mb-11">
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand-700 mb-2">
              Services
            </p>
            <h2 className="font-display text-[2.25rem] sm:text-5xl font-semibold tracking-tight leading-[1.06] text-balance">
              <span className="text-ink block">Every surface.</span>
              <span className="text-brand-700 block">The right wash.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="self-start sm:self-end text-sm font-semibold text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-brand-700 hover:text-brand-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 rounded-sm"
          >
            Request a quote
          </button>
        </div>

        {/* Exact Rinsevo 4-card tall rounded service row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectService(card.preselectService)}
              className="group text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-4 focus-visible:ring-offset-paper rounded-[22px]"
            >
              <div className="relative w-full aspect-[4/3] sm:aspect-[4/5] rounded-[22px] overflow-hidden bg-stone-soft">
                <SafeImage
                  src={card.image}
                  alt={card.alt}
                  fallbackTitle={card.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                {/* Top-right circular royal blue arrow matching Rinsevo */}
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-brand-700 group-hover:bg-abyss-900 text-white transition-colors shadow-xs"
                >
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
                {/* Bottom-left crisp white caption tag matching Rinsevo card treatment */}
                <span className="absolute bottom-3 left-3 bg-white/95 text-ink text-xs font-semibold px-2.5 py-1 rounded-md shadow-xs">
                  {card.methodTag}
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-lg font-semibold text-ink group-hover:text-brand-700 transition-colors">
                {card.title}
              </h3>
              <p className="mt-0.5 text-sm text-ink-muted leading-snug">
                {card.subtitle}
              </p>
            </button>
          ))}
        </div>

        {/* Full inline lineup covering all 9 requested services */}
        <div className="mt-10 pt-6 border-t border-ink/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <p className="text-xs font-semibold text-ink shrink-0">
            All services offered
          </p>
          <p className="text-sm text-ink-muted leading-relaxed">
            {ALL_SERVICE_TAGS.map((tag, i) => (
              <span key={tag}>
                {tag}
                {i < ALL_SERVICE_TAGS.length - 1 && (
                  <span aria-hidden="true" className="mx-2 text-ink/20">·</span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
