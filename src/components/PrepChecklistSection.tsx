import {Car, Droplet, Home, Sun} from 'lucide-react';

const PREP_ITEMS = [
  {
    number: '01',
    title: 'Close windows & doors',
    detail: 'Make sure exterior windows, garage doors, and sliders are latched before washing starts.',
    icon: Home,
  },
  {
    number: '02',
    title: 'Move vehicles off concrete',
    detail: 'Park cars on the street so driveways, aprons, and entry walkways can be cleaned edge to edge.',
    icon: Car,
  },
  {
    number: '03',
    title: 'Clear patio items',
    detail: 'Tuck away loose mats, toys, or delicate potted plants on patios, lanais, and decks.',
    icon: Sun,
  },
  {
    number: '04',
    title: 'Keep outdoor water on',
    detail: 'Ensure one exterior spigot is accessible with steady flow when the rig arrives.',
    icon: Droplet,
  },
];

export function PrepChecklistSection() {
  return (
    <section className="bg-paper py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand-700 mb-2">
              Before we arrive
            </p>
            <h2 className="font-display text-[2.25rem] sm:text-5xl font-semibold tracking-tight leading-[1.06] text-balance">
              <span className="text-ink block">Four quick steps,</span>
              <span className="text-brand-700 block">smooth wash day.</span>
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-xs leading-relaxed">
            A couple of minutes of prep helps your project finish cleanly and on schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PREP_ITEMS.map(({number, title, detail, icon: Icon}) => (
            <div
              key={number}
              className="rounded-[22px] bg-white p-6 border border-ink/6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-mist text-brand-700">
                  <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-ink-muted tabular-nums">
                  {number}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink leading-snug">
                {title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
