import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = personalInfo.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2600);
  };

  const githubLink = socialLinks.find((s) => s.name === 'GitHub');
  const linkedinLink = socialLinks.find((s) => s.name === 'LinkedIn');

  return (
    <footer
      id="contact"
      data-snap-target="Contact"
      className="snap-start relative pt-24 sm:pt-32 pb-12 border-t border-white/10 overflow-hidden"
    >
      {/* Subtle warm radial footer glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(212, 175, 55, 0.1) 0%, rgba(10, 10, 12, 0) 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Centered Headline & Copy Email Action */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto space-y-6 pb-20"
        >
          <span className="inline-block text-xs uppercase tracking-[0.26em] text-[#D4AF37] font-medium">
            Contact
          </span>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F5F5F7] leading-[1.08]">
            Let&apos;s Build Something{' '}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] bg-clip-text text-transparent">
              Together
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            {personalInfo.availability}. Reach out directly for collaborations,
            backend architecture discussions, or engineering roles.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D4AF37] text-[#0A0A0C] text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[#F3E5AB] hover:shadow-[0_0_32px_rgba(212,175,55,0.48)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/10 bg-[#121216]/90 text-[#F5F5F7] text-sm font-medium hover:border-[#D4AF37]/50 hover:text-[#F3E5AB] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>Send Message</span>
            </a>
          </div>
        </motion.div>

        {/* Clean 3-Column Bottom Bar */}
        <div className="pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-sm">
          {/* Column 1: Email */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF]">
              Email
            </span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-[#F5F5F7] hover:text-[#D4AF37] transition-colors font-medium"
            >
              {personalInfo.email}
            </a>
          </div>

          {/* Column 2: Location */}
          <div className="flex flex-col items-center gap-1">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF]">
              Location
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#F5F5F7] font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              {personalInfo.location}
            </span>
          </div>

          {/* Column 3: Direct Social Links */}
          <div className="flex flex-col items-center md:items-end gap-1">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF]">
              Connect
            </span>
            <div className="flex items-center gap-5">
              {linkedinLink && (
                <a
                  href={linkedinLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F5F7] hover:text-[#D4AF37] transition-colors font-medium"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {githubLink && (
                <a
                  href={githubLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F5F7] hover:text-[#D4AF37] transition-colors font-medium"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9CA3AF]/70">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>
          <p className="font-display tracking-wide">
            Obsidian &amp; Champagne Gold Edition
          </p>
        </div>
      </div>

      {/* Smooth Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#121216]/95 backdrop-blur-xl border border-[#D4AF37]/50 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
          >
            <div className="w-7 h-7 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F5F5F7]">
                Copied to Clipboard!
              </p>
              <p className="text-xs text-[#9CA3AF]">{personalInfo.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
