import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {BUSINESS, FAQ_ITEMS} from '../data/siteData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="bg-paper py-14 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 flex flex-col justify-between gap-8 sm:gap-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-brand-700 mb-2">
                FAQ
              </p>
              <h2 className="font-display text-[2.25rem] sm:text-4xl font-semibold tracking-tight leading-[1.08] text-balance">
                <span className="text-ink block">Questions,</span>
                <span className="text-brand-700 block">answered first.</span>
              </h2>
            </div>

            <div className="rounded-[20px] bg-mist p-6">
              <p className="text-xs font-semibold text-brand-700">
                Still asking? Call or text
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-1 block font-display text-2xl font-semibold text-ink hover:text-brand-700 transition-colors tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
              <p className="mt-2 text-xs text-ink-muted leading-relaxed">
                {BUSINESS.promoLine}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-ink/10 border-y border-ink/10">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 rounded-sm py-1"
                  >
                    <span className="font-display text-base sm:text-xl font-semibold text-ink leading-snug">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-mist text-brand-700'
                          : 'bg-stone-soft text-ink-muted'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-4 sm:pr-12 text-sm sm:text-base text-ink-muted leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
