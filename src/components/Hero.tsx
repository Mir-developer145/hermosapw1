import {ArrowRight, Check, Phone} from 'lucide-react';
import {BUSINESS, HERO_HIGHLIGHTS} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface HeroProps {
  onScheduleClick: () => void;
  onGalleryClick: () => void;
}

export function Hero({onScheduleClick, onGalleryClick}: HeroProps) {
  return (
    <section id="home" className="bg-paper pt-2 sm:pt-3 pb-14 lg:pb-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Rounded architectural hero frame matching Rinsevo reference */}
        <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col justify-end lg:justify-center bg-abyss-900">
          <SafeImage
            src="/src/assets/images/hero_coastal_home_1798731287063.jpg"
            alt="Southwest Florida coastal home with a freshly pressure-washed interlocking paver driveway"
            loading="eager"
            fallbackTitle="Hermosa Pressure Washing LLC — Lee County, FL"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-abyss-950/65 via-abyss-950/15 to-abyss-950/20"
          />

          {/* Top-right location confirmation bar inside frame matching Rinsevo */}
          <div className="hidden sm:flex items-center gap-2 absolute top-5 right-5 z-10 bg-white/95 backdrop-blur-sm text-ink rounded-full px-3.5 py-1.5 text-xs font-medium shadow-xs">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-brand-700 text-white shrink-0">
              <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
            </span>
            <span>Fort Myers, Cape Coral &amp; Lee County, FL</span>
          </div>

          {/* Floating crisp white card matching Rinsevo signature hero */}
          <div className="relative z-10 m-3 sm:m-8 lg:m-10 w-auto sm:w-full sm:max-w-[500px] bg-white/96 backdrop-blur-sm rounded-[20px] sm:rounded-[26px] p-6 sm:p-10 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-brand-700 mb-3">
              Pressure &amp; soft washing · Est. {BUSINESS.established}
            </p>

            <h1 className="font-display text-ink font-semibold tracking-tight leading-[1.06] text-balance text-[clamp(2rem,4vw,3.35rem)]">
              Your home, back to the day you bought it.
            </h1>

            <p className="mt-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              Driveways, patios, decks, sidewalks, roofs, gutters, commercial buildings, storefronts, and windows—washed at the pressure each surface can take.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-6 text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2"
              >
                Get a free quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onGalleryClick}
                className="text-sm font-semibold text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-brand-700 hover:text-brand-700 transition-colors whitespace-nowrap shrink-0 text-center sm:text-left py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 rounded-sm"
              >
                See photo gallery
              </button>
            </div>

            {/* Compact mobile phone action right inside the card */}
            <a
              href={BUSINESS.phoneHref}
              className="mt-4 pt-4 border-t border-ink/10 flex md:hidden items-center justify-between text-sm font-semibold text-ink tabular-nums"
            >
              <span className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-700" aria-hidden="true" />
                Call or text
              </span>
              <span className="text-brand-700">{BUSINESS.phoneDisplay}</span>
            </a>
          </div>

          {/* Bottom-right dark midnight navy callout box matching Rinsevo */}
          <a
            href={BUSINESS.phoneHref}
            className="hidden md:flex flex-col absolute right-8 bottom-8 z-10 bg-abyss-900/92 hover:bg-abyss-900 backdrop-blur-sm text-white rounded-2xl px-5 py-4 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="text-[11px] text-mist-strong font-medium">
              Call or text today
            </span>
            <span className="font-display text-lg font-semibold tabular-nums leading-tight mt-0.5">
              {BUSINESS.phoneDisplay}
            </span>
            <span className="text-xs text-slate-300 mt-0.5">
              Same-day options · {BUSINESS.cityZip}
            </span>
          </a>
        </div>

        {/* Clean 4-column strip directly underneath */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="pt-4 border-t border-ink/10">
              <p className="font-display text-base font-semibold text-ink">
                {item.label}
              </p>
              <p className="mt-1 text-sm text-ink-muted tabular-nums">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
