import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 520, damping: 36, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 520, damping: 36, mass: 0.35 });
  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 48, mass: 0.15 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 48, mass: 0.15 });

  useEffect(() => {
    // Only enable on desktop devices with a fine pointer (mouse/trackpad)
    const mq = window.matchMedia('(pointer: fine)');
    setEnabled(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mq.addEventListener('change', onMq);
    return () => mq.removeEventListener('change', onMq);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setLabel(null);
        setHoverInteractive(false);
        return;
      }

      const labeledEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (labeledEl) {
        setLabel(labeledEl.dataset.cursor ?? null);
        setHoverInteractive(true);
        return;
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea');
      if (interactive) {
        setLabel(null);
        setHoverInteractive(true);
      } else {
        setLabel(null);
        setHoverInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[130] hidden lg:block">
      {/* Crisp inner center dot (when no pill label) */}
      <motion.div
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible && !label ? 1 : 0,
          scale: pressed ? 0.6 : hoverInteractive ? 1.4 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-[#FFCE00] ring-1 ring-black/60"
      />

      {/* Outer trailing ring / contextual label pill */}
      <motion.div
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : 1,
          width: label ? 82 : hoverInteractive ? 46 : 30,
          height: label ? 82 : hoverInteractive ? 46 : 30,
          backgroundColor: label
            ? '#FFCE00'
            : hoverInteractive
              ? 'rgba(255, 206, 0, 0.18)'
              : 'rgba(255, 255, 255, 0.04)',
          borderColor: label
            ? '#000000'
            : hoverInteractive
              ? '#FFCE00'
              : 'rgba(255, 255, 255, 0.55)',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.35 }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border-2 shadow-lg"
      >
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-black whitespace-nowrap px-1"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
