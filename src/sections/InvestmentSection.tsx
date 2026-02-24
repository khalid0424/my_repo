import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';
import { ArrowRight } from 'lucide-react';

interface InvestmentSectionProps {
  className?: string;
}

export default function InvestmentSection({ className = '' }: InvestmentSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLDivElement>(null);
  const headline2Ref = useRef<HTMLDivElement>(null);
  const headline3Ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const linkRef = useRef<HTMLButtonElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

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
        numberRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(
        [headline1Ref.current, headline2Ref.current, headline3Ref.current],
        { x: '30vw', opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        [bodyRef.current, linkRef.current],
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.18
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
      id="investment"
      className={`pinned-section bg-primary ${className}`}
    >
      {/* Abstract Visual Panel */}
      <div ref={visualRef} className="visual-panel">
        <div className="abstract-waves w-full h-full">
          {/* Decorative elements */}
          <div className="absolute top-[30%] left-[40%] w-2 h-2 bg-accent/40 rounded-full" />
          <div className="absolute top-[50%] left-[60%] w-px h-28 bg-gradient-to-b from-accent/25 to-transparent" />
          <div className="absolute bottom-[25%] left-[30%] w-3 h-3 border border-accent/20 rounded-full" />
          <div className="absolute top-[15%] right-[20%] w-px h-20 bg-gradient-to-b from-white/10 to-transparent" />
        </div>
      </div>

      {/* Text Area */}
      <div className="text-area items-start text-left">
        {/* Section Number */}
        <span ref={numberRef} className="deco-number mb-6 block">
          03 —
        </span>

        {/* Headlines */}
        <div className="space-y-2 mb-10">
          <div ref={headline1Ref} className="headline-h2 text-primary">
            {t.investment.headline1}
          </div>
          <div ref={headline2Ref} className="headline-h2 text-primary">
            {t.investment.headline2}
          </div>
          <div ref={headline3Ref} className="headline-h2 text-accent">
            {t.investment.headline3}
          </div>
        </div>

        {/* Body */}
        <p ref={bodyRef} className="body-text max-w-lg mb-8">
          {t.investment.body}
        </p>

        {/* Link */}
        <button
          ref={linkRef}
          onClick={() => scrollToSection('hybrid')}
          className="link-underline"
        >
          {t.investment.link}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
