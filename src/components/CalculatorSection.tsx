import React, { useEffect, useRef } from 'react';
import { Calculator } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const CalculatorSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-reveal]').forEach((el) => {
              el.classList.add('revealed');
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

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.querySelector('#lien-he');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 bg-gradient-to-br from-accent via-accent to-accent/90 relative overflow-hidden"
    >
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        <div
          data-reveal
          className="opacity-0 translate-y-8 transition-all duration-700 space-y-8"
        >
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Calculator className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
            {siteContent.calculator.headline}
          </h2>

          {/* Description */}
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            {siteContent.calculator.description}
          </p>

          {/* CTA */}
          <div className="pt-4">
            <a
              href="#lien-he"
              onClick={handleClick}
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-accent rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              {siteContent.calculator.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
