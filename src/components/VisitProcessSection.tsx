import {VISIT_STEPS} from '../data/siteData';
import {SafeImage} from './SafeImage';

export function VisitProcessSection() {
  return (
    <section className="bg-paper py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Rinsevo signature full-width rounded dark midnight navy block */}
        <div className="rounded-[24px] sm:rounded-[28px] bg-abyss-900 text-white p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-[20px] sm:rounded-[22px] overflow-hidden aspect-[4/3] bg-abyss-800">
              <SafeImage
                src="/src/assets/images/gallery_roof_gutters_1798731287325.jpg"
                alt="Freshly soft-washed barrel tile roof and clean white gutters in Southwest Florida"
                fallbackTitle="Surface-safe soft washing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-mist-strong mb-2">
              On the day
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-balance">
              How a visit runs.
            </h2>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 pt-6 border-t border-white/15">
              {VISIT_STEPS.map((step) => (
                <div key={step.number}>
                  <p className="text-xs font-semibold text-mist-strong tabular-nums">
                    {step.number}.
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
