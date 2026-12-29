import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Flame,
  Award,
  ShieldCheck,
  Copy,
  Check,
  Camera,
} from 'lucide-react';
import {
  EXPERIENCE,
  SKILL_GROUPS,
  RECOGNITION,
  CERTIFICATIONS,
  LINKEDIN_CERTS_URL,
  CREDLY_URL,
  CONSISTENCY,
  getLiveStreak,
  MOMENTS,
} from '../data/portfolioData';
import { GitHubStats } from './GitHubStats';
import { TreasurerVideoCard } from './TreasurerVideoCard';

export function AboutSection() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section
      id="about"
      className="relative bg-black text-white py-20 sm:py-28 px-5 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px] space-y-20">
        {/* === 1. ABOUT & EXPERIENCE === */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFCE00] mb-3">
              About &amp; Journey
            </p>
            <h2 className="font-display uppercase text-5xl sm:text-6xl xl:text-7xl leading-[0.88] tracking-tight">
              No fluff.<br />
              <span className="text-[#5214FF]">Just</span> shipping<br />
              <span className="text-[#FFCE00]">real</span> stuff.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75 max-w-md">
              I&rsquo;m a B.Tech IT + IT Honors student at Sagi Rama Krishnam Raju Engineering College (8.51 GPA) and active <span className="text-white font-semibold">Treasurer of SRKR Coding Club</span> — turning tricky ideas into fast full-stack apps, AI pipelines, and security-first tools with a strong focus on{' '}
              <span className="text-[#FFCE00] font-semibold">cybersecurity</span>.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FFCE00]/40 bg-[#FFCE00]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#FFCE00]">
              <ShieldCheck className="w-4 h-4" />
              Full-Stack · AI/ML · Cybersecurity
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="py-6 sm:py-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display uppercase text-2xl sm:text-3xl tracking-tight text-white">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#FFCE00]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 font-sans text-sm sm:text-base font-medium text-white/65">
                  {exp.role} · {exp.location}
                </p>
                <ul className="mt-3.5 space-y-2">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FFCE00] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* === 2. HIGHLIGHTS & RECOGNITION === */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFCE00] mb-5">
            Highlights &amp; Recognition
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RECOGNITION.map((item, idx) => {
              const styles = [
                'bg-[#FFCE00] text-black',
                'bg-[#5214FF] text-white',
                'bg-[#FF001F] text-white',
                'bg-white text-black',
              ];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`rounded-3xl p-6 flex flex-col justify-between min-h-[190px] hover:-translate-y-1 transition-transform duration-300 ${styles[idx % styles.length]}`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold opacity-75">
                    {item.tag}
                  </span>
                  <div className="mt-6">
                    <h3 className="font-display uppercase text-2xl leading-[0.98]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed opacity-85">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* === 3. LIVE GITHUB ACTIVITY & HEATMAP === */}
        <GitHubStats />

        {/* === 4. TECH TOOLKIT (3 Top + 2 Centered Bottom) === */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFCE00] mb-5">
            Tech Toolkit
          </p>
          <div className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 sm:p-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {SKILL_GROUPS.slice(0, 3).map((group) => (
                <div key={group.title} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-white/15 pb-2">
                    <h3 className="font-display uppercase text-xl text-white">
                      {group.title}
                    </h3>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/20 hover:border-[#FFCE00] hover:bg-[#FFCE00] hover:text-black px-3 py-1 font-mono text-xs text-white/90 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 lg:max-w-[66.666%] lg:mx-auto">
              {SKILL_GROUPS.slice(3).map((group) => (
                <div key={group.title} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-white/15 pb-2">
                    <h3 className="font-display uppercase text-xl text-white">
                      {group.title}
                    </h3>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/20 hover:border-[#FFCE00] hover:bg-[#FFCE00] hover:text-black px-3 py-1 font-mono text-xs text-white/90 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* === 5. CERTIFICATIONS & DAILY CONSISTENCY === */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Certifications */}
          <div className="lg:col-span-7 rounded-3xl border border-white/15 bg-white/[0.03] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFCE00] flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Certifications &amp; Badges
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={CREDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFCE00] hover:bg-white text-black px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                  >
                    Credly Badges
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={LINKEDIN_CERTS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#5214FF] hover:bg-[#FFCE00] hover:text-black px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white transition-colors"
                  >
                    All on LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <h3 className="font-display uppercase text-lg sm:text-xl text-white">
                        {cert.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-white/65">{cert.issuer}</p>
                    </div>
                    <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FFCE00]">
                      {cert.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="font-mono text-xs text-white/60">
              Full verified credential list is maintained on{' '}
              <a
                href={LINKEDIN_CERTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline decoration-[#FFCE00] underline-offset-4 hover:text-[#FFCE00]"
              >
                LinkedIn ↗
              </a>{' '}
              and{' '}
              <a
                href={CREDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline decoration-[#FFCE00] underline-offset-4 hover:text-[#FFCE00]"
              >
                Credly ↗
              </a>
              .
            </p>
          </div>

          {/* Beyond Code — Duolingo & Airlearn Consistency */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFCE00] flex items-center gap-2">
              <Flame className="w-4 h-4" />
              Beyond Code · Consistency
            </p>
            {CONSISTENCY.map((habit) => (
              <motion.div
                key={habit.platform}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden flex-1 rounded-3xl p-6 text-black flex flex-col justify-between min-h-[215px] transition-transform duration-300 hover:-translate-y-1"
                style={{ backgroundColor: habit.accent }}
              >
                <img
                  src={habit.logo}
                  alt=""
                  aria-hidden="true"
                  className={
                    habit.logoType === 'svg'
                      ? 'pointer-events-none select-none absolute -right-4 top-1/2 -translate-y-1/2 w-44 h-44 sm:w-48 sm:h-48 opacity-[0.14] -rotate-12 transition-all duration-500 group-hover:opacity-[0.22] group-hover:scale-105 group-hover:-rotate-6'
                      : 'pointer-events-none select-none absolute -right-3 top-1/2 -translate-y-1/2 w-40 h-40 sm:w-44 sm:h-44 rounded-[2.2rem] object-cover grayscale contrast-125 mix-blend-multiply opacity-[0.22] rotate-6 transition-all duration-500 group-hover:opacity-[0.32] group-hover:scale-105 group-hover:rotate-2'
                  }
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold opacity-75">
                    {habit.label}
                  </span>
                  <span className="rounded-full bg-black text-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase">
                    {habit.badge}
                  </span>
                </div>

                <div className="relative z-10 mt-5 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display uppercase text-3xl leading-none">
                      {habit.platform}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed opacity-85 max-w-[260px]">
                      {habit.detail}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display text-4xl sm:text-6xl leading-[0.88] text-black">
                      {getLiveStreak(habit.baseStreak, habit.anchorDate)}
                    </p>
                    <p className="font-mono text-[9px] font-bold tracking-[0.18em] opacity-80 mt-1">
                      {habit.unit}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-5 pt-4 border-t border-black/15 flex flex-wrap items-center gap-2">
                  <a
                    href={habit.inviteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    className="inline-flex items-center gap-1.5 rounded-full bg-black text-white hover:bg-white hover:text-black px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors"
                  >
                    {habit.inviteLabel}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>

                  {habit.buddyCode && (
                    <button
                      type="button"
                      onClick={() => handleCopyCode(habit.buddyCode!)}
                      data-cursor="COPY"
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/25 bg-black/10 hover:bg-black hover:text-white px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider transition-colors cursor-pointer"
                    >
                      {copiedCode === habit.buddyCode ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      {copiedCode === habit.buddyCode
                        ? 'Copied!'
                        : `Code: ${habit.buddyCode}`}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* === 6. MOMENTS & COMMUNITY EDITORIAL GALLERY === */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFCE00] mb-2 flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Moments &amp; Community
              </p>
              <h2 className="font-display uppercase text-3xl sm:text-5xl leading-[0.94] text-white">
                Hackathons, workshops &amp; <span className="text-[#FFCE00]">the crew</span>.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wider">
              <span className="rounded-full bg-[#FFCE00] text-black font-bold px-3 py-1">
                3rd Prize Udbhav2K26
              </span>
              <span className="rounded-full bg-[#5214FF] text-white font-bold px-3 py-1">
                7+ Workshops
              </span>
              <span className="rounded-full border border-white/20 text-white/85 px-3 py-1">
                HackOverflow-2K25 &amp; 2K26
              </span>
            </div>
          </div>

          {/* Asymmetric Magazine Bento: Autoplay Video Left + Stacked Wide Photos Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5">
              <TreasurerVideoCard />
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              {MOMENTS.map((moment, idx) => (
                <motion.div
                  key={moment.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group flex flex-1 flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A10] hover:border-[#FFCE00]/60 transition-colors"
                >
                  {/* Clean unobstructed photo frame (no text covering any faces) */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                    <img
                      src={moment.image}
                      alt={moment.title}
                      className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                        moment.id === 'coding-club-family'
                          ? 'object-[50%_68%]'
                          : 'object-[50%_35%]'
                      }`}
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FFCE00] text-black px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider shadow-lg">
                      {moment.tag}
                    </span>
                  </div>

                  {/* Crisp caption bar cleanly beneath the photo */}
                  <div className="p-4 sm:p-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display uppercase text-xl sm:text-2xl text-white leading-tight">
                        {moment.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-white/70 max-w-lg">
                        {moment.caption}
                      </p>
                    </div>
                    <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 font-mono text-[11px] text-[#FFCE00] shrink-0">
                      {moment.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
