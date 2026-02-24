import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';
import { Check, Sparkles } from 'lucide-react';

interface PricingSectionProps {
  className?: string;
}

export default function PricingSection({ className = '' }: PricingSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Banner animation
      gsap.fromTo(
        bannerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const plans = [
    { key: 'starter', data: t.pricing.starter },
    { key: 'team', data: t.pricing.team },
    { key: 'custom', data: t.pricing.custom },
  ];

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className={`bg-primary py-24 lg:py-32 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Title */}
        <h2
          ref={titleRef}
          className="headline-h2 text-primary mb-8"
        >
          {t.pricing.title}
        </h2>

        {/* Early Adopter Banner */}
        <div
          ref={bannerRef}
          className="flex items-center gap-4 p-5 border border-accent/30 rounded-lg bg-accent/5 mb-12"
        >
          <Sparkles className="w-5 h-5 text-accent flex-shrink-0" />
          <p className="text-sm text-primary">
            {t.earlyAdopter.banner}
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {plans.map((plan) => (
            <div
              key={plan.key}
              className="pricing-card flex flex-col"
            >
              {/* Plan Name */}
              <span className="mono-label text-secondary mb-4">
                {plan.data.name}
              </span>

              {/* Price */}
              <div className="font-display text-3xl font-bold text-primary mb-2">
                {plan.data.price}
              </div>

              {/* Description */}
              <p className="body-text text-sm mb-6">
                {plan.data.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.data.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => scrollToSection('contact')}
                className={`w-full py-3 px-4 rounded text-sm font-medium transition-all ${
                  plan.key === 'team'
                    ? 'bg-accent text-dark hover:shadow-lg hover:shadow-accent/20'
                    : 'border border-white/20 text-primary hover:border-white/40'
                }`}
              >
                {plan.data.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
