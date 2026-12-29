import { motion, useReducedMotion } from 'framer-motion';
import { educationData } from '../data/portfolioData';

export default function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      data-snap-target="Education"
      className="md:snap-start relative py-24 sm:py-32 bg-[#0B0B0E]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Centered Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <p className="text-[13px] tracking-[8px] uppercase text-[#D4AF37] font-medium mb-4 pl-[8px]">
            EDUCATION
          </p>
          <h2
            className="font-bold tracking-tight text-white leading-[1.08]"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(36px, 6vw, 72px)',
            }}
          >
            Academic <span className="text-[#D4AF37]">Timeline</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* 2px Vertical Line: left on <700px, centered on >=700px */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[15px] min-[700px]:left-1/2 min-[700px]:-translate-x-1/2 w-[2px]"
            style={{
              background:
                'linear-gradient(to bottom, transparent 0%, #D4AF37 12%, #D4AF37 88%, transparent 100%)',
              boxShadow: '0 0 14px rgba(212, 175, 55, 0.45)',
            }}
          />

          <div className="space-y-12 sm:space-y-14">
            {educationData.map((entry, idx) => {
              const isRight = idx % 2 === 0;

              return (
                <div key={entry.id} className="relative flex items-start">
                  {/* Glowing 18px Gold Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[16px] min-[700px]:left-1/2 top-8 -translate-x-1/2 w-[18px] h-[18px] rounded-full bg-[#D4AF37] border-2 border-[#F3E5AB] z-10"
                    style={{
                      boxShadow:
                        '0 0 16px rgba(212, 175, 55, 0.85), 0 0 32px rgba(212, 175, 55, 0.35)',
                    }}
                  />

                  {/* Card wrapper: stacked right of line on <700px, alternating right/left/right on >=700px */}
                  <div
                    className={`w-full pl-12 min-[700px]:w-1/2 ${
                      isRight
                        ? 'min-[700px]:ml-auto min-[700px]:pl-10'
                        : 'min-[700px]:mr-auto min-[700px]:pl-0 min-[700px]:pr-10'
                    }`}
                  >
                    <motion.article
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 40 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.6,
                        delay: prefersReducedMotion ? 0 : idx * 0.2,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="rounded-[24px] bg-[#121216] border border-[#2A2A31] px-[32px] py-[28px] transition-all duration-300 hover:border-[#D4AF37] hover:shadow-[0_14px_36px_rgba(212,175,55,0.12)] hover:-translate-y-[6px] motion-reduce:hover:translate-y-0"
                    >
                      <p className="text-sm font-bold text-[#D4AF37] tracking-wide">
                        {entry.year}
                      </p>

                      <h3
                        className="text-[26px] font-bold leading-snug text-white mt-2"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                      >
                        {entry.title}
                      </h3>

                      <p className="text-[13px] uppercase tracking-[0.14em] text-[#B9B2A0] mt-2">
                        {entry.school}
                      </p>

                      <div
                        aria-hidden="true"
                        className="h-[1px] w-full bg-[#2A2A31] my-5"
                      />

                      <ul className="space-y-2.5 text-sm text-[#E8DFC8]">
                        {entry.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0"
                            />
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
