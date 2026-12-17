import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md border-b border-black/[0.06] py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          className={`text-xl md:text-2xl font-extrabold tracking-tight transition-colors ${
            scrolled ? 'text-[#111111]' : 'text-white'
          }`}
        >
          {PROFILE.brandShort}
          <span className={scrolled ? 'text-[#D80000]' : 'text-white/90'}>.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-[#333333] hover:text-[#D80000]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Hire Me Pill */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
              scrolled
                ? 'bg-[#111111] text-white hover:bg-[#D80000]'
                : 'bg-white/15 text-white border border-white/25 backdrop-blur-sm hover:bg-white hover:text-[#D80000]'
            }`}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-[#111111]' : 'text-white'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-black/10 px-6 py-5 shadow-xl">
          <div className="flex flex-col gap-3.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-[#111111] hover:text-[#D80000] py-1"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center px-5 py-2.5 rounded-full bg-[#111111] text-white text-sm font-semibold hover:bg-[#D80000] transition-colors"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
