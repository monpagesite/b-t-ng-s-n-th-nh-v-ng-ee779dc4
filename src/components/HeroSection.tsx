import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-reveal]').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('revealed');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.querySelector('#lien-he');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-radial from-surface via-white to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1
              data-reveal
              className="font-serif text-5xl md:text-7xl font-bold text-primary leading-[1.1] tracking-tight opacity-0 translate-y-8 transition-all duration-700"
            >
              {siteContent.hero.headline}
            </h1>

            <p
              data-reveal
              className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed opacity-0 translate-y-8 transition-all duration-700"
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 opacity-0 translate-y-8 transition-all duration-700"
            >
              <a
                href="#lien-he"
                onClick={handleCTAClick}
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white rounded-full font-semibold text-base shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                {siteContent.hero.cta.primary}
              </a>
              <a
                href="#dich-vu"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#dich-vu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold text-base hover:bg-primary hover:text-white transition-all duration-300"
              >
                {siteContent.hero.cta.secondary}
              </a>
            </div>

            {/* Trust Badge */}
            <p
              data-reveal
              className="text-sm text-muted opacity-0 translate-y-8 transition-all duration-700"
            >
              {siteContent.hero.trustBadge}
            </p>
          </div>

          {/* Right Image */}
          <div
            data-reveal
            className="relative opacity-0 scale-95 transition-all duration-700"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={siteContent.hero.image}
                alt="Ngôi nhà mơ ước"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
