import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Core dot follows tightly; aura ring trails with soft spring physics
  const dotX = useSpring(mouseX, { stiffness: 700, damping: 40, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 40, mass: 0.25 });

  const ringX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.6 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.6 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      if (target && target.closest) {
        const interactive = target.closest(
          'a, button, [role="button"], [data-cursor="interactive"]'
        );
        setIsHovering(Boolean(interactive));
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="hidden md:block pointer-events-none fixed inset-0 z-[9999]"
    >
      {/* Trailing Champagne Aura Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 1.85 : 1,
          borderColor: isHovering
            ? 'rgba(243, 229, 171, 0.8)'
            : 'rgba(212, 175, 55, 0.45)',
          backgroundColor: isHovering
            ? 'rgba(212, 175, 55, 0.12)'
            : 'rgba(212, 175, 55, 0.03)',
          boxShadow: isHovering
            ? '0 0 28px rgba(212, 175, 55, 0.35)'
            : '0 0 12px rgba(212, 175, 55, 0.12)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border backdrop-blur-[1px]"
      />

      {/* Core Champagne Gold Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 0.65 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_rgba(243,229,171,0.85)]"
      />
    </div>
  );
}
