import React from 'react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#141414] text-white pt-14 pb-10 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top 3-Column Monospace Metadata Row (exact layout from video frame 09.00s!) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs font-mono text-white/70">
          <div className="space-y-1">
            <p className="text-white/90">AI &amp; Full Stack Engineering</p>
            <p>Next.js, React, Python, RAG</p>
            <p>MIT Bengaluru — MAHE</p>
          </div>

          <div className="sm:text-center space-y-1">
            <p>Google Student Ambassador &apos;26</p>
            <a
              href="#projects"
              className="inline-block underline underline-offset-4 text-white hover:text-[#D80000] transition-colors"
            >
              View Work
            </a>
          </div>

          <div className="sm:text-right space-y-1">
            <p className="uppercase tracking-wider text-white/90">BENGALURU, INDIA</p>
            <p>2026</p>
          </div>
        </div>

        {/* Giant Centered Bold Lowercase Brand Wordmark (exact match to "sushmita" in video!) */}
        <div className="my-14 sm:my-20 text-center overflow-hidden">
          <a
            href="#home"
            className="inline-block font-extrabold tracking-[-0.045em] text-white leading-none text-[13vw] sm:text-[11.5vw] lg:text-[9.5rem] hover:text-white/90 transition-colors select-none"
          >
            {PROFILE.brandFooter}
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col md:flex-row items-start md:items-end justify-between gap-6 font-mono text-xs">
          <div className="space-y-2">
            <a
              href="#contact"
              className="inline-block underline underline-offset-4 text-white font-semibold hover:text-[#D80000] transition-colors"
            >
              Contact
            </a>
            <p className="text-white/55 text-[11px]">
              &copy; 2026 {PROFILE.fullName} • Maab Tech Studio | Built with React
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <div className="flex items-center gap-5 text-white/70">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.links.maabStudio}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Maab Studio
              </a>
            </div>

            <a
              href={`mailto:${PROFILE.email}`}
              className="underline underline-offset-4 text-white hover:text-[#D80000] transition-colors"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
