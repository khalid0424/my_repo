import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useLanguage } from '../App';
import { Sparkles } from 'lucide-react';

interface EarlyAdopterBannerProps {
  className?: string;
}

export default function EarlyAdopterBanner({ className = '' }: EarlyAdopterBannerProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`bg-primary py-8 ${className}`}
    >
      <div className="max-w-4xl mx-auto px-6">
        <div
          ref={bannerRef}
          className="flex items-center gap-4 p-5 border border-accent/30 rounded-lg bg-accent/5"
        >
          <Sparkles className="w-5 h-5 text-accent flex-shrink-0" />
          <p className="text-sm text-primary">
            {t.earlyAdopter.banner}
          </p>
        </div>
      </div>
    </section>
  );
}
