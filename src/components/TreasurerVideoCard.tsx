import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause, Sparkles } from 'lucide-react';

export function TreasurerVideoCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#08080D] hover:border-[#FFCE00]/60 transition-colors"
    >
      {/* Top floating badge bar */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5214FF]/95 backdrop-blur-md text-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] shadow-lg">
          <Sparkles className="w-3 h-3 text-[#FFCE00]" />
          Treasurer Intro
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-1 font-mono text-[10px] text-white/90">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFCE00] animate-pulse" />
          {playing ? 'LIVE REEL' : 'PAUSED'}
        </span>
      </div>

      {/* Auto-playing muted video stage (fills card height cleanly) */}
      <div
        onClick={toggleMute}
        data-cursor={muted ? 'UNMUTE' : 'MUTE'}
        className="relative flex-1 min-h-[380px] sm:min-h-[440px] lg:min-h-0 bg-black flex items-center justify-center cursor-pointer overflow-hidden"
      >
        <video
          ref={videoRef}
          src="/videos/treasurer-intro.mp4"
          poster="/images/coding-club-family.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="h-full w-full object-contain bg-black"
        />

        {/* Subtle bottom vignette so controls stay crisp */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* Interactive bottom-left play/pause + prominent unmute CTA */}
        <div
          className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause intro video' : 'Play intro video'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/80 hover:bg-white hover:text-black border border-white/25 text-white backdrop-blur-md transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute intro video' : 'Mute intro video'}
            data-cursor={muted ? 'UNMUTE' : 'MUTE'}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-xl transition-all cursor-pointer ${
              muted
                ? 'bg-[#FFCE00] text-black hover:bg-white border border-black'
                : 'bg-black/80 text-white hover:bg-[#FFCE00] hover:text-black border border-white/25'
            }`}
          >
            {muted ? (
              <>
                <VolumeX className="w-4 h-4" />
                Tap for Sound
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                Sound On
              </>
            )}
          </button>
        </div>
      </div>

      {/* Clean caption footer */}
      <div className="p-5 sm:p-6 bg-black/70 border-t border-white/10">
        <h3 className="font-display uppercase text-2xl sm:text-[28px] leading-[0.96] text-white">
          Meet the <span className="text-[#FFCE00]">Treasurer</span>
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
          Quick intro on leading SRKR Coding Club operations, mentoring juniors, and running hackathons.
        </p>
      </div>
    </motion.div>
  );
}
