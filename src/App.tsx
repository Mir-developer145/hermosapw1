import {useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BookingSection} from './components/BookingSection';
import {ContactSection} from './components/ContactSection';
import {FaqSection} from './components/FaqSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {PrepChecklistSection} from './components/PrepChecklistSection';
import {ServiceAreaSection} from './components/ServiceAreaSection';
import {ServicesSection} from './components/ServicesSection';
import {VisitProcessSection} from './components/VisitProcessSection';

const TRACKED_SECTIONS = ['home', 'about', 'services', 'gallery', 'booking', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
      setActiveSection(id);
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceName: string) => {
      setPreselectedService(serviceName);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleClearPreselected = useCallback(() => {
    setPreselectedService(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink overflow-x-clip">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero
          onScheduleClick={() => scrollToSection('booking')}
          onGalleryClick={() => scrollToSection('gallery')}
        />
        <AboutSection
          onScheduleClick={() => scrollToSection('booking')}
          onContactClick={() => scrollToSection('contact')}
        />
        <ServicesSection
          onSelectService={handleSelectService}
          onViewAll={() => scrollToSection('booking')}
        />
        <GallerySection onScheduleClick={() => scrollToSection('booking')} />
        <VisitProcessSection />
        <PrepChecklistSection />
        <BookingSection />
        <ContactSection
          preselectedService={preselectedService}
          onClearPreselected={handleClearPreselected}
        />
        <FaqSection />
        <ServiceAreaSection onContactClick={() => scrollToSection('contact')} />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
