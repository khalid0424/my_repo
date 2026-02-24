import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';
import { ArrowRight } from 'lucide-react';

interface CtaGoldSectionProps {
  className?: string;
}

export default function CtaGoldSection({ className = '' }: CtaGoldSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const goldPanelRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLDivElement>(null);
  const headline2Ref = useRef<HTMLDivElement>(null);
  const headline3Ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const linkRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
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
        goldPanelRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        [headline1Ref.current, headline2Ref.current, headline3Ref.current],
        { x: '20vw', opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(
        [bodyRef.current, ctaRef.current, linkRef.current],
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.16
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        goldPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '35vw', opacity: 0.35, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [headline1Ref.current, headline2Ref.current, headline3Ref.current],
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        visualRef.current,
        { x: 0, opacity: 1 },
        { x: '-25vw', opacity: 0.35, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [bodyRef.current, ctaRef.current, linkRef.current],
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
      id="cta-gold"
      className={`pinned-section ${className}`}
    >
      {/* Visual Panel */}
      <div ref={visualRef} className="visual-panel">
        <div className="abstract-grid w-full h-full">
          <div className="absolute top-[20%] right-[30%] w-2 h-2 bg-accent/40 rounded-full" />
          <div className="absolute top-[50%] right-[45%] w-px h-24 bg-gradient-to-b from-accent/25 to-transparent" />
          <div className="absolute bottom-[25%] right-[20%] w-3 h-3 border border-accent/20" />
        </div>
      </div>

      {/* Gold Panel */}
      <div
        ref={goldPanelRef}
        className="absolute top-0 left-[45vw] w-[55vw] h-full bg-accent"
      >
        {/* Content */}
        <div className="flex flex-col justify-center h-full px-[7vw]">
          {/* Decorative line */}
          <div className="w-16 h-0.5 bg-dark/30 mb-8" />

          {/* Headlines */}
          <div className="space-y-2 mb-10">
            <div ref={headline1Ref} className="headline-h2 text-dark">
              {t.ctaGold.headline1}
            </div>
            <div ref={headline2Ref} className="headline-h2 text-dark">
              {t.ctaGold.headline2}
            </div>
            <div ref={headline3Ref} className="headline-h2 text-dark/70">
              {t.ctaGold.headline3}
            </div>
          </div>

          {/* Body */}
          <p ref={bodyRef} className="text-dark/80 max-w-md mb-10 text-base leading-relaxed">
            {t.ctaGold.body}
          </p>

          {/* CTA */}
          <button
            ref={ctaRef}
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center justify-center px-10 py-4 bg-dark text-accent font-medium rounded-sm mb-4 w-fit hover:shadow-xl hover:shadow-dark/20 transition-all"
          >
            {t.ctaGold.cta}
          </button>

          {/* Link */}
          <button
            ref={linkRef}
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center gap-2 text-dark/60 hover:text-dark transition-colors w-fit"
          >
            {t.ctaGold.link}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
