import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';
import {
  BookOpen,
  Bot,
  ClipboardCheck,
  TrendingUp,
  Calendar,
  Users,
  Shield,
  Mail,
} from 'lucide-react';

interface FeaturesSectionProps {
  className?: string;
}

const featureIcons = [
  BookOpen,
  Bot,
  ClipboardCheck,
  TrendingUp,
  Calendar,
  Users,
  Shield,
  Mail,
];

export default function FeaturesSection({ className = '' }: FeaturesSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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

      // Intro animation
      gsap.fromTo(
        introRef.current,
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

      // Grid items animation
      const gridItems = gridRef.current?.children;
      if (gridItems) {
        gsap.fromTo(
          gridItems,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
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
      id="features"
      className={`bg-secondary py-24 lg:py-32 ${className}`}
    >
      {/* Decorative line */}
      <div className="absolute left-[4vw] top-0 w-px h-full bg-dark/10" />

      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Title */}
        <h2
          ref={titleRef}
          className="headline-h2 text-dark mb-6"
        >
          {t.features.title}
        </h2>

        {/* Intro */}
        <p
          ref={introRef}
          className="body-text text-dark/70 max-w-2xl mb-16"
        >
          {t.features.intro}
        </p>

        {/* Feature Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-16"
        >
          {t.features.items.map((feature, index) => {
            const Icon = featureIcons[index];
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg hover:bg-dark/5 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-dark text-lg">
                    {feature}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTAs */}
        <div ref={ctaRef} className="flex gap-4">
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-primary"
          >
            {t.features.ctaPrimary}
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="btn-outline-dark"
          >
            {t.features.ctaSecondary}
          </button>
        </div>
      </div>
    </section>
  );
}
