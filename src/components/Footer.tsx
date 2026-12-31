import {ArrowRight} from 'lucide-react';
import {BUSINESS} from '../data/siteData';
import {LOGO_SRC} from './Header';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="bg-abyss-900 text-slate-300 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Rinsevo closing dark conversion band */}
        <div className="py-14 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-mist-strong mb-3">
              Free quote · Established {BUSINESS.established}
            </p>
            <h2 className="font-display text-[2.25rem] sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.06] text-white text-balance">
              Ready for your{' '}
              <span className="text-mist-strong">after</span> photo?
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              {BUSINESS.promoLine} Reach {BUSINESS.owner} directly for residential or commercial washing.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-6 text-sm font-semibold text-abyss-950 bg-mist-strong hover:bg-white rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-abyss-900"
              >
                Get a free quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="text-sm sm:text-base font-semibold text-white hover:text-mist-strong transition-colors tabular-nums whitespace-nowrap shrink-0 text-center sm:text-left"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Quiet 4-column footer with authentic Hermosa logo on crisp white badge */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/10">
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleClick(e, 'home')}
              aria-label="Hermosa Pressure Washing LLC"
              className="inline-flex items-center bg-white rounded-xl px-3 py-1.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mist-strong"
            >
              <span className="block h-10 sm:h-11 aspect-[2.65/1] overflow-hidden">
                <img
                  src={LOGO_SRC}
                  alt="Hermosa Pressure Washing"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </span>
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              {BUSINESS.owner}, {BUSINESS.ownerRole}
              <br />
              {BUSINESS.cityZip} · {BUSINESS.serviceArea}
            </p>
            <a
              href={BUSINESS.emailHref}
              className="mt-2 inline-block text-sm text-slate-300 hover:text-white transition-colors break-all"
            >
              {BUSINESS.email}
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-white mb-3">Services</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Driveways &amp; sidewalks</li>
              <li>Patios &amp; wood decks</li>
              <li>Roofs &amp; gutters</li>
              <li>Commercial &amp; windows</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold text-white mb-3">Explore</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" onClick={(e) => handleClick(e, 'home')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleClick(e, 'about')} className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleClick(e, 'services')} className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleClick(e, 'gallery')} className="hover:text-white transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#booking" onClick={(e) => handleClick(e, 'booking')} className="hover:text-white transition-colors">
                  Book a Wash
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleClick(e, 'contact')} className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold text-white mb-3">Direct</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href={BUSINESS.phoneHref} className="hover:text-white transition-colors tabular-nums">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS.websiteDisplay}
                </a>
              </li>
              <li>Est. {BUSINESS.established}</li>
            </ul>
          </div>
        </div>

        <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>Fort Myers · Cape Coral · Estero · Bonita Springs · Lee County, FL</p>
        </div>
      </div>
    </footer>
  );
}
