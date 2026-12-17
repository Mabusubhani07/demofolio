import React from 'react';
import { motion } from 'framer-motion';
import { CREDENTIALS } from '../data/portfolioData';

export const Credentials: React.FC = () => {
  // Duplicate array for seamless infinite marquee
  const marqueeItems = [...CREDENTIALS, ...CREDENTIALS];

  // Generate 22 alternating piano/kinetic stripe columns for the signature black-white transition bar
  const stripes = Array.from({ length: 22 }, (_, i) => i);

  return (
    <section
      id="certifications"
      className="relative bg-[#F5F5F7] text-[#111111] pt-16 md:pt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-black/[0.08] text-[11px] font-semibold text-[#52525B] shadow-sm">
            System Badges
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl md:text-[2.85rem] font-extrabold tracking-[-0.035em] text-[#18181B]">
            <span className="relative inline-block">
              Professional
              {/* Signature crimson underline stroke under "Professional" */}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 w-full h-[3px] rounded-full bg-[#D80000]/80"
              />
            </span>{' '}
            Credentials
          </h2>
        </motion.div>
      </div>

      {/* Horizontal Marquee Rail with Dashed Connector Line */}
      <div className="relative mt-14 marquee-wrapper py-4">
        {/* Horizontal subtle dashed line behind pinhole dots */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[26px] left-0 right-0 border-t border-dashed border-black/15"
        />

        <div className="marquee-track gap-6 px-3">
          {marqueeItems.map((cred, idx) => (
            <div
              key={`${cred.id}-${idx}`}
              className="group relative w-[290px] sm:w-[320px] shrink-0 rounded-2xl bg-white/85 border border-black/[0.06] p-6 pt-8 shadow-[0_8px_24px_rgba(0,0,0,0.035)] hover:bg-white hover:border-[#D80000]/35 hover:shadow-[0_18px_36px_rgba(216,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Top pinhole dot */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-black/15 group-hover:bg-[#D80000] transition-colors" />

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#D80000]">
                  {cred.category}
                </span>
                <span className="text-[11px] font-mono text-[#A1A1AA]">
                  {cred.id}
                </span>
              </div>

              <h3 className="mt-3 text-[15.5px] font-bold text-[#18181B] leading-snug min-h-[44px] group-hover:text-[#D80000] transition-colors">
                {cred.title}
              </h3>

              <div className="mt-6 pt-3 border-t border-black/[0.05]">
                <p className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-[#A1A1AA]">
                  ISSUED SYSTEM NODE
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#3F3F46]">
                  {cred.issuer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Italic Serif Hint Caption */}
      <p className="mt-8 mb-16 text-center font-serifItalic italic text-lg sm:text-xl text-[#71717A] px-4">
        Hover track to inspect credentials • Total of {CREDENTIALS.length} verified milestones running
      </p>

      {/* SIGNATURE BLACK-AND-WHITE PIANO KEY / KINETIC STRIPE TRANSITION INTO CONTACT */}
      <div
        aria-hidden="true"
        className="w-full h-24 sm:h-28 md:h-32 bg-[#0E0E0E] flex items-stretch overflow-hidden border-t border-black/10"
      >
        {stripes.map((i) => {
          const isWhite = i % 2 === 1;
          const slightTilt = i === 11 ? '-skew-x-6' : i === 17 ? 'skew-x-3' : '';
          return (
            <div
              key={i}
              className={`flex-1 transition-transform duration-500 hover:scale-y-90 origin-top ${slightTilt} ${
                isWhite ? 'bg-[#F5F5F7]' : 'bg-[#0E0E0E]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
