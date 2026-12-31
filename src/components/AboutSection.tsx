import {ArrowRight} from 'lucide-react';
import {BUSINESS} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface AboutSectionProps {
  onScheduleClick: () => void;
  onContactClick: () => void;
}

export function AboutSection({onScheduleClick, onContactClick}: AboutSectionProps) {
  return (
    <section id="about" className="bg-paper py-14 sm:py-16 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left column: Rinsevo two-tone headline + authentic mission */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-brand-700 mb-3">
              About us
            </p>
            <h2 className="font-display text-[2.25rem] sm:text-5xl font-semibold tracking-tight leading-[1.06] text-balance">
              <span className="text-ink block">Local owner.</span>
              <span className="text-brand-700 block">Built on care.</span>
            </h2>

            <p className="mt-6 text-base text-ink-muted leading-relaxed max-w-md">
              &ldquo;{BUSINESS.mission}&rdquo;
            </p>
            <p className="mt-4 text-sm sm:text-base text-ink-muted leading-relaxed max-w-md">
              Established in {BUSINESS.established} in {BUSINESS.cityZip}, {BUSINESS.name} is licensed, insured, and personally handled by {BUSINESS.owner}. Special discounts are available for military personnel, police officers, and service members.
            </p>

            <p className="mt-5 text-sm font-medium text-ink">
              — {BUSINESS.owner}, {BUSINESS.ownerRole}
            </p>

            <p className="mt-3 text-xs text-ink-muted">
              {BUSINESS.serviceArea}
              <span aria-hidden="true" className="mx-2 text-ink/20">·</span>
              {BUSINESS.followers}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-white bg-abyss-900 hover:bg-brand-700 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2"
              >
                About &amp; free quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onContactClick}
                className="text-sm font-semibold text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-brand-700 hover:text-brand-700 transition-colors whitespace-nowrap shrink-0 text-center sm:text-left py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 rounded-sm"
              >
                Call or text {BUSINESS.phoneDisplay}
              </button>
            </div>
          </div>

          {/* Right column: Tall rounded editorial photograph */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden aspect-[4/3] lg:aspect-[5/4] bg-stone-soft">
              <SafeImage
                src="/src/assets/images/gallery_patio_deck_1798731286950.jpg"
                alt="Freshly washed travertine stone pool deck and coastal backyard patio in Lee County, Florida"
                fallbackTitle="Serving Fort Myers & Lee County since 2020"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-abyss-950/55 to-transparent"
              />
              <p className="absolute top-4 left-5 sm:top-5 sm:left-6 text-xs font-medium text-white">
                Since {BUSINESS.established}, Fort Myers FL
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
