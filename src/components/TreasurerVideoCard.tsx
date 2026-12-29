import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Sparkles } from 'lucide-react';

export function TreasurerVideoCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (v && v.videoHeight > v.videoWidth) {
      setIsPortrait(true);
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (!started) setStarted(true);
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-6 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] grid grid-cols-1 lg:grid-cols-12 items-stretch"
    >
      {/* Video Stage */}
      <div
        className={`relative bg-[#08080D] flex items-center justify-center overflow-hidden ${
          isPortrait ? 'lg:col-span-5' : 'lg:col-span-7'
        }`}
      >
        <div
          className={`relative w-full flex items-center justify-center ${
            isPortrait ? 'max-h-[460px] aspect-[9/16] mx-auto' : 'aspect-video'
          }`}
        >
          <video
            ref={videoRef}
            src="/videos/treasurer-intro.mp4"
            poster="/images/coding-club-family.jpg"
            playsInline
            preload="metadata"
            controls={started}
            onLoadedMetadata={handleLoadedMetadata}
            onPlay={() => {
              setStarted(true);
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            className="w-full h-full object-contain bg-black"
          />

          {/* Clean custom Play overlay before first playback */}
          {!started && (
            <button
              type="button"
              onClick={togglePlay}
              data-cursor="PLAY ▸"
              aria-label="Play Treasurer introduction video"
              className="group absolute inset-0 flex flex-col items-center justify-center bg-black/40 hover:bg-black/25 transition-colors cursor-pointer"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FFCE00] text-black border-2 border-black shadow-[0_12px_36px_rgba(255,206,0,0.35)] transition-transform duration-300 group-hover:scale-110">
                <Play className="w-8 h-8 fill-black ml-1" />
              </span>
              <span className="mt-4 rounded-full bg-black/80 border border-white/20 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFCE00]">
                Watch Intro
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Editorial Copy Column */}
      <div
        className={`p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-6 ${
          isPortrait ? 'lg:col-span-7' : 'lg:col-span-5'
        }`}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5214FF] text-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
            <Sparkles className="w-3 h-3 text-[#FFCE00]" />
            Treasurer Intro Video
          </span>
          <h3 className="mt-4 font-display uppercase text-3xl sm:text-4xl xl:text-5xl leading-[0.94] text-white">
            Meet the <span className="text-[#FFCE00]">Treasurer</span>
            <br />
            of SRKR Coding Club
          </h3>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75 max-w-md">
            A quick hello introducing myself and my journey leading club operations, mentoring juniors, and building a stronger student tech community.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
            <span className="rounded-full bg-black/50 border border-white/15 px-3 py-1 text-white/90">
              7+ Workshops
            </span>
            <span className="rounded-full bg-black/50 border border-white/15 px-3 py-1 text-white/90">
              HackOverflow-2K25 &amp; 2K26
            </span>
            <span className="rounded-full bg-black/50 border border-white/15 px-3 py-1 text-white/90">
              Student Awareness Events
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={togglePlay}
            data-cursor={playing ? 'PAUSE' : 'PLAY ▸'}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFCE00] hover:bg-white text-black px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            {playing ? (
              <>
                <Pause className="w-4 h-4 fill-black" />
                Pause Video
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-black" />
                {started ? 'Resume Video' : 'Play Intro'}
              </>
            )}
          </button>

          {started && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 hover:border-[#FFCE00] hover:text-[#FFCE00] px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              {muted ? 'Unmute' : 'Sound On'}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
