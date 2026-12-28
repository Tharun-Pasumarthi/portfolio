import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X } from 'lucide-react';
import { ResumeButton } from './ResumeButton';

interface NavbarProps {
  onOpenCommand: () => void;
}

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-50 px-5 sm:px-10 lg:px-14 pt-6 sm:pt-8">
        <div className="mx-auto max-w-[1440px] flex items-start justify-between">
          {/* Exact Likely Story stacked bold tilted wordmark */}
          <a
            href="#top"
            className="group inline-flex flex-col leading-[0.82] -rotate-[4deg] select-none transition-transform duration-300 hover:rotate-0 hover:scale-105"
          >
            <span className="font-display text-2xl sm:text-[30px] tracking-[0.01em] text-white">
              THARUN
            </span>
            <span className="font-display text-2xl sm:text-[30px] tracking-[0.01em] text-white pl-1">
              DEV<span className="text-[#FFCE00]">.</span>
            </span>
          </a>

          {/* Exact minimal right-side links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10 pt-2">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-sans text-[15px] font-medium text-white hover:text-[#FFCE00] transition-colors group"
              >
                {link.label}
                <span className="block h-[2px] w-0 bg-[#FFCE00] transition-all duration-300 group-hover:w-full mt-0.5" />
              </a>
            ))}
            <ResumeButton variant="nav" />
            <button
              onClick={onOpenCommand}
              aria-label="Open quick jump menu"
              title="Quick jump (⌘K)"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-white/80 hover:text-[#FFCE00] border border-white/25 hover:border-[#FFCE00] rounded-full px-3 py-1.5 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>⌘K</span>
            </button>
          </nav>

          {/* Mobile trigger */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-4 top-24 z-[80] rounded-3xl bg-black text-white p-6 shadow-2xl md:hidden border border-white/15"
          >
            <div className="flex flex-col gap-3">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-4xl tracking-wide hover:text-[#FFCE00] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <ResumeButton
                variant="footer"
                className="mt-2 w-full"
                onAfterClick={() => window.setTimeout(() => setOpen(false), 1200)}
              />
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenCommand();
                }}
                className="mt-3 rounded-full bg-[#FFCE00] text-black font-mono text-xs font-semibold py-3 cursor-pointer"
              >
                Open Quick Jump (⌘K)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
