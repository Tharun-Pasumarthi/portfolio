import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { Check } from 'lucide-react';
import { PROFILE, Project } from './data/portfolioData';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ProjectDrawer } from './components/ProjectDrawer';
import { DemoReelModal } from './components/DemoReelModal';
import { CustomCursor } from './components/CustomCursor';

export function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Butter-smooth inertia scroll matching Likely Story's flowing feel
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis and lock body scroll when any modal/palette/drawer is open
  // so native mouse-wheel scrolling works smoothly inside overlays
  useEffect(() => {
    const overlayOpen = commandOpen || reelOpen || Boolean(selectedProject);
    if (overlayOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    };
  }, [commandOpen, reelOpen, selectedProject]);

  // Global Cmd/Ctrl + K quick jump shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#5214FF] text-white">
        <CustomCursor />
        <Preloader onComplete={() => setHeroReady(true)} />

        {/* Subtle top scroll bar */}
        <motion.div
          style={{ scaleX: progressX, originX: 0 }}
          className="fixed top-0 left-0 right-0 h-1 bg-[#FFCE00] z-[90]"
        />

        <Navbar onOpenCommand={() => setCommandOpen(true)} />

        <main>
          <Hero ready={heroReady} onOpenReel={() => setReelOpen(true)} />
          <WorkSection onSelectProject={setSelectedProject} />
          <AboutSection />
        </main>

        <Footer onCopyEmail={handleCopyEmail} copied={copied} />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={setSelectedProject}
          onCopyEmail={handleCopyEmail}
          copied={copied}
        />

        <DemoReelModal open={reelOpen} onClose={() => setReelOpen(false)} />

        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Copy toast */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-2 rounded-full bg-black text-[#FFCE00] border-2 border-[#FFCE00] px-5 py-2.5 font-mono text-xs font-bold shadow-2xl"
            >
              <Check className="w-3.5 h-3.5" />
              Copied {PROFILE.email}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
