import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileDown, ExternalLink, Layers, ShieldCheck, User } from 'lucide-react';
import { personalInfo, aboutData } from '../data/portfolioData';

const cardIconMap = {
  Layers,
  ShieldCheck,
};

export default function About() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="about" data-snap-target="About" className="snap-start relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Framed Portrait Spot */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto">
              {/* Warm studio rim-light */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/20 via-transparent to-[#F3E5AB]/10 blur-2xl"
              />

              <div className="relative rounded-[1.75rem] border border-white/10 bg-[#121216]/90 backdrop-blur-md p-3 shadow-2xl">
                <div className="relative aspect-[4/5] rounded-[1.25rem] overflow-hidden bg-[#0A0A0C] border border-white/5 flex items-center justify-center">
                  {!portraitError ? (
                    <img
                      src={personalInfo.aboutPortraitPath || personalInfo.portraitPath}
                      alt={`${personalInfo.name} studio portrait`}
                      onError={() => setPortraitError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-8">
                      <div className="w-20 h-20 rounded-2xl border border-[#D4AF37]/30 bg-[#121216] flex items-center justify-center mb-4">
                        <User className="w-8 h-8 text-[#D4AF37]" />
                      </div>
                      <p className="font-display text-lg font-semibold text-[#F5F5F7]">
                        {personalInfo.name}
                      </p>
                      <p className="text-xs text-[#9CA3AF] mt-1">
                        {personalInfo.role}
                      </p>
                    </div>
                  )}

                  {/* Subtle architectural corner badge */}
                  <div className="absolute bottom-4 left-4 right-4 px-4 py-3 rounded-xl bg-[#0A0A0C]/85 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                        Focus
                      </p>
                      <p className="text-xs font-medium text-[#F5F5F7]">
                        Distributed Systems &amp; Full-Stack
                      </p>
                    </div>
                    <span className="text-xs font-display font-semibold text-[#9CA3AF]">
                      B.Tech CS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio, CTA & 2 Bento Mini-Cards */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#D4AF37]" />
                <span className="text-xs uppercase tracking-[0.26em] text-[#D4AF37] font-medium">
                  {aboutData.eyebrow}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F7] leading-tight">
                {aboutData.heading}
              </h2>
            </div>

            <div className="space-y-4 text-[#9CA3AF] text-base sm:text-lg leading-relaxed">
              <p className="text-[#F5F5F7]/90">{aboutData.bio}</p>
              <p className="text-sm sm:text-base">{aboutData.extendedBio}</p>
            </div>

            {/* View & Download Resume CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#D4AF37] text-[#0A0A0C] text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[#F3E5AB] hover:shadow-[0_0_32px_rgba(212,175,55,0.48)]"
              >
                <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>View Resume</span>
              </a>

              <a
                href={personalInfo.resumePath}
                download="Prajwal_AR_Resume.pdf"
                aria-label="Download Resume PDF"
                className="group inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full border border-white/10 bg-[#121216]/90 text-[#F5F5F7] text-sm font-medium transition-all duration-300 hover:border-[#D4AF37]/50 hover:text-[#F3E5AB]"
              >
                <FileDown className="w-4 h-4 text-[#D4AF37] transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Download PDF</span>
              </a>
            </div>

            {/* Two Sleek Mini-Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {aboutData.focusCards.map((card, idx) => {
                const Icon = cardIconMap[card.icon] || Layers;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group rounded-2xl bg-[#121216]/90 backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/50 p-5 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
                        {card.label}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#9CA3AF] group-hover:text-[#D4AF37] group-hover:border-[#D4AF37]/40 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#F5F5F7] mb-1.5">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
