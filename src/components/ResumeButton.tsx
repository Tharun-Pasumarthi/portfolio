import { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { Check, Download, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type ButtonVariant = 'nav' | 'hero' | 'footer';
type LampState = 'off' | 'pulling' | 'on';

interface ResumeButtonProps {
  variant?: ButtonVariant;
  className?: string;
  onAfterClick?: () => void;
}

const SPARKS = [
  { x: -26, y: -10, color: '#FFCE00' },
  { x: 26, y: -10, color: '#FFFFFF' },
  { x: -18, y: 14, color: '#FFCE00' },
  { x: 18, y: 14, color: '#58CC02' },
  { x: 0, y: 20, color: '#FFFFFF' },
];

function triggerPdfDownload() {
  const link = document.createElement('a');
  link.href = PROFILE.resumeUrl;
  link.download = 'Tharun_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Compact tactile nav/inline pill with elastic tug feedback.
 */
function NavResumePill({
  className = '',
  onAfterClick,
}: {
  className?: string;
  onAfterClick?: () => void;
}) {
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const timerRef = useRef<number[]>([]);

  const handleClick = () => {
    if (state !== 'idle') return;
    setState('saving');
    timerRef.current.forEach((id) => window.clearTimeout(id));

    const t1 = window.setTimeout(() => {
      triggerPdfDownload();
      setState('saved');
      onAfterClick?.();
      const t2 = window.setTimeout(() => setState('idle'), 2000);
      timerRef.current.push(t2);
    }, 420);

    timerRef.current.push(t1);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ y: 2 }}
      whileTap={{ y: 5 }}
      data-cursor={state === 'saved' ? 'SAVED!' : 'TUG ↓'}
      className={`relative inline-flex items-center gap-1.5 rounded-full border-2 border-black px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors shadow-[0_3px_0_#000] active:shadow-none ${
        state === 'saved'
          ? 'bg-[#58CC02] text-black'
          : 'bg-[#FFCE00] text-black hover:bg-white'
      } ${className}`}
    >
      {state === 'saved' ? (
        <Check className="w-3.5 h-3.5 stroke-[3]" />
      ) : state === 'saving' ? (
        <motion.span animate={{ y: [0, 2, 0] }} transition={{ repeat: Infinity, duration: 0.35 }}>
          <Download className="w-3.5 h-3.5 stroke-[2.5]" />
        </motion.span>
      ) : (
        <FileText className="w-3.5 h-3.5" />
      )}
      <span>{state === 'saved' ? 'Saved!' : state === 'saving' ? 'Pulling…' : 'Resume'}</span>
    </motion.button>
  );
}

/**
 * Playful interactive Pull-Cord Lamp widget!
 * Users can either DRAG the yellow tassel down OR simply CLICK the lamp/cord
 * to switch it ON, light up the warm cone, pop sparkles, and download the PDF.
 */
function PullCordResumeWidget({
  variant,
  className = '',
  onAfterClick,
}: {
  variant: 'hero' | 'footer';
  className?: string;
  onAfterClick?: () => void;
}) {
  const [lampState, setLampState] = useState<LampState>('off');
  const pullY = useMotionValue(0);
  const cordHeight = useTransform(pullY, (y) => 20 + Math.max(0, y));
  const timers = useRef<number[]>([]);
  const draggingRef = useRef(false);
  const maxPullRef = useRef(0);

  const isOn = lampState === 'on';

  const fireSwitch = () => {
    if (lampState !== 'off') return;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];

    setLampState('pulling');

    // Elastic pull-down animation if triggered by click
    animate(pullY, 26, {
      duration: 0.22,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        setLampState('on');
        triggerPdfDownload();
        onAfterClick?.();

        // Elastic snap-back spring on the cord
        animate(pullY, 0, {
          type: 'spring',
          stiffness: 480,
          damping: 12,
        });

        const tReset = window.setTimeout(() => setLampState('off'), 2800);
        timers.current.push(tReset);
      },
    });
  };

  const handleDrag = (_: unknown, info: { offset: { y: number } }) => {
    const dist = Math.max(0, pullY.get(), info.offset.y);
    if (dist > maxPullRef.current) maxPullRef.current = dist;
  };

  const handleDragEnd = (_: unknown, info: { offset: { y: number } }) => {
    const current = Math.max(pullY.get(), info.offset.y, maxPullRef.current);
    maxPullRef.current = 0;

    window.setTimeout(() => {
      draggingRef.current = false;
    }, 100);

    if (current >= 14 && lampState === 'off') {
      setLampState('on');
      triggerPdfDownload();
      onAfterClick?.();

      animate(pullY, 0, {
        type: 'spring',
        stiffness: 460,
        damping: 12,
      });

      const tReset = window.setTimeout(() => setLampState('off'), 2800);
      timers.current.push(tReset);
    } else {
      animate(pullY, 0, {
        type: 'spring',
        stiffness: 420,
        damping: 15,
      });
    }
  };

  const containerBg =
    variant === 'hero'
      ? isOn
        ? 'bg-[#141022] border-[#FFCE00]'
        : 'bg-black border-white/25 hover:border-[#FFCE00]'
      : isOn
        ? 'bg-[#141022] border-[#FFCE00]'
        : 'bg-black border-black hover:border-white/60';

  return (
    <div
      data-cursor={isOn ? 'ON! ✦' : 'PULL ↓'}
      className={`relative inline-flex items-center gap-4 rounded-2xl border-2 px-4 py-2.5 select-none transition-colors duration-300 shadow-[4px_4px_0_rgba(0,0,0,0.45)] ${containerBg} ${className}`}
    >
      {/* Left: Warm glowing Lamp + Status copy */}
      <button
        type="button"
        onClick={() => {
          if (!draggingRef.current) fireSwitch();
        }}
        className="relative flex items-center gap-3 text-left cursor-pointer focus:outline-none"
        aria-label="Pull or click to turn on the lamp and download Tharun's resume PDF"
      >
        {/* Lamp dome + light cone */}
        <div className="relative flex flex-col items-center justify-start w-11 h-11 shrink-0">
          {/* Warm cone beam when ON */}
          <AnimatePresence>
            {isOn && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0.2 }}
                animate={{ opacity: 1, scaleY: 1 }}
                exit={{ opacity: 0, scaleY: 0.3 }}
                transition={{ duration: 0.28 }}
                style={{ originY: 0 }}
                className="pointer-events-none absolute top-5 -inset-x-3 h-10 bg-gradient-to-b from-[#FFCE00]/55 via-[#FFCE00]/15 to-transparent blur-[2px] [clip-path:polygon(25%_0%,75%_0%,100%_100%,0%_100%)]"
              />
            )}
          </AnimatePresence>

          {/* Celebratory sparks when switched ON */}
          <AnimatePresence>
            {isOn &&
              SPARKS.map((sp, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 1, x: 0, y: 12, scale: 1 }}
                  animate={{ opacity: 0, x: sp.x, y: sp.y + 12, scale: 0.2 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="pointer-events-none absolute top-2 h-2 w-2 rounded-full"
                  style={{ backgroundColor: sp.color }}
                />
              ))}
          </AnimatePresence>

          {/* Lamp shade SVG */}
          <svg viewBox="0 0 44 36" className="relative z-10 w-10 h-9 overflow-visible">
            {/* Wire top */}
            <line x1="22" y1="0" x2="22" y2="6" stroke="#9CA3AF" strokeWidth="2" />
            {/* Cap */}
            <rect x="17" y="5" width="10" height="4" rx="2" fill="#374151" />
            {/* Shade dome */}
            <path
              d="M 8 24 C 8 12, 14 8, 22 8 C 30 8, 36 12, 36 24 Z"
              fill={isOn ? '#FFCE00' : '#262632'}
              stroke={isOn ? '#FFF3B0' : '#6B7280'}
              strokeWidth="2"
              className="transition-colors duration-200"
            />
            {/* Glowing bulb peeking under shade */}
            <motion.circle
              cx="22"
              cy="25"
              r="5"
              animate={{
                fill: isOn ? '#FFF8D1' : '#3F3F46',
                scale: isOn ? [1, 1.18, 1] : 1,
              }}
              transition={{ duration: 0.35 }}
            />
          </svg>
        </div>

        {/* Text status */}
        <div className="pr-1">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] transition-colors ${
                isOn ? 'text-[#58CC02]' : 'text-[#FFCE00]'
              }`}
            >
              {isOn ? 'Resume Saved!' : lampState === 'pulling' ? 'Click…!' : 'Pull For Resume'}
            </span>
          </div>
          <p className="font-sans text-xs text-white/75 leading-tight mt-0.5 flex items-center gap-1">
            {isOn ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#58CC02] stroke-[3]" />
                <span>Tharun_Resume.pdf</span>
              </>
            ) : (
              <span>Drag cord or tap lamp · PDF</span>
            )}
          </p>
        </div>
      </button>

      {/* Right: Real Draggable Elastic Pull-Cord & Yellow Bead Tassel */}
      <div className="relative flex flex-col items-center w-9 h-12 shrink-0 border-l border-white/15 pl-3">
        {/* Top eyelet */}
        <span className="h-1.5 w-1.5 rounded-full bg-white/60 shrink-0" />

        {/* Dynamic cord line stretching directly with pullY */}
        <motion.div
          style={{ height: cordHeight }}
          className="w-[2.5px] bg-[#FFCE00] rounded-full shrink-0"
        />

        {/* Draggable beaded handle bound directly to pullY */}
        <motion.button
          type="button"
          drag="y"
          dragConstraints={{ top: 0, bottom: 38 }}
          dragElastic={0.25}
          dragMomentum={false}
          onDragStart={() => {
            draggingRef.current = true;
            maxPullRef.current = 0;
          }}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => {
            if (!draggingRef.current) fireSwitch();
          }}
          style={{ y: pullY }}
          whileHover={{ scale: 1.16 }}
          aria-label="Drag down to pull lamp cord and download resume"
          className="absolute top-[20px] touch-none flex h-6 w-6 items-center justify-center rounded-full bg-[#FFCE00] border-2 border-black shadow-lg cursor-grab active:cursor-grabbing focus:outline-none z-20"
        >
          <motion.span
            animate={lampState === 'off' ? { y: [0, 1.5, 0] } : { y: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-black pointer-events-none"
          />
        </motion.button>
      </div>
    </div>
  );
}

export function ResumeButton({
  variant = 'hero',
  className = '',
  onAfterClick,
}: ResumeButtonProps) {
  if (variant === 'nav') {
    return <NavResumePill className={className} onAfterClick={onAfterClick} />;
  }
  return (
    <PullCordResumeWidget
      variant={variant}
      className={className}
      onAfterClick={onAfterClick}
    />
  );
}
