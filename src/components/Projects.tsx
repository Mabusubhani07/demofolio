import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FEATURED_PROJECTS, SYSTEM_LOGS } from '../data/portfolioData';

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#F5F5F7] text-[#111111] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-sm font-semibold text-[#71717A] tracking-tight">
            Featured Work
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]">
            Selected Projects &amp; Ventures
          </h2>
        </motion.div>

        {/* 3-Column Featured Project Cards (with top pinhole dot + hover crimson title) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between rounded-[22px] bg-[#EFEFF2]/90 border border-black/[0.06] p-7 pt-9 shadow-[0_8px_28px_rgba(0,0,0,0.035)] hover:bg-white hover:border-[#D80000]/30 hover:shadow-[0_20px_44px_rgba(216,0,0,0.08)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Subtle top pinhole dot matching video cards */}
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-black/[0.12] group-hover:bg-[#D80000] transition-colors" />

              <div>
                <p className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#D80000]">
                  {project.category}
                </p>

                <h3 className="mt-2.5 text-xl sm:text-[1.35rem] font-extrabold tracking-tight text-[#111111] group-hover:text-[#D80000] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
                  {project.description}
                </p>

                {/* Tech pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white border border-black/[0.06] text-[11.5px] font-medium text-[#27272A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Link */}
              <div className="mt-8 pt-4 border-t border-black/[0.06]">
                <a
                  href={project.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#18181B] group-hover:text-[#D80000] transition-colors"
                >
                  <span>{project.linkLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* System Logs & Leadership / Hackathons (matches "System Logs & Other Repositories" in video!) */}
        <div className="mt-24">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#52525B]"
          >
            System Logs &amp; Leadership / Hackathons
          </motion.h3>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {SYSTEM_LOGS.map((log, idx) => (
              <motion.div
                key={log.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group flex items-start justify-between gap-4 pb-5 border-b border-black/[0.07] hover:border-[#D80000]/40 transition-colors"
              >
                <div className="min-w-0">
                  {log.url ? (
                    <a
                      href={log.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[15px] font-bold text-[#27272A] group-hover:text-[#D80000] truncate transition-colors"
                    >
                      {log.title}
                    </a>
                  ) : (
                    <p className="text-[15px] font-bold text-[#27272A] group-hover:text-[#D80000] truncate transition-colors">
                      {log.title}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-[#71717A] leading-snug">
                    {log.subtitle}
                  </p>
                </div>

                <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#E7E8EC] text-[#3F3F46] text-[11px] font-mono font-medium group-hover:bg-[#D80000] group-hover:text-white transition-colors">
                  {log.badge}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Centered Italic Serif Editorial Divider Caption (exact match to video!) */}
          <p className="mt-20 text-center font-serifItalic italic text-xl sm:text-2xl text-[#71717A] select-none">
            Reviewing architecture &amp; engineering matrices continuously...
          </p>
        </div>
      </div>
    </section>
  );
};
