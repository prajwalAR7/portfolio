import { Fragment, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Server,
  Cpu,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const stickyTopClasses = ['top-24', 'top-28', 'top-32'];

function ProjectVisualPanel({ project }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0C]">
      {!imgError && project.image ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="relative h-full w-full flex flex-col justify-between p-6 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_65%)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-[#F3E5AB]">
              <Server className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>System Blueprint</span>
            </span>
            <Cpu className="w-5 h-5 text-[#D4AF37]/60" />
          </div>

          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
              <span className="h-[1px] flex-1 bg-gradient-to-r from-[#D4AF37]/70 to-white/15" />
              <span className="w-2.5 h-2.5 rounded-full border border-[#D4AF37]" />
            </div>
            <p className="font-display text-sm tracking-wide text-[#F5F5F7]/85">
              {project.architectureLabel}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function StackingProjectCard({ project, index, total, containerProgress }) {
  const topClass = stickyTopClasses[index] || 'top-32';
  const isLast = index === total - 1;

  // As subsequent cards scroll over this card, scale it down to 0.96 and dim slightly
  const rangeStart = index / total;
  const rangeEnd = Math.min((index + 1) / total, 1);

  const scale = useTransform(
    containerProgress,
    [rangeStart, rangeEnd],
    [1, isLast ? 1 : 0.96]
  );
  const dimOpacity = useTransform(
    containerProgress,
    [rangeStart, rangeEnd],
    [0, isLast ? 0 : 0.38]
  );

  return (
    <div
      className={`sticky ${topClass} mb-12 last:mb-0`}
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        data-cursor="interactive"
        className="group relative overflow-hidden rounded-[2rem] bg-[#121216]/95 backdrop-blur-xl border border-white/10 hover:border-[#D4AF37]/45 p-6 sm:p-8 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-colors duration-300"
      >
        {/* Dynamic dim overlay when buried beneath incoming card */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#0A0A0C] z-30"
        />

        {/* Top Editorial Header Row */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-white/10">
          <div className="flex items-start gap-5 sm:gap-7">
            <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#D4AF37]/50 group-hover:text-[#D4AF37] transition-colors leading-none">
              {project.number}
            </span>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37] font-semibold">
                  {project.eyebrow || project.category}
                </span>
                {project.isPlaceholder && (
                  <span className="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.03] text-[10px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                    Template
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F5F5F7] group-hover:text-[#F3E5AB] transition-colors">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Pill-shaped Action Buttons on Top-Right */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37] text-[#0A0A0C] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#F3E5AB] hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] transition-all"
              >
                <span>Live Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span
                title="Add liveUrl in src/data/portfolioData.js when deployed"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-[#9CA3AF]/60 text-xs font-medium uppercase tracking-[0.16em] cursor-not-allowed"
              >
                <span>Live Project</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-[#0A0A0C]/80 text-[#F5F5F7] text-xs font-semibold uppercase tracking-[0.16em] hover:border-[#D4AF37]/60 hover:text-[#F3E5AB] transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Summary & Tech Stack Tags */}
        <div className="relative z-10 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-2xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 lg:justify-end">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-[#F5F5F7]/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Dual-Panel Visual Showcase Area */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
          <div className="lg:col-span-7">
            <ProjectVisualPanel project={project} />
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0A0A0C]/80 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">
                Architecture Highlights
              </span>
              <ul className="space-y-3">
                {(project.highlights || []).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.18em] text-[#9CA3AF]">
                Topology
              </span>
              <span className="font-display text-[#F3E5AB] truncate max-w-[230px]">
                {project.architectureLabel}
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const deckRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="projects" className="snap-start relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4AF37]" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#D4AF37] font-medium">
                Flagship Projects
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F7]">
              Engineered Systems &amp; Builds
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9CA3AF] max-w-md">
            Scroll through the stacked architecture deck—production-inspired
            platforms and security-first services built for scale.
          </p>
        </motion.div>

        {/* Vertical Sticky-Stacking Card Deck */}
        <div ref={deckRef} className="relative pb-12">
          {projectsData.map((project, index) => (
            <Fragment key={project.id}>
              <div
                data-snap-target={project.title}
                aria-hidden="true"
                className="h-0 scroll-mt-24 pointer-events-none"
              />
              <StackingProjectCard
                project={project}
                index={index}
                total={projectsData.length}
                containerProgress={scrollYProgress}
              />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
