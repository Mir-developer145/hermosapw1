import {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {BUSINESS} from '../data/siteData';

const NAV_LINKS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'services', label: 'Services'},
  {id: 'gallery', label: 'Photo Gallery'},
  {id: 'contact', label: 'Contact'},
] as const;

export const LOGO_SRC = '/assets/aistudio/image_f07446cc.png';

interface HeaderProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Header({activeSection, onNavigate}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-ink/8'
          : 'bg-paper border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Official Hermosa Pressure Washing logo (exact 2.65:1 cropped viewport over 500x500 transparent RGBA canvas) */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Hermosa Pressure Washing LLC — Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 rounded-md"
        >
          <span className="block h-11 sm:h-12 aspect-[2.65/1] overflow-hidden">
            <img
              src={LOGO_SRC}
              alt="Hermosa Pressure Washing"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 rounded-sm ${
                  isActive
                    ? 'text-brand-700'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brand-700 origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single dark midnight navy pill button matching Rinsevo */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#booking"
            onClick={(e) => handleLinkClick(e, 'booking')}
            className="hidden md:inline-flex items-center justify-center h-10 px-5 text-sm font-semibold text-white bg-abyss-900 hover:bg-brand-700 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2"
          >
            Book now
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-ink hover:bg-stone-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="md:hidden bg-white border-t border-ink/10 px-5 py-4 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`py-3.5 text-base font-medium border-b border-ink/8 transition-colors ${
                    isActive ? 'text-brand-700' : 'text-ink hover:text-brand-700'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="mt-4 grid grid-cols-1 gap-2.5">
              <a
                href="#booking"
                onClick={(e) => handleLinkClick(e, 'booking')}
                className="inline-flex items-center justify-center h-12 px-5 text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 rounded-full transition-colors"
              >
                Book a wash
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-ink bg-stone-soft hover:bg-mist rounded-full transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-brand-700" aria-hidden="true" />
                Call or text {BUSINESS.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
