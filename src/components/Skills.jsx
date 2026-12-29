import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { skillsData } from '../data/portfolioData';

const DOOR_CLOSE_DURATION_MS = 900;

function SkillDoor({ group, isOpen, onToggle }) {
  const prefersReducedMotion = useReducedMotion();
  const [skillsVisible, setSkillsVisible] = useState(isOpen);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (isOpen) {
      setSkillsVisible(true);
    } else if (prefersReducedMotion) {
      setSkillsVisible(false);
    } else {
      closeTimerRef.current = setTimeout(() => {
        setSkillsVisible(false);
      }, DOOR_CLOSE_DURATION_MS);
    }

    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, [isOpen, prefersReducedMotion]);

  return (
    <div className="flex flex-col items-center">
      {/* Doorway with 3D perspective */}
      <div className="door-perspective flex flex-col items-center">
        <div className={`door-frame ${isOpen ? 'is-open' : ''}`}>
          {/* Interior: warm gold radial glow + skill shelves */}
          <div
            className="door-interior"
            aria-hidden={!isOpen}
            style={{ visibility: skillsVisible ? 'visible' : 'hidden' }}
          >
            {group.items.map((skill, idx) => {
              const stateClass = isOpen
                ? 'is-entering'
                : skillsVisible
                ? 'is-closing-hold'
                : '';

              return (
                <div
                  key={skill}
                  className={`door-skill-shelf ${stateClass}`}
                  style={{
                    '--skill-delay': `${0.45 + idx * 0.12}s`,
                  }}
                >
                  {skill}
                </div>
              );
            })}
          </div>

          {/* Interactive 3D Door Leaf */}
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-label={`${isOpen ? 'Close' : 'Open'} ${group.category} skills door`}
            className={`door-leaf focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              isOpen ? 'is-open' : ''
            }`}
          >
            <div className="door-panel-top" aria-hidden="true" />
            <div
              className="door-nameplate"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {group.category}
            </div>
            <div className="door-panel-bottom" aria-hidden="true" />
            <span className="door-knob" aria-hidden="true" />
          </button>
        </div>

        {/* Wooden threshold below frame */}
        <div className="door-threshold" aria-hidden="true" />
      </div>

      {/* Pill toggle under door */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`mt-5 px-5 py-2 rounded-full text-xs font-medium tracking-wide border transition-all duration-300 cursor-pointer ${
          isOpen
            ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F3E5AB] shadow-[0_0_18px_rgba(212,175,55,0.2)]'
            : 'bg-[#121216] border-[#2A2A31] text-[#B9B2A0] hover:border-[#D4AF37]/60 hover:text-[#E8DFC8]'
        }`}
      >
        {isOpen ? `Close ${group.category}` : `Open ${group.category}`}
      </button>
    </div>
  );
}

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [openDoors, setOpenDoors] = useState({});

  const allOpen =
    skillsData.length > 0 &&
    skillsData.every((group) => Boolean(openDoors[group.category]));

  const toggleDoor = (category) => {
    setOpenDoors((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const toggleAllDoors = () => {
    const nextState = !allOpen;
    const updated = {};
    skillsData.forEach((group) => {
      updated[group.category] = nextState;
    });
    setOpenDoors(updated);
  };

  return (
    <section
      id="skills"
      data-snap-target="Skills"
      className="md:snap-start relative py-24 sm:py-32 bg-[#0B0B0E]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-[13px] tracking-[8px] uppercase text-[#D4AF37] font-medium mb-4 pl-[8px]">
            SKILLS
          </p>
          <h2
            className="font-bold tracking-tight text-white leading-[1.08]"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(36px, 6vw, 72px)',
            }}
          >
            Behind Every <span className="text-[#D4AF37]">Door</span>
          </h2>
        </motion.div>

        {/* Open / Close all doors pill button */}
        <div className="flex justify-center mb-14">
          <button
            type="button"
            onClick={toggleAllDoors}
            aria-pressed={allOpen}
            className="px-6 py-2.5 rounded-full bg-[#121216] border border-[#D4AF37]/60 text-sm font-medium text-[#F3E5AB] hover:bg-[#D4AF37]/15 hover:border-[#D4AF37] transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.12)]"
          >
            {allOpen ? 'Close all doors' : 'Open all doors'}
          </button>
        </div>

        {/* Wrapping flex row of 4 doors */}
        <div className="flex flex-wrap justify-center gap-x-[48px] gap-y-[56px]">
          {skillsData.map((group) => (
            <SkillDoor
              key={group.category}
              group={group}
              isOpen={Boolean(openDoors[group.category])}
              onToggle={() => toggleDoor(group.category)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
