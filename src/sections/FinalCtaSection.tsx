import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';

interface FinalCtaSectionProps {
  className?: string;
}

export default function FinalCtaSection({ className = '' }: FinalCtaSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLDivElement>(null);
  const headline2Ref = useRef<HTMLDivElement>(null);
  const headline3Ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        visualRef.current,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        [headline1Ref.current, headline2Ref.current, headline3Ref.current],
        { x: '30vw', opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        [bodyRef.current, contactRef.current, ctaRef.current],
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.16
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        [headline1Ref.current, headline2Ref.current, headline3Ref.current],
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        visualRef.current,
        { x: 0, opacity: 1 },
        { x: '-30vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [bodyRef.current, contactRef.current, ctaRef.current],
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="final-cta"
      className={`pinned-section bg-primary ${className}`}
    >
      {/* Abstract Visual Panel */}
      <div ref={visualRef} className="visual-panel">
        <div className="abstract-waves w-full h-full">
          {/* Decorative elements */}
          <div className="absolute top-[25%] left-[40%] w-2 h-2 bg-accent/40 rounded-full" />
          <div className="absolute top-[50%] left-[55%] w-px h-28 bg-gradient-to-b from-accent/25 to-transparent" />
          <div className="absolute bottom-[30%] left-[30%] w-3 h-3 border border-accent/20 rounded-full" />
        </div>
      </div>

      {/* Text Area */}
      <div className="text-area items-start text-left">
        {/* Decorative line */}
        <div className="w-16 h-0.5 bg-accent mb-8" />

        {/* Headlines */}
        <div className="space-y-2 mb-10">
          <div ref={headline1Ref} className="headline-h2 text-primary">
            {t.finalCta.headline1}
          </div>
          <div ref={headline2Ref} className="headline-h2 text-primary">
            {t.finalCta.headline2}
          </div>
          <div ref={headline3Ref} className="headline-h2 text-accent">
            {t.finalCta.headline3}
          </div>
        </div>

        {/* Body */}
        <p ref={bodyRef} className="body-text max-w-lg mb-6">
          {t.finalCta.body}
        </p>

        {/* Contact Info */}
        <div ref={contactRef} className="mb-10 space-y-2">
          <p className="text-sm text-secondary font-mono tracking-wide">{t.finalCta.whatsapp}</p>
          <p className="text-sm text-secondary font-mono tracking-wide">{t.finalCta.email}</p>
        </div>

        {/* CTAs */}
        <div ref={ctaRef} className="flex gap-4">
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-primary"
          >
            {t.finalCta.ctaPrimary}
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="btn-outline"
          >
            {t.finalCta.ctaSecondary}
          </button>
        </div>
      </div>
    </section>
  );
}
