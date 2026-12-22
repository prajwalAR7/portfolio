import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDownRight, Sparkles } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const iconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Email: Mail,
};

const rotatingTitles = personalInfo.rotatingRoles || [
  'Full-Stack Developer',
  'Microservices Architect',
  'Cloud-Native Builder',
];

export default function Hero() {
  const [portraitError, setPortraitError] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  // Normalized mouse coordinates (-0.5 to 0.5) for subtle parallax depth
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.5 });

  // Portrait shifts gently opposite/with cursor; background glow moves deeper
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [18, -18]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingTitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normX);
    pointerY.set(normY);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const currentRole = rotatingTitles[roleIndex];
  const [roleFirst, ...roleRest] = currentRole.split(' ');
  const roleSecond = roleRest.join(' ');

  return (
    <section
      id="hero"
      data-snap-target="Hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="snap-start relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle radial warm-gold spotlight behind portrait with parallax */}
      <motion.div
        aria-hidden="true"
        style={{
          x: glowX,
          y: glowY,
          background:
            'radial-gradient(circle at 50% 48%, rgba(212, 175, 55, 0.17) 0%, rgba(212, 175, 55, 0.05) 34%, rgba(10, 10, 12, 0) 66%)',
        }}
        className="pointer-events-none absolute -inset-10"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Eyebrow, Bold Name, Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-6 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-3 justify-center lg:justify-start">
              <span className="h-[1px] w-8 bg-[#D4AF37]" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#D4AF37] font-medium">
                {personalInfo.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-[#F5F5F7] leading-[1.02]">
              {personalInfo.name.split(' ')[0]}{' '}
              <span className="bg-gradient-to-r from-[#F5F5F7] via-[#F3E5AB] to-[#D4AF37] bg-clip-text text-transparent">
                {personalInfo.name.split(' ').slice(1).join(' ')}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-md mx-auto lg:mx-0">
              {personalInfo.tagline}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4AF37] text-[#0A0A0C] text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[#F3E5AB] hover:shadow-[0_0_28px_rgba(212,175,55,0.45)]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-[#121216]/80 text-[#F5F5F7] text-sm font-medium transition-all duration-300 hover:border-[#D4AF37]/50 hover:text-[#F3E5AB]"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>

          {/* Center Column: Editorial Portrait Frame + Mouse-Parallax Depth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex justify-center order-1 lg:order-2"
          >
            <motion.div
              style={{ x: portraitX, y: portraitY }}
              className="relative w-72 h-88 sm:w-80 sm:h-[420px] flex items-center justify-center"
            >
              {/* Soft golden-amber circular backlight */}
              <motion.div
                aria-hidden="true"
                style={{ x: glowX, y: glowY }}
                className="absolute w-64 h-64 sm:w-76 sm:h-76 rounded-full bg-gradient-to-tr from-[#D4AF37]/30 via-[#F3E5AB]/15 to-transparent blur-3xl"
              />

              {/* Minimal floating geometric orbital accent */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2 rounded-full border border-dashed border-[#D4AF37]/20 pointer-events-none"
              />
              <motion.div
                aria-hidden="true"
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-2 right-6 w-3 h-3 rotate-45 border border-[#D4AF37]/70 bg-[#0A0A0C]"
              />

              {/* Portrait Container */}
              <div className="relative w-full h-full rounded-[2rem] border border-white/10 bg-[#121216]/80 backdrop-blur-md overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)] flex items-end justify-center group">
                {/* Warm rim border highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-[#D4AF37]/20"
                />

                {!portraitError ? (
                  <img
                    src={personalInfo.portraitPath}
                    alt={`${personalInfo.name} portrait`}
                    onError={() => setPortraitError(true)}
                    className="relative z-10 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-28 h-28 rounded-full border border-[#D4AF37]/40 bg-[#0A0A0C]/90 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(212,175,55,0.18)]">
                      <span className="font-display text-3xl font-bold tracking-tight text-[#F5F5F7]">
                        PAR<span className="text-[#D4AF37]">.</span>
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[11px] uppercase tracking-[0.2em] text-[#F3E5AB] mb-3">
                      <Sparkles className="w-3 h-3" />
                      <span>Portrait Slot</span>
                    </div>
                    <p className="text-xs text-[#9CA3AF] max-w-[200px] leading-relaxed">
                      Add your transparent cutout at{' '}
                      <code className="text-[#F3E5AB] bg-white/5 px-1.5 py-0.5 rounded">
                        public/portrait.png
                      </code>
                    </p>
                  </div>
                )}

                {/* Bottom obsidian fade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0A0C]/90 to-transparent z-20"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Kinetic Cycling Role Typography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col items-center lg:items-end text-center lg:text-right order-3 space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-[#121216]/90 text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              {personalInfo.role}
            </span>

            <div className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.06]">
              <div className="text-[#F5F5F7]">Creative</div>

              {/* Smooth vertical slide + blur rotator every 2.8s */}
              <div className="relative min-h-[2.2em] flex flex-col items-center lg:items-end justify-start overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRole}
                    initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -22, filter: 'blur(8px)' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center lg:items-end"
                  >
                    <span className="text-[#D4AF37]">{roleFirst}</span>
                    {roleSecond && (
                      <span className="text-[#F5F5F7]/45">{roleSecond}</span>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <p className="text-xs uppercase tracking-[0.22em] text-[#9CA3AF]">
              Based in {personalInfo.location} · B.Tech CSE
            </p>
          </motion.div>
        </div>

        {/* Bottom-left Vertical Social Icon Rail */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-14 lg:mt-0 lg:fixed lg:left-8 lg:bottom-8 z-30 flex lg:flex-col items-center justify-center gap-4"
        >
          {socialLinks.map((social) => {
            const Icon = iconMap[social.name] || Mail;
            const isExternal = social.href.startsWith('http');
            return (
              <motion.a
                key={social.name}
                href={social.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={social.name}
                title={social.name}
                whileHover={{ y: -3 }}
                className="w-10 h-10 rounded-full border border-white/10 bg-[#121216]/90 backdrop-blur-md flex items-center justify-center text-[#9CA3AF] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-colors duration-200"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            );
          })}
          <span
            aria-hidden="true"
            className="hidden lg:block w-[1px] h-14 bg-gradient-to-b from-[#D4AF37]/60 to-transparent mt-1"
          />
        </motion.div>
      </div>
    </section>
  );
}
