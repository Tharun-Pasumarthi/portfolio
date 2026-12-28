import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Copy, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ResumeButton } from './ResumeButton';

interface FooterProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function Footer({ onCopyEmail, copied }: FooterProps) {
  return (
    <div id="contact" className="relative bg-[#5214FF] text-white overflow-x-clip">
      {/* === "WORK WITH ME" SPLIT CTA (Exact Likely Story .cta Pattern) === */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left bespoke 3D playful sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="md:col-span-5"
          >
            <img
              src="/images/ls-contact.jpg"
              alt="Playful 3D megaphone sculpture"
              className="w-full max-w-[420px] mx-auto h-auto rounded-[2rem] animate-float-gentle"
              style={{
                maskImage: 'radial-gradient(ellipse 88% 92% at 50% 50%, black 68%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 88% 92% at 50% 50%, black 68%, transparent 100%)',
              }}
            />
          </motion.div>

          {/* Right giant Work / With Me headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7"
          >
            <h2 className="font-display uppercase leading-[0.88] tracking-[-0.015em] text-[clamp(3.8rem,10vw,8.5rem)]">
              <span className="block text-black">Work</span>
              <span className="block text-white">With Me</span>
            </h2>
            <p className="mt-6 text-xl sm:text-2xl text-white/95 leading-snug">
              Want to build something together?
              <br />
              Email me&hellip;{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-bold text-[#FFCE00] underline decoration-2 underline-offset-4 hover:text-white transition-colors break-all"
              >
                {PROFILE.email}
              </a>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={onCopyEmail}
                data-cursor="COPY"
                className="inline-flex items-center gap-2 rounded-full bg-black hover:bg-[#FFCE00] text-white hover:text-black px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Email Copied!' : 'Copy Email'}
              </button>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 hover:border-[#FFCE00] hover:text-[#FFCE00] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
            <div className="mt-6">
              <ResumeButton variant="footer" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* === CLEAN MINIMAL FOOTER (Exact Likely Story .footer Pattern) === */}
      <footer className="border-t border-white/25 bg-[#5214FF] py-10 px-5 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <a href="#top" className="inline-flex flex-col leading-[0.82] -rotate-[3deg]">
              <span className="font-display text-3xl text-white">THARUN</span>
              <span className="font-display text-3xl text-white pl-1">
                DEV<span className="text-[#FFCE00]">.</span>
              </span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black/40 hover:bg-[#FFCE00] hover:text-black transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black/40 hover:bg-[#FFCE00] hover:text-black transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black/40 hover:bg-[#FFCE00] hover:text-black transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs text-white/75">
            <span>{PROFILE.location}</span>
            <span>© {new Date().getFullYear()} {PROFILE.name}. All Rights Reserved.</span>
          </div>
        </div>
      </footer>

      {/* === FLOATING CORNER STAMP CTA (Exact Likely Story .click-me Pattern) === */}
      <a
        href="#contact"
        aria-label="Jump to contact"
        data-cursor="HI! ✦"
        className="hidden sm:flex fixed bottom-6 right-6 z-40 h-24 w-24 items-center justify-center group"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full animate-slow-spin drop-shadow-xl">
          <defs>
            <path
              id="cornerStamp"
              d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
            />
          </defs>
          <circle cx="60" cy="60" r="56" fill="#FFCE00" stroke="#000" strokeWidth="3" />
          <text
            fill="#000"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="2.4"
            fontFamily="JetBrains Mono, monospace"
          >
            <textPath href="#cornerStamp">
              SAY HI • WORK WITH ME •
            </textPath>
          </text>
        </svg>
        <span className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-black text-[#FFCE00] font-display text-lg transition-transform duration-300 group-hover:scale-115 group-hover:rotate-12">
          ✦
        </span>
      </a>
    </div>
  );
}
