import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowUpRight,
  Copy,
  Check,
  Github,
  Linkedin,
  Globe,
  Hash,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, Project, LINKEDIN_CERTS_URL, CREDLY_URL } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onCopyEmail: () => void;
  copied: boolean;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: 'hash' | 'globe' | 'github' | 'linkedin' | 'copy';
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
  copied,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const sections: CommandItem[] = [
      { id: 'sec-about', group: 'Jump', label: 'About & Journey', hint: '#about', icon: 'hash', action: () => (window.location.hash = '#about') },
      { id: 'sec-work', group: 'Jump', label: 'Work Showcase', hint: '#work', icon: 'hash', action: () => (window.location.hash = '#work') },
      { id: 'sec-contact', group: 'Jump', label: 'Work With Me', hint: '#contact', icon: 'hash', action: () => (window.location.hash = '#contact') },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.liveUrl ? 'Live Demo + Repo' : 'Case Study',
      icon: p.liveUrl ? 'globe' : 'github',
      action: () => onSelectProject(p),
    }));

    const quick: CommandItem[] = [
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: copied ? 'Email copied!' : `Copy ${PROFILE.email}`,
        hint: 'Clipboard',
        icon: 'copy',
        action: onCopyEmail,
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        hint: 'Tharun_Resume.pdf',
        icon: 'copy',
        action: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumeUrl;
          link.download = 'Tharun_Resume.pdf';
          link.click();
        },
      },
      {
        id: 'act-gh',
        group: 'Quick Actions',
        label: 'GitHub Profile',
        hint: '@Tharun-Pasumarthi',
        icon: 'github',
        action: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-li',
        group: 'Quick Actions',
        label: 'LinkedIn Profile',
        hint: '/in/tharun-pasumarthi',
        icon: 'linkedin',
        action: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-certs',
        group: 'Quick Actions',
        label: 'LinkedIn Certifications',
        hint: 'Verified credentials',
        icon: 'linkedin',
        action: () => window.open(LINKEDIN_CERTS_URL, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-credly',
        group: 'Quick Actions',
        label: 'Credly Cisco Badges',
        hint: 'ENSA · SRWE · Cyber Ops',
        icon: 'globe',
        action: () => window.open(CREDLY_URL, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...sections, ...projectItems, ...quick];
  }, [copied, onCopyEmail, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const renderIcon = (icon: CommandItem['icon']) => {
    switch (icon) {
      case 'hash':
        return <Hash className="w-4 h-4 text-[#C8FF3E]" />;
      case 'globe':
        return <Globe className="w-4 h-4 text-[#10B981]" />;
      case 'github':
        return <Github className="w-4 h-4 text-white/80" />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4 text-[#60A5FA]" />;
      case 'copy':
        return copied ? (
          <Check className="w-4 h-4 text-[#C8FF3E]" />
        ) : (
          <Copy className="w-4 h-4 text-[#FF5C38]" />
        );
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/65 backdrop-blur-sm pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="w-full max-w-xl rounded-3xl bg-[#121218] text-[#FAF6EE] border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-white/50 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, live demo, or section..."
                className="w-full bg-transparent text-sm placeholder:text-white/40 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-white/50 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="max-h-[55vh] overflow-y-auto overscroll-contain p-3 space-y-4"
            >
              {grouped.length === 0 ? (
                <p className="py-10 text-center text-sm text-white/50 font-mono">
                  No matches for "{query}"
                </p>
              ) : (
                grouped.map(([group, groupItems]) => (
                  <div key={group}>
                    <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-white/40">
                      {group}
                    </p>
                    <div className="space-y-1">
                      {groupItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            item.action();
                            if (item.id !== 'act-email') onClose();
                          }}
                          className="w-full flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left hover:bg-white/10 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                              {renderIcon(item.icon)}
                            </span>
                            <span className="truncate text-sm font-medium">{item.label}</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono text-[11px] text-white/45 hidden sm:inline">
                              {item.hint}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-[#C8FF3E] transition-colors" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-2.5 font-mono text-[10px] text-white/40">
              <span>ESC to close</span>
              <span>Built for speed ⚡</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
