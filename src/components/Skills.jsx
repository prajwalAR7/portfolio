import { motion } from 'framer-motion';
import { Code2, Server, Layout, Database } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const categoryIcons = {
  Languages: Code2,
  'Backend & Microservices': Server,
  Frontend: Layout,
  'Databases & DevOps': Database,
};

export default function Skills() {
  return (
    <section id="skills" className="snap-start relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-4 mb-14"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#D4AF37]" />
            <span className="text-xs uppercase tracking-[0.26em] text-[#D4AF37] font-medium">
              Skills &amp; Stack
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F7]">
            Engineering Toolkit
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] max-w-xl">
            A pragmatic stack centered on typed backends, distributed persistence,
            containerized delivery, and tactile frontend craft.
          </p>
        </motion.div>

        {/* Categorized Pill Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((group, idx) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-[1.5rem] bg-[#121216]/95 backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/50 p-6 sm:p-8 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F5F5F7] group-hover:text-[#F3E5AB] transition-colors">
                      {group.category}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-1">{group.subtitle}</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-2 rounded-xl bg-[#0A0A0C]/80 border border-white/10 text-xs sm:text-sm font-medium text-[#F5F5F7]/90 hover:border-[#D4AF37]/50 hover:text-[#F3E5AB] transition-colors duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
