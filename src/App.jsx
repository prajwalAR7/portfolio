import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import SnapControl from './components/SnapControl';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0A0A0C] text-[#F5F5F7]">
      <CustomCursor />
      <SnapControl onOpenResume={() => setIsResumeOpen(true)} />
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Faint SVG noise/grain overlay for editorial obsidian texture */}
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none fixed inset-0 z-40"
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Projects />
        <Skills />
      </main>

      <Contact />
    </div>
  );
}
