import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlusIcon } from 'lucide-react';
import {
  BlueprintCorners,
  GDG_SPECTRUM,
  SpectrumDivider,
} from './DesignPrimitives';

const WAVE_BARS = 24;

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (sessionStorage.getItem('gdg-preloader-shown')) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem('gdg-preloader-shown', 'true');
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (!isVisible) return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 92) return prev;
        const step = prev < 60 ? 9 : 4;
        return Math.min(prev + step, 92);
      });
    }, 100);

    const finish = () => {
      clearInterval(interval);
      setProgress(100);
      timers.push(setTimeout(() => setIsComplete(true), 250));
      timers.push(
        setTimeout(() => {
          setIsVisible(false);
          sessionStorage.setItem('gdg-preloader-shown', 'true');
        }, 780)
      );
    };

    const minDisplay = setTimeout(finish, 1450);
    const safety = setTimeout(finish, 4500);

    return () => {
      clearInterval(interval);
      clearTimeout(minDisplay);
      clearTimeout(safety);
      timers.forEach(clearTimeout);
    };
  }, [isVisible]);

  const activeBars = Math.round((progress / 100) * WAVE_BARS);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-[#080908] flex flex-col items-center justify-center px-6 overflow-hidden"
          aria-live="polite"
          aria-label="Loading"
        >
          {/* Architectural grid */}
          <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

          {/* Subtle Heatwave spectrum aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] rounded-full opacity-[0.14] blur-[110px]"
            style={{
              background:
                'linear-gradient(90deg, #4285f4 0%, #34a853 33%, #f9ab00 66%, #ea4335 100%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[380px] border border-white/[0.08] bg-[#0d0e0d]/85 backdrop-blur-sm p-7 sm:p-9 flex flex-col gap-7"
          >
            <PlusIcon
              className="-left-[9px] -top-[9px] pointer-events-none absolute size-[17px] text-white/35"
              strokeWidth={1}
              aria-hidden="true"
            />
            <PlusIcon
              className="-right-[9px] -bottom-[9px] pointer-events-none absolute size-[17px] text-white/35"
              strokeWidth={1}
              aria-hidden="true"
            />
            <BlueprintCorners active />

            {/* Top telemetry */}
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5" aria-hidden="true">
                {GDG_SPECTRUM.map((color) => (
                  <span
                    key={color}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono tracking-[0.24em] text-white/40 uppercase">
                Boot // VIT Mumbai
              </span>
            </div>

            {/* Brand lockup */}
            <div className="flex items-baseline justify-center gap-2.5">
              <span className="font-space text-4xl sm:text-5xl font-black tracking-tighter text-white">
                GDG
              </span>
              <span className="text-[11px] font-mono font-bold tracking-[0.22em] uppercase px-2 py-0.5 border border-white/15 bg-white/[0.04] text-white/80">
                VITM
              </span>
            </div>

            {/* Spectrum waveform progress equalizer */}
            <div className="flex flex-col gap-3">
              <div
                className="flex items-center justify-between gap-[5px] h-10"
                aria-hidden="true"
              >
                {Array.from({ length: WAVE_BARS }, (_, i) => {
                  const t = i / (WAVE_BARS - 1);
                  const envelope = Math.sin(Math.PI * t);
                  const ripple = 0.55 + 0.45 * Math.sin(t * Math.PI * 5);
                  const heightPct = Math.round((0.25 + 0.75 * envelope * ripple) * 100);
                  const color =
                    GDG_SPECTRUM[
                      Math.min(GDG_SPECTRUM.length - 1, Math.floor(t * GDG_SPECTRUM.length))
                    ];
                  const isFilled = i < activeBars;

                  return (
                    <motion.span
                      key={i}
                      className="w-[2.5px] rounded-full origin-center transition-colors duration-200"
                      style={{
                        height: `${heightPct}%`,
                        backgroundColor: isFilled ? color : 'rgba(255,255,255,0.12)',
                      }}
                      animate={
                        isFilled
                          ? { scaleY: [0.65, 1, 0.65], opacity: [0.75, 1, 0.75] }
                          : { scaleY: 0.6, opacity: 0.35 }
                      }
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        delay: i * 0.045,
                        ease: 'easeInOut',
                      }}
                    />
                  );
                })}
              </div>

              {/* Thin spectrum progress hairline */}
              <div className="relative h-px w-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full transition-all duration-150 ease-out"
                  style={{
                    width: `${progress}%`,
                    background:
                      'linear-gradient(90deg, #4285f4 0%, #34a853 33%, #f9ab00 66%, #ea4335 100%)',
                  }}
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] font-mono text-white/45 uppercase tracking-[0.2em]">
                  {isComplete ? 'Signal locked' : 'Initializing waveform...'}
                </span>
                <span className="text-[10px] font-mono text-white/85 tabular-nums">
                  {progress}%
                </span>
              </div>
            </div>

            {isComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pt-1 flex flex-col items-center gap-3"
              >
                <SpectrumDivider intensity="medium" />
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.28em]">
                  Ready to build
                </span>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
