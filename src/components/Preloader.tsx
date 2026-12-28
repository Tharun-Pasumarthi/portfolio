import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const LETTERS = ['C', 'O', 'D', 'E'];

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#000000] text-white"
        >
          <div className="flex items-center gap-2 sm:gap-4 overflow-hidden px-4">
            {LETTERS.map((char, idx) => (
              <motion.span
                key={char + idx}
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-7xl sm:text-9xl leading-none tracking-tight"
                style={{ color: idx === 1 || idx === 3 ? '#FFCE00' : '#FFFFFF' }}
              >
                {char}
              </motion.span>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-5 font-mono text-[11px] uppercase tracking-[0.28em] text-white/60"
          >
            Pasumarthi Rupa Tharun
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
