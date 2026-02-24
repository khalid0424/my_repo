import { useState, useEffect, useRef, createContext, useContext } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { translations, type Language, type Translations } from './i18n/content';
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import EarlyAdopterBanner from './sections/EarlyAdopterBanner';
import ProblemSection from './sections/ProblemSection';
import VerifySection from './sections/VerifySection';
import InvestmentSection from './sections/InvestmentSection';
import HybridSection from './sections/HybridSection';
import FeaturesSection from './sections/FeaturesSection';
import SecuritySection from './sections/SecuritySection';
import PricingSection from './sections/PricingSection';
import CtaGoldSection from './sections/CtaGoldSection';
import FinalCtaSection from './sections/FinalCtaSection';
import ContactSection from './sections/ContactSection';
import FaqSection from './sections/FaqSection';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
});

export const useLanguage = () => useContext(LanguageContext);

function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Global scroll snap for pinned sections
    const setupGlobalSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    };

    // Delay to allow all section ScrollTriggers to initialize
    const timer = setTimeout(setupGlobalSnap, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div ref={mainRef} className="relative">
        {/* Grain Overlay */}
        <div className="grain-overlay" />
        
        {/* Navigation */}
        <Navigation />
        
        {/* Main Content */}
        <main className="relative">
          {/* Section 1: Hero */}
          <HeroSection className="z-10" />
          
          {/* Early Adopter Banner */}
          <EarlyAdopterBanner className="z-20" />
          
          {/* Section 2: Problem */}
          <ProblemSection className="z-30" />
          
          {/* Section 3: Verify */}
          <VerifySection className="z-40" />
          
          {/* Section 4: Investment */}
          <InvestmentSection className="z-50" />
          
          {/* Section 5: Hybrid */}
          <HybridSection className="z-[60]" />
          
          {/* Section 6: Features */}
          <FeaturesSection className="z-[70]" />
          
          {/* Section 7: Security */}
          <SecuritySection className="z-[80]" />
          
          {/* Section 8: Pricing */}
          <PricingSection className="z-[90]" />
          
          {/* Section 9: CTA Gold */}
          <CtaGoldSection className="z-[100]" />
          
          {/* Section 10: Final CTA */}
          <FinalCtaSection className="z-[110]" />
          
          {/* Section 11: Contact Form */}
          <ContactSection className="z-[120]" />
          
          {/* Section 12: FAQ */}
          <FaqSection className="z-[130]" />
          
          {/* Section 13: Footer */}
          <Footer className="z-[140]" />
        </main>
      </div>
    </LanguageContext.Provider>
  );
}

export default App;
