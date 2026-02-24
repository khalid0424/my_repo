import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';
import { ArrowRight } from 'lucide-react';

interface HybridSectionProps {
  className?: string;
}

export default function HybridSection({ className = '' }: HybridSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const leftVisualRef = useRef<HTMLDivElement>(null);
  const rightVisualRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLDivElement>(null);
  const headline2Ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const linkRef = useRef<HTMLButtonElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        leftVisualRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightVisualRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        numberRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(
        [headline1Ref.current, headline2Ref.current],
        { y: '-15vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        [bodyRef.current, linkRef.current],
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.16
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        [headline1Ref.current, headline2Ref.current],
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        leftVisualRef.current,
        { x: 0, opacity: 1 },
        { x: '-25vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightVisualRef.current,
        { x: 0, opacity: 1 },
        { x: '25vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [bodyRef.current, linkRef.current, numberRef.current],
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
      id="hybrid"
      className={`pinned-section bg-primary ${className}`}
    >
      {/* Left Visual (larger) */}
      <div
        ref={leftVisualRef}
        className="absolute top-0 left-0 w-[55vw] h-full overflow-hidden"
      >
        <div className="abstract-circles w-full h-full">
          <div className="absolute top-[20%] right-[25%] w-3 h-3 bg-accent/30 rounded-full" />
          <div className="absolute top-[45%] right-[40%] w-2 h-2 bg-accent/20 rounded-full" />
          <div className="absolute bottom-[30%] right-[20%] w-4 h-4 border border-accent/20 rounded-full" />
          <div className="absolute top-[60%] left-[35%] w-px h-28 bg-gradient-to-b from-accent/25 to-transparent" />
        </div>
      </div>

      {/* Right Visual (strip) */}
      <div
        ref={rightVisualRef}
        className="absolute top-0 left-[55vw] w-[45vw] h-full overflow-hidden"
      >
        <div className="abstract-gradient w-full h-full" />
      </div>

      {/* Headlines (over left visual) */}
      <div className="absolute top-[12vh] left-[6vw] z-10">
        <span ref={numberRef} className="deco-number mb-4 block">
          04 —
        </span>
        <div ref={headline1Ref} className="headline-h2 text-primary mb-2">
          {t.hybrid.headline1}
        </div>
        <div ref={headline2Ref} className="headline-h2 text-accent">
          {t.hybrid.headline2}
        </div>
      </div>

      {/* Body (over right visual, bottom) */}
      <div className="absolute bottom-[14vh] left-[62vw] w-[32vw] z-10">
        <p ref={bodyRef} className="body-text mb-6">
          {t.hybrid.body}
        </p>
        <button
          ref={linkRef}
          onClick={() => scrollToSection('features')}
          className="link-underline"
        >
          {t.hybrid.link}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
