import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface DemoReelModalProps {
  open: boolean;
  onClose: () => void;
}

const LIVE_PROJECTS = PROJECTS.filter((p) => Boolean(p.liveUrl));

export function DemoReelModal({ open, onClose }: DemoReelModalProps) {
  const [idx, setIdx] = useState(0);
  const current = LIVE_PROJECTS[idx];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % LIVE_PROJECTS.length);
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + LIVE_PROJECTS.length) % LIVE_PROJECTS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] bg-[#121218] border-2 border-[#FFCE00]/40 shadow-2xl text-white"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFCE00]">
                Live Project Reel · {idx + 1} / {LIVE_PROJECTS.length}
              </span>
              <button
                onClick={onClose}
                aria-label="Close reel"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-[#FFCE00] hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.28 }}
                  className="h-full w-full"
                >
                  <ProjectVisual project={current} />
                </motion.div>
              </AnimatePresence>

              <button
                onClick={() => setIdx((i) => (i - 1 + LIVE_PROJECTS.length) % LIVE_PROJECTS.length)}
                aria-label="Previous project"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 hover:bg-[#FFCE00] hover:text-black transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIdx((i) => (i + 1) % LIVE_PROJECTS.length)}
                aria-label="Next project"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 hover:bg-[#FFCE00] hover:text-black transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display uppercase text-3xl text-white">
                  {current.title}
                </h3>
                <p className="text-sm text-white/70 mt-1">{current.tagline}</p>
              </div>
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCE00] hover:bg-white text-black px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
              >
                Launch Live Demo
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
