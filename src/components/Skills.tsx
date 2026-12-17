import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="bg-[#F5F5F7] text-[#111111] py-20 md:py-28 border-t border-black/[0.04]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#71717A]">
            TECHNICAL STACK
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-[-0.03em] text-[#111111]">
            Technologies I Work With
          </h2>
          <p className="mt-3 text-[#6B7280] text-sm sm:text-base">
            Full-stack expertise across modern web development, AI/ML, databases, and core computer science.
          </p>
        </motion.div>

        {/* 2x2 Bento Grid matching video */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-2xl bg-white/75 border border-black/[0.06] p-7 shadow-[0_6px_24px_rgba(0,0,0,0.03)] hover:border-[#D80000]/25 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-all duration-300"
            >
              <h3 className="text-[15px] font-bold text-[#18181B] tracking-tight">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-lg bg-[#EBECEF] text-[#27272A] text-xs sm:text-[13px] font-medium hover:bg-[#D80000] hover:text-white transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
