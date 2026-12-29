import { motion } from 'framer-motion';
import { Project } from '../data/portfolioData';

interface ProjectVisualProps {
  project: Project;
}

// MediaPipe 21-landmark hand skeleton coordinates (normalized 0..240 x 0..170)
const HAND_POINTS: [number, number][] = [
  [120, 150], // wrist
  [92, 134], [74, 114], [62, 92], [54, 72], // thumb
  [100, 96], [96, 68], [94, 46], [92, 28], // index
  [118, 90], [118, 58], [119, 36], [120, 18], // middle
  [136, 94], [140, 65], [144, 44], [146, 28], // ring
  [152, 106], [160, 84], [166, 68], [172, 54], // pinky
];

const HAND_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12],
  [0, 13], [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
];

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} artwork`}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  return (
    <div
      className="relative h-full w-full flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: project.cardBg }}
    >
      {/* Radial ambient glow */}
      <div
        className="absolute -inset-8 opacity-35 blur-3xl transition-opacity duration-500 group-hover:opacity-55"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${project.accent}, transparent 62%)`,
        }}
      />
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {project.id === 'sign-language' && (
        <svg viewBox="0 0 240 170" className="relative w-[78%] h-[82%] drop-shadow-[0_0_20px_rgba(99,102,241,0.45)]">
          {/* Scanning frame */}
          <rect x="34" y="10" width="172" height="150" rx="16" fill="none" stroke="#6366F1" strokeOpacity="0.28" strokeDasharray="6 6" />
          {HAND_EDGES.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={HAND_POINTS[a][0]}
              y1={HAND_POINTS[a][1]}
              x2={HAND_POINTS[b][0]}
              y2={HAND_POINTS[b][1]}
              stroke="#818CF8"
              strokeWidth="2"
              strokeOpacity="0.75"
              initial={{ pathLength: 0.4, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.6, repeat: Infinity, repeatType: 'reverse', delay: i * 0.03 }}
            />
          ))}
          {HAND_POINTS.map(([x, y], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={i === 0 ? 5 : i % 4 === 0 ? 4 : 3}
              fill={i % 4 === 0 ? '#38BDF8' : '#C7D2FE'}
              animate={{ scale: [1, 1.35, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.08 }}
            />
          ))}
          <text x="120" y="164" textAnchor="middle" fill="#A5B4FC" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
            21 LANDMARKS · 99.43% ACC
          </text>
        </svg>
      )}

      {project.id === 'whereismybus' && (
        <svg viewBox="0 0 280 170" className="relative w-[84%] h-[82%]">
          {/* Map grid & route curve */}
          <motion.path
            d="M 28 130 C 75 130, 80 55, 140 62 C 200 69, 200 120, 250 40"
            fill="none"
            stroke="#FFB800"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="8 6"
            initial={{ pathOffset: 0 }}
            animate={{ pathOffset: -1 }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          />
          <circle cx="28" cy="130" r="7" fill="#1A1508" stroke="#FFB800" strokeWidth="3" />
          <circle cx="250" cy="40" r="7" fill="#FFB800" />
          {/* Moving GPS beacon */}
          <motion.g
            animate={{ x: [0, 32, 0], y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="138" cy="62" r="20" fill="#FFB800" opacity="0.2" />
            <circle cx="138" cy="62" r="10" fill="#FFB800" />
            <circle cx="138" cy="62" r="4" fill="#0D0D12" />
          </motion.g>
          <text x="140" y="154" textAnchor="middle" fill="#FCD34D" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
            LIVE GPS TELEMETRY · 4 ROLES
          </text>
        </svg>
      )}

      {project.id === 'clipmesh' && (
        <div className="relative flex flex-col items-center gap-3 sm:gap-4 px-4 sm:px-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            {['Device A', 'E2EE Relay', 'Device B'].map((label, i) => (
              <div key={label} className="flex items-center gap-2 sm:gap-4">
                <motion.div
                  animate={{ y: i === 1 ? [0, -6, 0] : [0, 4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.35 }}
                  className={`rounded-2xl border px-3 sm:px-4 py-2 sm:py-3 font-mono text-[10px] sm:text-xs font-semibold shadow-lg whitespace-nowrap ${
                    i === 1
                      ? 'bg-[#A78BFA] text-[#0D0D12] border-[#A78BFA]'
                      : 'bg-white/8 text-white border-white/15'
                  }`}
                >
                  {label}
                </motion.div>
                {i < 2 && <span className="text-[#A78BFA] font-mono text-xs hidden sm:inline">⇄</span>}
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-black/40 border border-[#A78BFA]/30 px-3 sm:px-4 py-2 font-mono text-[9px] sm:text-[10px] text-[#DDD6FE] tracking-wider">
            ChaCha20-Poly1305 · Ed25519 · X25519
          </div>
        </div>
      )}

      {project.id === 'aurum-intelligence' && (
        <svg viewBox="0 0 280 170" className="relative w-[86%] h-[82%]">
          <defs>
            <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 18 128 L 52 114 L 86 122 L 120 92 L 154 98 L 190 64 L 224 72 L 260 36 L 260 144 L 18 144 Z"
            fill="url(#goldFill)"
          />
          <motion.path
            d="M 18 128 L 52 114 L 86 122 L 120 92 L 154 98 L 190 64 L 224 72 L 260 36"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
          <motion.circle
            cx="260"
            cy="36"
            r="6"
            fill="#FBBF24"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <text x="140" y="159" textAnchor="middle" fill="#FCD34D" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
            XAU/XAG · MCX · FINBERT + XGBOOST
          </text>
        </svg>
      )}

      {project.id === 'self-portrait' && (
        <div className="relative flex flex-col items-center justify-center p-6 text-center">
          <div className="grid grid-cols-7 gap-2.5 opacity-85">
            {Array.from({ length: 28 }).map((_, i) => (
              <motion.span
                key={i}
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor:
                    i % 3 === 0 ? '#F472B6' : i % 3 === 1 ? '#FB7185' : '#FDF2F8',
                }}
                animate={{
                  scale: [0.85, 1.35, 0.85],
                  opacity: [0.45, 1, 0.45],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: (i % 7) * 0.14 + Math.floor(i / 7) * 0.1,
                }}
              />
            ))}
          </div>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FBCFE8]">
            182 Names · HTML5 Canvas 2D Engine
          </p>
        </div>
      )}
    </div>
  );
}
