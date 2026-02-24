import { useState, useEffect } from 'react';
import { useLanguage } from '../App';
import type { Language } from '../i18n/content';

interface NavigationProps {
  className?: string;
}

const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'tr', label: 'TR' },
  { code: 'tj', label: 'TJ' },
];

export default function Navigation({ className = '' }: NavigationProps) {
  const { t, lang, setLang } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 100);
      setIsVisible(scrollY > window.innerHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${
        isVisible && isScrolled
          ? 'glass-nav opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-full pointer-events-none'
      } ${className}`}
    >
      <div className="flex items-center justify-between px-6 lg:px-12 py-4">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display text-xl font-bold text-primary tracking-tight hover:text-accent transition-colors"
        >
          MIZ
        </button>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('hybrid')}
            className="text-sm text-secondary hover:text-primary transition-colors"
          >
            {t.nav.approach}
          </button>
          <button
            onClick={() => scrollToSection('features')}
            className="text-sm text-secondary hover:text-primary transition-colors"
          >
            {t.nav.features}
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="text-sm text-secondary hover:text-primary transition-colors"
          >
            {t.nav.pricing}
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-sm text-secondary hover:text-primary transition-colors"
          >
            {t.nav.contact}
          </button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="lang-switcher hidden sm:flex">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`lang-btn ${lang === l.code ? 'active' : ''}`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <button
            onClick={() => scrollToSection('contact')}
            className="hidden sm:flex btn-primary text-xs py-2 px-4"
          >
            {t.nav.requestDemo}
          </button>
        </div>
      </div>
    </nav>
  );
}
