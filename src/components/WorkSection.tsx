import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { PROJECTS, Project, ProjectCategory } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

const FILTERS: ProjectCategory[] = ['All', 'Live Demos', 'Full-Stack', 'AI / ML', 'Systems'];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [hovered, setHovered] = useState<Project | null>(PROJECTS[0]);

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    if (activeFilter === 'Live Demos') return PROJECTS.filter((p) => Boolean(p.liveUrl));
    return PROJECTS.filter((p) => p.category.includes(activeFilter));
  }, [activeFilter]);

  const activePreview =
    hovered && filtered.some((p) => p.id === hovered.id) ? hovered : filtered[0] ?? null;

  return (
    <section
      id="work"
      className="relative bg-[#5214FF] text-white pt-10 pb-24 sm:pb-32 overflow-x-clip"
    >

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* === GIANT "WORK" TITLE (Exact Likely Story .work-svg pattern) === */}
        <div className="mb-10 sm:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display uppercase leading-[0.82] tracking-[-0.02em] text-[clamp(5.2rem,19vw,15rem)] select-none"
          >
            <span className="text-black">W</span>
            <span className="text-white">O</span>
            <span className="text-[#FFCE00]">R</span>
            <span className="text-white">K</span>
          </motion.h2>

          {/* Minimal filter strip */}
          <div className="flex flex-wrap gap-2 pb-2">
            {FILTERS.map((cat) => {
              const selected = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`relative px-4 py-2 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#FFCE00] text-black'
                      : 'bg-black/25 text-white/90 hover:bg-black/50 border border-white/15'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* === SPLIT HOVER-REVEAL SHOWCASE (Exact Likely Story .feature-list Pattern) === */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Floating Preview Card (desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              {activePreview && (
                <motion.div
                  key={activePreview.id}
                  initial={{ opacity: 0, scale: 0.92, rotate: -3, y: 20 }}
                  animate={{ opacity: 1, scale: 1, rotate: -1.5, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, rotate: 2, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => onSelectProject(activePreview)}
                  data-cursor="VIEW ↗"
                  className="group relative cursor-pointer overflow-hidden rounded-[2rem] border-2 border-white/25 shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
                  style={{ backgroundColor: activePreview.cardBg }}
                >
                  <div className="aspect-[4/4.3] w-full overflow-hidden">
                    <ProjectVisual project={activePreview} />
                  </div>
                  <div className="p-6 bg-black text-white flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFCE00]">
                        {activePreview.index} · {activePreview.category.join(' / ')}
                      </p>
                      <p className="mt-1 font-sans text-sm text-white/80 leading-snug">
                        {activePreview.tagline}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFCE00] text-black">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Typographic Project List Rows */}
          <div className="lg:col-span-7 border-t border-white/30">
            {filtered.map((project) => {
              const isActive = activePreview?.id === project.id;
              return (
                <motion.button
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  onMouseEnter={() => setHovered(project)}
                  onFocus={() => setHovered(project)}
                  onClick={() => onSelectProject(project)}
                  data-cursor={project.liveUrl ? 'LIVE ↗' : 'VIEW ↗'}
                  className="group w-full text-left py-6 sm:py-8 border-b border-white/30 transition-all duration-300 cursor-pointer flex flex-col gap-3 lg:hover:pl-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                      <span className="font-mono text-xs text-white/60 shrink-0">
                        {project.index}
                      </span>
                      <h3
                        className={`font-display uppercase text-3xl sm:text-5xl xl:text-[3.6rem] leading-[0.95] tracking-[0.01em] transition-colors truncate ${
                          isActive ? 'text-[#FFCE00]' : 'text-white group-hover:text-[#FFCE00]'
                        }`}
                      >
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                      {project.starred && (
                        <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFCE00] fill-[#FFCE00]" />
                      )}
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-black text-[#FFCE00] px-2 sm:px-2.5 py-0.5 sm:py-1 font-mono text-[9px] sm:text-[10px] font-bold">
                          LIVE
                        </span>
                      )}
                      <span className="hidden sm:inline font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white group-hover:text-[#FFCE00] transition-colors">
                        VIEW
                      </span>
                    </div>
                  </div>

                  {/* Mobile inline artwork preview for the active row */}
                  <div className="flex items-center justify-between gap-4 pl-7 sm:pl-9">
                    <p className="text-sm text-white/80 max-w-md">{project.tagline}</p>
                    <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-white/55">
                      {project.stack.slice(0, 2).join(' · ')}
                    </span>
                  </div>
                </motion.button>
              );
            })}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs text-white/75">
                Hover any row to preview · Click to open full case study &amp; live demo
              </p>
              <a
                href="https://github.com/Tharun-Pasumarthi?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN ↗"
                className="inline-flex items-center gap-2 rounded-full bg-black hover:bg-[#FFCE00] text-white hover:text-black px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                All 60+ Repos ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
