import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ResumeButton } from './ResumeButton';

interface HeroProps {
  onOpenReel: () => void;
  ready: boolean;
}

export function Hero({ onOpenReel, ready }: HeroProps) {
  const animState = ready ? 'visible' : 'hidden';

  const rowVariants = {
    hidden: { y: '105%', opacity: 0 },
    visible: (delay: number) => ({
      y: '0%',
      opacity: 1,
      transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="top"
      className="relative bg-[#5214FF] text-white pt-20 sm:pt-16 pb-20 sm:pb-28 overflow-x-clip"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* === MONUMENTAL DIAGONAL HERO (Exact Likely Story Pattern) === */}
        <div className="relative pt-10 sm:pt-14 pb-8 sm:pb-14">
          {/* Floating abstract 3D totem on the right */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block absolute right-[-1%] lg:right-[2%] top-[16%] w-[190px] lg:w-[250px] xl:w-[285px] z-20 pointer-events-none select-none animate-float-slow"
          >
            <img
              src="/images/ls-totem.jpg"
              alt=""
              aria-hidden="true"
              className="w-full h-auto object-contain rounded-[2rem]"
              style={{
                maskImage: 'radial-gradient(ellipse 84% 90% at 50% 50%, black 66%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 84% 90% at 50% 50%, black 66%, transparent 100%)',
              }}
            />
          </motion.div>

          {/* Giant staggered headline */}
          <h1 className="relative z-10 font-display uppercase leading-[0.86] tracking-[-0.015em] select-none text-[clamp(4.4rem,16.5vw,14.8rem)]">
            <span className="block overflow-hidden">
              <motion.span
                variants={rowVariants}
                initial="hidden"
                animate={animState}
                custom={0.0}
                className="block text-black"
              >
                Full
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                variants={rowVariants}
                initial="hidden"
                animate={animState}
                custom={0.08}
                className="block text-white"
              >
                Stack
              </motion.span>
            </span>

            {/* Right-shifted bottom pair */}
            <div className="mt-1 sm:mt-2 lg:pl-[40%] xl:pl-[43%] md:pl-[34%] pl-[22%]">
              <span className="block overflow-hidden">
                <motion.span
                  variants={rowVariants}
                  initial="hidden"
                  animate={animState}
                  custom={0.16}
                  className="block text-black"
                >
                  Big
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  variants={rowVariants}
                  initial="hidden"
                  animate={animState}
                  custom={0.24}
                  className="block text-white"
                >
                  Ideas
                </motion.span>
              </span>
            </div>
          </h1>

          {/* Signature Black Circle + 3D Builder Mascot pointing right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.78, y: 24 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative sm:absolute sm:left-[1%] lg:left-[2%] sm:bottom-[-6%] lg:bottom-[-4%] mt-[-1.25rem] sm:mt-0 w-[235px] sm:w-[270px] lg:w-[340px] xl:w-[375px] z-20 pointer-events-none select-none"
          >
            {/* Solid pure black circle framing the character */}
            <div className="relative rounded-full p-2.5 bg-black shadow-[0_24px_60px_rgba(0,0,0,0.45)] animate-float-gentle">
              <img
                src="/images/ls-mascot.jpg"
                alt="Playful 3D builder mascot pointing right"
                className="w-full aspect-square object-cover rounded-full"
              />
            </div>
          </motion.div>
        </div>

        {/* === INTRO COPY + DEMO REEL TILE (Exact Likely Story .intro Pattern) === */}
        <div className="relative z-20 mt-14 sm:mt-24 lg:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 lg:col-start-1"
          >
            <p className="font-sans text-xl sm:text-2xl lg:text-[26px] leading-[1.45] text-white/95 max-w-xl">
              I&rsquo;m{' '}
              <strong className="font-bold text-[#FFCE00]">{PROFILE.name}</strong>, an IT
              undergrad &amp; full-stack engineer. I deliver{' '}
              <strong className="font-bold underline decoration-[#FFCE00] decoration-4 underline-offset-4 [text-decoration-skip-ink:none]">
                high-impact
              </strong>{' '}
              web platforms, AI systems &amp; secure tools. Ask me about full-stack engineering,
              AI/ML and Cybersecurity.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-white/80">
              <span className="rounded-full bg-black/35 border border-white/20 px-3.5 py-1.5">
                {PROFILE.location}
              </span>
              <span className="rounded-full bg-black/35 border border-white/20 px-3.5 py-1.5">
                GPA {PROFILE.gpa}
              </span>
              <span className="rounded-full bg-[#FFCE00] text-black font-semibold px-3.5 py-1.5">
                3rd Prize · Udbhav2K26
              </span>
            </div>
            <div className="mt-6">
              <ResumeButton variant="hero" />
            </div>
          </motion.div>

          {/* Right side: exact clickable showreel / live demo reel block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 lg:col-start-8"
          >
            <button
              onClick={onOpenReel}
              data-cursor="PLAY ▸"
              className="group relative block w-full text-left cursor-pointer focus:outline-none"
            >
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-white/20 bg-black aspect-[16/10] shadow-2xl transition-transform duration-500 group-hover:scale-[1.02] group-hover:-rotate-[0.8deg]">
                <img
                  src="/images/project-hyperlocal.jpg"
                  alt="Live Demo Reel preview"
                  className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FFCE00] text-black shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-8 h-8 fill-black ml-1" />
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[11px] text-white/90">
                  <span>4 LIVE VERCEL APPS</span>
                  <span className="text-[#FFCE00]">WATCH / LAUNCH →</span>
                </div>
              </div>
              <span className="mt-3 block text-center font-mono text-xs uppercase tracking-[0.25em] text-white/90">
                Live Project Showreel
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
