import React, { useEffect, useRef } from 'react';
import { Quote, CheckCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TestimonialsSection: React.FC = () => {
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

  return (
    <section
      id="cau-chuyen"
      ref={sectionRef}
      className="py-20 md:py-32 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-4">
            {siteContent.testimonials.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary">
            {siteContent.testimonials.headline}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteContent.testimonials.items.map((testimonial, index) => (
            <div
              key={index}
              data-reveal
              className="bg-white p-8 md:p-10 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 opacity-0 translate-y-8"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-accent/20" />
              </div>

              {/* Quote Text */}
              <blockquote className="text-lg text-gray-900 leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Result Badge */}
              <div className="mb-6 p-4 bg-accent/5 rounded-xl border border-accent/10">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-primary">
                    {testimonial.result}
                  </p>
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-primary">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
