import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_2px_20px_rgba(26,43,74,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="font-serif text-2xl font-bold text-primary">
              {siteContent.header.logo}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {siteContent.header.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-sm font-medium text-gray-900 hover:text-accent transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Phone CTA */}
            <a
              href={`tel:${siteContent.header.phone}`}
              className="hidden md:flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-full font-medium text-sm hover:bg-accent/90 hover:shadow-lg transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
              {siteContent.header.phone}
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 text-primary"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-primary">
            <div className="flex flex-col h-full">
              {/* Close Button */}
              <div className="flex justify-end p-6">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-white"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Nav Links */}
              <nav className="flex flex-col items-center justify-center flex-1 space-y-8">
                {siteContent.header.nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-3xl font-medium text-white hover:text-accent transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={`tel:${siteContent.header.phone}`}
                  className="flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-full font-medium text-lg mt-8"
                >
                  <Phone className="w-5 h-5" />
                  {siteContent.header.phone}
                </a>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
