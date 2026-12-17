import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-gradient-to-b from-[#CF0D17] via-[#D6040D] to-[#D80000] text-white pt-0 pb-36 md:pb-44 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 items-center gap-12 lg:gap-16 relative z-10">
        {/* Left: Hanging Lanyard ID Card flush from top seam (exact match to video Page 2!) */}
        <div className="md:col-span-5 flex justify-center relative">
          <div className="relative flex flex-col items-center lanyard-swing">
            {/* Black lanyard ribbon hanging directly from the Hero bottom edge */}
            <div className="w-2.5 h-16 sm:h-20 bg-[#111827] shadow-md" />
            {/* Silver/White clasp */}
            <div className="w-6 h-4 bg-[#E5E7EB] rounded-sm -mt-1 border border-black/20 shadow-sm z-10 flex items-center justify-center">
              <div className="w-3 h-1 bg-[#9CA3AF] rounded-full" />
            </div>
            {/* Card top clip holder */}
            <div className="w-16 h-3.5 bg-[#0F172A] rounded-t-md -mt-0.5 z-10" />

            {/* Clean Framed Portrait Badge — NO bottom overlay bar, pure photo like video! */}
            <motion.div
              whileHover={{ rotate: 1.5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              className="relative w-[255px] sm:w-[290px] aspect-[3/4] rounded-[20px] border-[10px] border-[#0F172A] bg-[#C80B15] shadow-[0_28px_60px_rgba(40,0,0,0.48)] overflow-hidden"
            >
              <img
                src="/about-portrait.jpg?v=3"
                alt={PROFILE.fullName}
                className="w-full h-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10" />
            </motion.div>
          </div>

          {/* Decorative 4-point dark crimson sparkle star (bottom-left like video!) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="w-12 h-12 text-[#8E0000] absolute bottom-2 left-2 sm:left-6 opacity-85"
            fill="currentColor"
          >
            <path d="M32 2 C34 20, 44 30, 62 32 C44 34, 34 44, 32 62 C30 44, 20 34, 2 32 C20 30, 30 20, 32 2 Z" />
          </svg>
        </div>

        {/* Right: Hello! Bio (with bold BLACK name highlight matching video!) & Floating Tech Icons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="md:col-span-7 pt-6 md:pt-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-[3.5rem] font-extrabold tracking-[-0.03em] text-[#111111]">
            Hello!
          </h2>

          <p className="mt-5 text-white/95 text-base sm:text-lg md:text-[1.15rem] leading-relaxed font-medium max-w-2xl">
            Hi, my name is{' '}
            <span className="text-[#111111] font-extrabold uppercase tracking-tight">
              {PROFILE.fullName}
            </span>
            , a passionate full-stack &amp; AI developer based in Bengaluru, India, pursuing
            B.Tech CSE at MIT Bengaluru (MAHE) — dedicated to crafting clean, functional, and
            highly scalable web applications.
          </p>

          <p className="mt-3.5 text-white/80 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
            {PROFILE.aboutSubline}
          </p>

          {/* Floating Tech Icons Row (React, JS/Node, Python, Gemini — matching video!) */}
          <div className="mt-10 flex flex-wrap items-center gap-7 sm:gap-9">
            {/* React Atom */}
            <div className="float-slow flex flex-col items-center gap-1.5" title="React & Next.js">
              <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#61DAFB] drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)]">
                <circle cx="32" cy="32" r="5" fill="currentColor" />
                <ellipse cx="32" cy="32" rx="24" ry="9.5" fill="none" stroke="currentColor" strokeWidth="2.8" />
                <ellipse
                  cx="32"
                  cy="32"
                  rx="24"
                  ry="9.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  transform="rotate(60 32 32)"
                />
                <ellipse
                  cx="32"
                  cy="32"
                  rx="24"
                  ry="9.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  transform="rotate(120 32 32)"
                />
              </svg>
            </div>

            {/* Node / JS Hexagon */}
            <div className="float-delayed flex flex-col items-center gap-1.5" title="Node.js & JavaScript">
              <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)]">
                <polygon
                  points="32,5 55,18 55,46 32,59 9,46 9,18"
                  fill="none"
                  stroke="#8CC84B"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <text
                  x="32"
                  y="39"
                  textAnchor="middle"
                  fill="#A6E263"
                  fontSize="19"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  JS
                </text>
              </svg>
            </div>

            {/* Python Badge */}
            <div className="float-delayed-2 flex flex-col items-center gap-1.5" title="Python & AI/ML">
              <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)]">
                <rect x="8" y="8" width="48" height="48" rx="14" fill="none" stroke="#FFD43B" strokeWidth="3" />
                <text
                  x="32"
                  y="39"
                  textAnchor="middle"
                  fill="#FFD43B"
                  fontSize="18"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  PY
                </text>
              </svg>
            </div>

            {/* Gemini / Generative AI Sparkle */}
            <div className="float-slow flex flex-col items-center gap-1.5" title="Generative AI & Gemini">
              <svg viewBox="0 0 64 64" className="w-11 h-11 text-white drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)]" fill="none">
                <path
                  d="M32 6 C34 22, 42 30, 58 32 C42 34, 34 42, 32 58 C30 42, 22 34, 6 32 C22 30, 30 22, 32 6 Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="rgba(255,255,255,0.16)"
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Iconic Dual-Layer Smooth Wavy Transition to Light Canvas (#F5F5F7) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-24 sm:h-32 md:h-40 block"
        >
          {/* Back subtle lighter crimson/rose wave shadow */}
          <path
            d="M0,98 C240,145 480,28 780,62 C1060,94 1260,124 1440,74 L1440,160 L0,160 Z"
            fill="rgba(255, 115, 130, 0.35)"
          />
          {/* Front crisp off-white canvas wave */}
          <path
            d="M0,122 C250,156 500,48 800,76 C1090,104 1270,136 1440,86 L1440,160 L0,160 Z"
            fill="#F5F5F7"
          />
        </svg>
      </div>
    </section>
  );
};
