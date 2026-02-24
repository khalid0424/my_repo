import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';
import type { Language } from '../i18n/content';

interface FooterProps {
  className?: string;
}

const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'tr', label: 'TR' },
  { code: 'tj', label: 'TJ' },
];

export default function Footer({ className = '' }: FooterProps) {
  const { t, lang, setLang } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className={`bg-primary border-t border-white/10 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-12">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-2xl font-bold text-primary tracking-tight hover:text-accent transition-colors"
          >
            MIZ
          </button>

          {/* Nav Links */}
          <nav className="flex flex-wrap gap-6">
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
          </nav>
        </div>

        {/* Hairline */}
        <div className="hairline mb-8" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Copyright */}
          <p className="text-sm text-secondary">
            {t.footer.copyright}
          </p>

          {/* Language Switcher & Legal */}
          <div className="flex items-center gap-8">
            {/* Language Switcher */}
            <div className="lang-switcher">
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

            {/* Legal Links */}
            <div className="flex gap-4">
              <button className="text-sm text-secondary hover:text-primary transition-colors">
                {t.footer.privacy}
              </button>
              <button className="text-sm text-secondary hover:text-primary transition-colors">
                {t.footer.terms}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
