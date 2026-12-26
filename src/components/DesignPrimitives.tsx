import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export const GDG_SPECTRUM = ['#4285f4', '#34a853', '#f9ab00', '#ea4335'] as const;

/**
 * 1px hairline divider tinted subtly with the GDG Heatwave spectrum,
 * matching the rising crest aesthetic of WaveformTransition.
 */
export function SpectrumDivider({
  className,
  intensity = 'subtle',
}: {
  className?: string;
  intensity?: 'subtle' | 'medium';
}) {
  const opacity = intensity === 'medium' ? 'opacity-50' : 'opacity-25';
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none h-px w-full', opacity, className)}
      style={{
        background:
          'linear-gradient(90deg, transparent 0%, #4285f4 20%, #34a853 42%, #f9ab00 62%, #ea4335 82%, transparent 100%)',
      }}
    />
  );
}

/**
 * Architectural section eyebrow combining TechText-inspired index notation
 * with a 4-color GDG spectrum dot cluster.
 */
export function SectionEyebrow({
  index,
  label,
  align = 'left',
  className,
}: {
  index: string;
  label: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3',
        align === 'center' && 'justify-center',
        className
      )}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {GDG_SPECTRUM.map((color) => (
          <span
            key={color}
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: color }}
          />
        ))}
      </span>
      <span className="text-[11px] font-mono tracking-[0.24em] text-white/45 uppercase">
        {index} <span className="text-white/20">//</span>{' '}
        <span className="font-space font-bold text-white/75">{label}</span>
      </span>
    </div>
  );
}

/**
 * Sleek animated waveform bars echoing GDGHero's SubtleWaveform.
 */
export function WaveformBars({
  barCount = 24,
  direction = 'right',
  align = 'start',
  spectrum = false,
  animated = true,
  className,
}: {
  barCount?: number;
  direction?: 'left' | 'right' | 'center';
  align?: 'start' | 'center' | 'end';
  spectrum?: boolean;
  animated?: boolean;
  className?: string;
}) {
  const alignClass =
    align === 'center'
      ? 'justify-center'
      : align === 'end'
        ? 'justify-end'
        : 'justify-start';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex items-center gap-[5px] h-6 overflow-hidden pointer-events-none',
        alignClass,
        className
      )}
    >
      {Array.from({ length: barCount }, (_, i) => {
        const t = barCount > 1 ? i / (barCount - 1) : 0.5;
        const envelope = Math.sin(Math.PI * t);
        const ripple = 0.55 + 0.45 * Math.sin(t * Math.PI * 5);
        const ratio = 0.22 + 0.78 * envelope * ripple;

        const phaseIndex =
          direction === 'left'
            ? barCount - 1 - i
            : direction === 'center'
              ? Math.abs(i - (barCount - 1) / 2)
              : i;

        const color = spectrum
          ? GDG_SPECTRUM[Math.min(GDG_SPECTRUM.length - 1, Math.floor(t * GDG_SPECTRUM.length))]
          : undefined;

        if (!animated) {
          return (
            <span
              key={i}
              className={cn(
                'w-[2px] rounded-full origin-center shrink-0',
                !spectrum && 'bg-white/35'
              )}
              style={{
                height: `${Math.round(ratio * 100)}%`,
                backgroundColor: color,
                opacity: spectrum ? 0.55 : undefined,
              }}
            />
          );
        }

        return (
          <motion.span
            key={i}
            className={cn(
              'w-[2px] rounded-full origin-center shrink-0',
              !spectrum && 'bg-white/45'
            )}
            style={{
              height: `${Math.round(ratio * 100)}%`,
              backgroundColor: color,
            }}
            animate={{
              scaleY: [0.45, 1, 0.45],
              opacity: spectrum ? [0.3, 0.85, 0.3] : [0.18, 0.55, 0.18],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: phaseIndex * 0.055,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Subtle CAD/TechText-inspired square corner handles that brighten on group hover.
 */
export function BlueprintCorners({
  className,
  active = false,
}: {
  className?: string;
  active?: boolean;
}) {
  const cornerClass = cn(
    'pointer-events-none absolute w-1.5 h-1.5 transition-all duration-300',
    active
      ? 'bg-white/80 scale-100'
      : 'bg-white/25 scale-90 group-hover:bg-white/85 group-hover:scale-100',
    className
  );
  return (
    <>
      <span aria-hidden="true" className={cn(cornerClass, '-top-[3px] -left-[3px]')} />
      <span aria-hidden="true" className={cn(cornerClass, '-top-[3px] -right-[3px]')} />
      <span aria-hidden="true" className={cn(cornerClass, '-bottom-[3px] -left-[3px]')} />
      <span aria-hidden="true" className={cn(cornerClass, '-bottom-[3px] -right-[3px]')} />
    </>
  );
}
