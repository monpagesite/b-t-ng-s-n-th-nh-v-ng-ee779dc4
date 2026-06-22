import React, { useEffect, useRef } from 'react';
import { Award } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TeamSection: React.FC = () => {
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
      id="doi-ngu"
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-4">
            {siteContent.team.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
            {siteContent.team.headline}
          </h2>
          <p className="text-lg text-muted max-w-3xl leading-relaxed">
            {siteContent.team.subtext}
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {siteContent.team.members.map((member, index) => (
            <div
              key={index}
              data-reveal
              className="group opacity-0 translate-y-8 transition-all duration-700"
            >
              {/* Photo */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent"></div>
                
                {/* Stats Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-semibold text-primary">
                    {member.stats}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-accent uppercase tracking-wide">
                    {member.role}
                  </p>
                </div>
                <p className="text-base text-muted leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
