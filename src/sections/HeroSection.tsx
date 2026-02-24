import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLDivElement>(null);
  const headline2Ref = useRef<HTMLDivElement>(null);
  const headline3Ref = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const microLabelRef = useRef<HTMLSpanElement>(null);
  const decoLineRef = useRef<HTMLDivElement>(null);

  // Load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Visual panel fades in
      tl.fromTo(
        visualRef.current,
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 1.2 },
        0
      );

      // Decorative line
      tl.fromTo(
        decoLineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8 },
        0.3
      );

      // Headlines stagger in
      tl.fromTo(
        [headline1Ref.current, headline2Ref.current, headline3Ref.current],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
        0.2
      );

      // Subheadline, CTAs, and micro label
      tl.fromTo(
        [subheadlineRef.current, ctaRef.current, microLabelRef.current],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
        0.6
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([headline1Ref.current, headline2Ref.current, headline3Ref.current], {
              x: 0,
              opacity: 1,
            });
            gsap.set(visualRef.current, { x: 0, opacity: 1 });
            gsap.set([subheadlineRef.current, ctaRef.current, microLabelRef.current], {
              y: 0,
              opacity: 1,
            });
          },
        },
      });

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
        [subheadlineRef.current, ctaRef.current, microLabelRef.current],
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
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
      id="hero"
      className={`pinned-section bg-primary ${className}`}
    >
      {/* Abstract Visual Panel */}
      <div ref={visualRef} className="visual-panel">
        <div className="abstract-circles w-full h-full">
          {/* Additional decorative elements */}
          <div className="absolute top-[15%] right-[20%] w-3 h-3 bg-accent/30 rounded-full" />
          <div className="absolute top-[45%] right-[35%] w-2 h-2 bg-accent/20 rounded-full" />
          <div className="absolute bottom-[25%] right-[15%] w-4 h-4 border border-accent/20 rounded-full" />
          <div className="absolute top-[60%] left-[30%] w-px h-24 bg-gradient-to-b from-accent/30 to-transparent" />
        </div>
      </div>

      {/* Text Area */}
      <div className="text-area items-start text-left">
        {/* Decorative Line */}
        <div 
          ref={decoLineRef} 
          className="deco-line mb-8 origin-left"
        />

        {/* Headlines */}
        <div className="space-y-2 mb-10">
          <div ref={headline1Ref} className="headline-h1 text-primary">
            {t.hero.headline1}
          </div>
          <div ref={headline2Ref} className="headline-h1 text-primary">
            {t.hero.headline2}
          </div>
          <div ref={headline3Ref} className="headline-h1 text-accent">
            {t.hero.headline3}
          </div>
        </div>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="body-text max-w-lg mb-10"
        >
          {t.hero.subheadline}
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex gap-4 mb-12">
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-primary"
          >
            {t.hero.ctaPrimary}
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="btn-outline"
          >
            {t.hero.ctaSecondary}
          </button>
        </div>

        {/* Micro Label */}
        <div className="flex items-center gap-4">
          <span ref={microLabelRef} className="mono-label text-secondary">
            {t.hero.microLabel}
          </span>
          <div className="deco-square" />
        </div>
      </div>
    </section>
  );
}
