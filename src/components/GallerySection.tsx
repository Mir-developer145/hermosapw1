import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {BUSINESS, GALLERY_ITEMS, type GalleryCategory, type GalleryItem} from '../data/siteData';
import {SafeImage} from './SafeImage';

const GALLERY_FILTERS: {value: GalleryCategory; label: string}[] = [
  {value: 'all', label: 'All work'},
  {value: 'driveways', label: 'Driveways'},
  {value: 'patios', label: 'Patios & decks'},
  {value: 'roofs', label: 'Roofs & gutters'},
  {value: 'commercial', label: 'Commercial'},
];

interface GallerySectionProps {
  onScheduleClick: () => void;
}

export function GallerySection({onScheduleClick}: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null && visibleItems[selectedIndex]
      ? visibleItems[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, visibleItems.length]);

  const handleFilterChange = (nextFilter: GalleryCategory) => {
    setFilter(nextFilter);
    setSelectedIndex(null);
  };

  return (
    <section id="gallery" className="bg-paper py-14 sm:py-16 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Exact Rinsevo Recent Job Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 lg:pb-20 border-b border-ink/10">
          <div className="lg:col-span-7 grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
            <div className="col-span-12 sm:col-span-8 relative rounded-[22px] sm:rounded-[26px] overflow-hidden aspect-[4/3] sm:aspect-auto sm:min-h-[340px] bg-stone-soft">
              <SafeImage
                src="/src/assets/images/split_driveway_wash_1798731286963.jpg"
                alt="Concrete driveway mid-cleaning showing sharp before and after contrast line"
                fallbackTitle="Before and after concrete pass"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-white/95 text-ink text-xs font-semibold px-2.5 py-1 rounded-md shadow-xs">
                Before
              </span>
              <span className="absolute bottom-3 right-3 bg-brand-700 text-white text-xs font-semibold px-2.5 py-1 rounded-md shadow-xs">
                After
              </span>
            </div>

            <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:flex sm:flex-col gap-3.5 sm:gap-4">
              <div className="relative rounded-[20px] sm:rounded-[22px] overflow-hidden aspect-[4/3] sm:aspect-square bg-stone-soft flex-1">
                <SafeImage
                  src="/src/assets/images/hero_coastal_home_1798731287063.jpg"
                  alt="Completed freshly washed paver driveway in Lee County"
                  fallbackTitle="Completed paver driveway"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-white/95 text-ink text-[11px] font-semibold px-2 py-0.5 rounded-md shadow-xs">
                  Finished
                </span>
              </div>
              <div className="rounded-[20px] sm:rounded-[22px] bg-mist p-4 sm:p-5 text-ink flex flex-col justify-center">
                <p className="text-[11px] font-semibold text-brand-700">
                  Direct booking
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-1 font-display text-base sm:text-lg font-bold tabular-nums hover:text-brand-700 transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                <p className="mt-1 text-xs text-ink-muted leading-snug">
                  Call or text for same-day local scheduling.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-brand-700 mb-3">
              Featured result · {BUSINESS.serviceArea}
            </p>
            <h2 className="font-display text-[2.25rem] sm:text-5xl font-semibold tracking-tight leading-[1.06] text-balance">
              <span className="text-ink block">A weathered driveway,</span>
              <span className="text-brand-700 block">bright again.</span>
            </h2>

            <div className="mt-7 grid grid-cols-3 gap-4 pt-6 border-t border-ink/10">
              <div>
                <p className="font-display text-base sm:text-xl font-semibold text-ink tabular-nums">
                  Est. {BUSINESS.established}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">Lee County</p>
              </div>
              <div>
                <p className="font-display text-base sm:text-xl font-semibold text-ink">
                  Rotary
                </p>
                <p className="text-xs text-ink-muted mt-0.5">Even clean</p>
              </div>
              <div>
                <p className="font-display text-base sm:text-xl font-semibold text-ink">
                  Same day
                </p>
                <p className="text-xs text-ink-muted mt-0.5">Call or text</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onScheduleClick}
              className="mt-7 text-sm font-semibold text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-brand-700 hover:text-brand-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 rounded-sm"
            >
              Schedule your free quote
            </button>
          </div>
        </div>

        {/* Full Interactive Photo Gallery */}
        <div className="pt-14 sm:pt-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div>
              <p className="text-xs font-semibold tracking-wide text-brand-700 mb-2">
                Photo gallery
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink text-balance">
                Recent exterior cleaning work.
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery photos by surface type"
              className="flex flex-wrap items-center gap-1 p-1 bg-stone-soft rounded-full self-start lg:self-auto"
            >
              {GALLERY_FILTERS.map((tab) => {
                const active = filter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(tab.value)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 ${
                      active
                        ? 'bg-white text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View larger photo: ${item.title}`}
                  className="relative block aspect-[4/3] w-full rounded-[22px] overflow-hidden bg-stone-soft cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-abyss-900/80 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="mt-4">
                  <p className="text-xs text-ink-muted">
                    {item.categoryLabel}
                    <span aria-hidden="true" className="mx-2 text-ink/20">·</span>
                    {item.surface}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-semibold text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-abyss-950/90 backdrop-blur-xs flex items-center justify-center p-3 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-[22px] sm:rounded-[24px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6 sm:py-4 border-b border-ink/10">
              <div className="min-w-0">
                <p className="text-xs text-ink-muted truncate">
                  {selectedItem.categoryLabel}
                  <span aria-hidden="true" className="mx-2 text-ink/20">·</span>
                  {selectedItem.surface}
                </p>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink truncate">
                  {selectedItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-ink-muted tabular-nums mr-1">
                  {selectedIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close photo viewer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:bg-stone-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative bg-abyss-950 aspect-[16/10] flex items-center justify-center">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.title}
                className="w-full h-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-abyss-900/80 text-white hover:bg-abyss-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-abyss-900/80 text-white hover:bg-abyss-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 sm:px-6 bg-white border-t border-ink/10">
              <p className="text-sm text-ink-muted leading-relaxed">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
