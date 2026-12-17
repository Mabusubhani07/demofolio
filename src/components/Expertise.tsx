import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EXPERTISE_CARDS } from '../data/portfolioData';

export const Expertise: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="expertise"
      className="relative bg-[#F5F5F7] text-[#111111] py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        {/* Top Row: Left Editorial Headline + Card 01 on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
          {/* Left Sticky/Editorial Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative z-10"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-black/[0.08] text-xs font-semibold text-[#444444] shadow-sm">
              My Expertise
            </span>

            <h2 className="mt-6 text-4xl sm:text-5xl md:text-[3.7rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#141414]">
              <span className="block">Building</span>
              <span className="block">Modern Digital</span>
              <span className="block">Solutions with</span>
              <span className="block">Code &amp; AI</span>
            </h2>

            <p className="mt-5 text-[#555555] text-base sm:text-lg leading-relaxed max-w-md">
              Combining full-stack development, artificial intelligence, and strong DSA
              foundations to create scalable and impactful digital experiences.
            </p>
          </motion.div>

          {/* Curved Dashed Connector SVG behind cards (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 880"
            fill="none"
            className="hidden lg:block pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[900px] h-[880px] z-0"
          >
            {/* Curve from Card 01 -> Card 02 */}
            <path
              d="M 620 130 C 460 190, 390 250, 330 330"
              stroke="#9CA3AF"
              strokeWidth="1.6"
              strokeDasharray="5 6"
            />
            {/* Arrow head near midpoint */}
            <path
              d="M 416 254 L 402 266 M 402 266 L 417 268 M 402 266 L 404 251"
              stroke="#374151"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Curve from Card 02 -> Card 03 */}
            <path
              d="M 405 495 C 510 535, 580 560, 650 580"
              stroke="#9CA3AF"
              strokeWidth="1.6"
              strokeDasharray="5 6"
            />
            {/* Curve from Card 03 -> Card 04 */}
            <path
              d="M 650 715 C 570 760, 510 785, 450 805"
              stroke="#9CA3AF"
              strokeWidth="1.6"
              strokeDasharray="5 6"
            />
          </svg>

          {/* Card 01 (Top Right) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end lg:pt-8 relative z-10">
            <HangingExpertiseCard
              card={EXPERTISE_CARDS[0]}
              index={0}
              isHighlighted={hoveredIdx === 0 || hoveredIdx === null}
              onHover={setHoveredIdx}
            />
          </div>
        </div>

        {/* Second Row: Card 02 (Center-Left) */}
        <div className="mt-10 lg:mt-16 flex justify-center lg:justify-start lg:pl-[18%] relative z-10">
          <HangingExpertiseCard
            card={EXPERTISE_CARDS[1]}
            index={1}
            isHighlighted={hoveredIdx === 1 || hoveredIdx === null}
            onHover={setHoveredIdx}
          />
        </div>

        {/* Third Row: Card 03 (Right) */}
        <div className="mt-10 lg:-mt-8 flex justify-center lg:justify-end lg:pr-[6%] relative z-10">
          <HangingExpertiseCard
            card={EXPERTISE_CARDS[2]}
            index={2}
            isHighlighted={hoveredIdx === 2 || hoveredIdx === null}
            onHover={setHoveredIdx}
          />
        </div>

        {/* Fourth Row: Card 04 (Center-Left) + Signature Italic Caption */}
        <div className="mt-10 lg:mt-4 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-10 lg:pl-[24%] relative z-10">
          <HangingExpertiseCard
            card={EXPERTISE_CARDS[3]}
            index={3}
            isHighlighted={hoveredIdx === 3}
            onHover={setHoveredIdx}
          />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-serifItalic italic text-2xl sm:text-3xl text-[#52525B] lg:pb-10 lg:pr-8 select-none"
          >
            Turning ideas into reality
          </motion.p>
        </div>
      </div>
    </section>
  );
};

interface HangingCardProps {
  card: (typeof EXPERTISE_CARDS)[number];
  index: number;
  isHighlighted: boolean;
  onHover: (idx: number | null) => void;
}

const HangingExpertiseCard: React.FC<HangingCardProps> = ({
  card,
  index,
  isHighlighted,
  onHover,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34, rotate: card.tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: card.tilt }}
      whileHover={{
        rotate: 0,
        scale: 1.04,
        y: -6,
        transition: { type: 'spring', stiffness: 260, damping: 18 },
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      className={`group relative w-full max-w-[305px] rounded-[24px] p-7 pt-10 cursor-pointer transition-all duration-300 ${
        isHighlighted
          ? 'bg-[#D80000] text-white shadow-[0_24px_50px_rgba(216,0,0,0.34)] border-2 border-[#D80000]'
          : 'bg-white/95 text-[#111111] shadow-[0_14px_38px_rgba(0,0,0,0.08)] border-2 border-[#D80000]/70 hover:bg-[#D80000] hover:text-white hover:shadow-[0_24px_50px_rgba(216,0,0,0.34)]'
      }`}
    >
      {/* Top Red Accent Header Strip (visible in non-highlighted white state like video frame 02.30s!) */}
      {!isHighlighted && (
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-6 bg-[#D80000] rounded-t-[21px] transition-opacity duration-300 group-hover:opacity-0" />
      )}

      {/* Iconic Punched Circular Tag Hole at Top Center */}
      <div
        className={`absolute top-3.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full shadow-inner transition-colors ${
          isHighlighted
            ? 'bg-[#F5F5F7] ring-2 ring-black/10'
            : 'bg-[#F5F5F7] ring-2 ring-black/15'
        }`}
      />

      <span
        className={`block font-mono text-xs font-semibold tracking-widest mb-2.5 transition-colors ${
          isHighlighted ? 'text-white/75' : 'text-[#9CA3AF] group-hover:text-white/75'
        }`}
      >
        {card.num}
      </span>

      <h3 className="text-xl sm:text-[1.35rem] font-extrabold tracking-tight leading-snug">
        {card.title}
      </h3>

      <p
        className={`mt-3 text-[13.5px] leading-relaxed transition-colors ${
          isHighlighted ? 'text-white/90' : 'text-[#52525B] group-hover:text-white/90'
        }`}
      >
        {card.description}
      </p>
    </motion.div>
  );
};
