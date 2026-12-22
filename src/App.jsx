import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import SnapControl from './components/SnapControl';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0C] text-[#F5F5F7]">
      <CustomCursor />
      <SnapControl />

      {/* Faint SVG noise/grain overlay for editorial obsidian texture */}
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none fixed inset-0 z-40"
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
      </main>

      <Contact />
    </div>
  );
}
