import { PlusIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
  BlueprintCorners,
  SectionEyebrow,
  SpectrumDivider,
  WaveformBars,
} from './DesignPrimitives';

type Partner = {
  name: string;
  tag: string;
  accent: string;
  mark: 'brackets' | 'globe' | 'campus' | 'spark' | 'prism' | 'cloud';
};

const PARTNERS: Partner[] = [
  { name: 'Google', tag: 'Ecosystem', accent: '#4285f4', mark: 'globe' },
  { name: 'GDG India', tag: 'Network', accent: '#34a853', mark: 'brackets' },
  { name: 'VIT Mumbai', tag: 'Host Campus', accent: '#f9ab00', mark: 'campus' },
  { name: 'GDSC', tag: 'Student Club', accent: '#ea4335', mark: 'spark' },
  { name: 'DevFest', tag: 'Flagship', accent: '#4285f4', mark: 'prism' },
  { name: 'Google Cloud', tag: 'Platform', accent: '#34a853', mark: 'cloud' },
];

function PartnerMark({ mark }: { mark: Partner['mark'] }) {
  const common =
    'w-4 h-4 shrink-0 text-white/35 transition-colors duration-300 group-hover:text-white';

  switch (mark) {
    case 'brackets':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={common} aria-hidden="true">
          <path d="M8 7L3 12l5 5M16 7l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case 'campus':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={common} aria-hidden="true">
          <path d="M3 20h18M5 20V9l7-4 7 4v11M9 20v-5h6v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={common} aria-hidden="true">
          <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" strokeLinejoin="round" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={common} aria-hidden="true">
          <path d="M12 3l9 16H3L12 3z" strokeLinejoin="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={common} aria-hidden="true">
          <path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.8 8.6 4.5 4.5 0 0 0 7 18z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function TrustedStrip() {
  return (
    <section
      id="trusted-strip"
      className="relative w-full bg-[#0d0e0d] pt-10 pb-14 md:pt-14 md:pb-20 overflow-hidden"
      aria-label="Trusted partners"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-[60px]">
        {/* Architectural Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex items-center justify-between gap-4 mb-6"
        >
          <SectionEyebrow index="01" label="Trusted & Backed By" />

          <div className="hidden sm:flex items-center gap-4">
            <WaveformBars barCount={12} direction="left" className="h-4 opacity-60" />
            <span className="text-[10px] font-mono tracking-[0.22em] text-white/30 uppercase">
              VIT Mumbai // Chapter
            </span>
          </div>
        </motion.div>

        {/* Architectural Grid */}
        <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-l border-white/[0.08]">
          {/* Full-bleed top hairline */}
          <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t border-white/[0.08]" />

          {PARTNERS.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'group relative flex flex-col justify-between gap-5 px-5 py-6 border-r border-b border-white/[0.08] lg:border-b-0 transition-colors duration-300 hover:bg-[#141514]',
                index % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'
              )}
            >
              {/* Spectrum top bar reveal */}
              <span
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                style={{ backgroundColor: partner.accent }}
                aria-hidden="true"
              />

              {/* Subtle dashed CAD inner selection frame on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-dashed border-white/0 transition-colors duration-300 group-hover:border-white/15"
              >
                <BlueprintCorners />
              </span>

              {/* Crosshair intersection markers */}
              {index % 2 === 0 && (
                <PlusIcon
                  className="-left-[9px] -top-[9px] pointer-events-none absolute z-10 size-[17px] text-white/25"
                  strokeWidth={1}
                  aria-hidden="true"
                />
              )}
              {index === PARTNERS.length - 1 && (
                <PlusIcon
                  className="-right-[9px] -bottom-[9px] pointer-events-none absolute z-10 size-[17px] text-white/25"
                  strokeWidth={1}
                  aria-hidden="true"
                />
              )}

              <div className="relative flex items-center justify-between gap-2">
                <PartnerMark mark={partner.mark} />
                <span className="text-[9px] font-mono tracking-[0.18em] text-white/25 uppercase transition-colors duration-300 group-hover:text-white/55">
                  {partner.tag}
                </span>
              </div>

              <span className="relative text-[14px] md:text-[15px] font-bold tracking-tight text-white/75 font-space transition-colors duration-300 group-hover:text-white">
                {partner.name}
              </span>
            </motion.div>
          ))}

          {/* Full-bleed bottom hairline */}
          <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b border-white/[0.08]" />
        </div>
      </div>

      <SpectrumDivider className="mt-14 md:mt-20" />
    </section>
  );
}
