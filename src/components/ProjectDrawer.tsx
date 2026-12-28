import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, Star, Sparkles } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex justify-end bg-black/75 backdrop-blur-sm"
        >
          {/* Likely Story bold swipe curtain transition */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative h-full w-full max-w-2xl overflow-y-auto overscroll-contain bg-black text-white border-l-4 border-[#FFCE00] shadow-2xl"
          >
            {/* Top sticky bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-5 bg-black/95 backdrop-blur-md border-b border-white/15">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 items-center rounded-full bg-[#FFCE00] text-black px-3 font-mono text-[11px] font-bold">
                  CASE {project.index}
                </span>
                {project.starred && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] text-[#FFCE00]">
                    <Star className="w-3 h-3 fill-[#FFCE00]" /> Starred Repo
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5214FF] hover:bg-[#FFCE00] hover:text-black text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFCE00] mb-2">
                  {project.year} — {project.category.join(' / ')}
                </p>
                <h2 className="font-display uppercase text-5xl sm:text-6xl leading-[0.9] tracking-tight">
                  {project.title}
                </h2>
                <p className="mt-3 text-lg text-white/75">{project.tagline}</p>
              </div>

              <div className="group relative overflow-hidden rounded-3xl border border-white/15 aspect-[16/10]">
                <ProjectVisual project={project} />
              </div>

              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFCE00] hover:bg-white text-black px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.secondaryLiveUrl && (
                  <a
                    href={project.secondaryLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#5214FF] hover:bg-white hover:text-black text-white px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    {project.secondaryLiveLabel ?? 'Landing Page'}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 hover:border-[#FFCE00] hover:text-[#FFCE00] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repo
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-[#5214FF] p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/75">
                      {m.label}
                    </p>
                    <p className="mt-1 font-display uppercase text-xl text-white">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFCE00] mb-2">
                  The Story
                </h3>
                <p className="text-base leading-relaxed text-white/85">{project.summary}</p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFCE00] mb-3 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Key Highlights
                </h3>
                <ul className="space-y-3">
                  {project.highlights.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex gap-3 rounded-2xl bg-white/[0.05] border border-white/10 p-4 text-sm leading-relaxed text-white/85"
                    >
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-[#FFCE00] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFCE00] mb-3">
                  Stack &amp; Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 font-mono text-xs text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
