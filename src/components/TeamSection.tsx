import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, PlusIcon } from 'lucide-react';
import { HighlightText } from './HighlightText';
import {
  BlueprintCorners,
  GDG_SPECTRUM,
  SectionEyebrow,
  SpectrumDivider,
  WaveformBars,
} from './DesignPrimitives';

interface TeamMember {
  name: string;
  role: string;
  dithered: string;
  color: string;
}

const members: TeamMember[] = [
  { name: 'Devdatta Talele', role: 'Organizer Head', dithered: '/team/dithered/devdatta.png', color: '/team/color/Organizer.png' },
  { name: 'Zubiya Quadri', role: 'Associate Lead', dithered: '/team/dithered/zubiya.png', color: '/team/color/Co.png' },
  { name: 'Aman Singh', role: 'Open Source Lead', dithered: '/team/dithered/aman.png', color: '/team/color/OSS.png' },
  { name: 'Tanishq Chavan', role: 'Technical Lead', dithered: '/team/dithered/tanishq.png', color: '/team/color/TECH.png' },
  { name: 'Apurv Deshmukh', role: 'Technical Lead', dithered: '/team/dithered/apurv.png', color: '/team/color/Tech (2).png' },
  { name: 'Ronak Boddu', role: 'Design Lead', dithered: '/team/dithered/ronak.png', color: '/team/color/Design.png' },
  { name: 'Tanmay Gore', role: 'UI/UX Lead', dithered: '/team/dithered/tanmay.png', color: '/team/color/UI.png' },
  { name: 'Sarthak Bongane', role: 'Media Lead', dithered: '/team/dithered/sarthak.png', color: '/team/color/MEDIA.png' },
  { name: 'Ketan Patil', role: 'Media Lead', dithered: '/team/dithered/ketan.png', color: '/team/color/Media (2).png' },
  { name: 'Srilakshmi K', role: 'Documentation Lead', dithered: '/team/dithered/srilakshmi.png', color: '/team/color/DOCX.png' },
  { name: 'Pearl Rathod', role: 'Management Lead', dithered: '/team/dithered/pearl.png', color: '/team/color/EVENT.png' },
  { name: 'Ishwari Pandit', role: 'Management Lead', dithered: '/team/dithered/ishwari.png', color: '/team/color/Event (2).png' },
  { name: 'Om Nikam', role: 'Finance Lead', dithered: '/team/dithered/om.png', color: '/team/color/FNS.png' },
  { name: 'Swayam Ballal', role: 'Outreach Lead', dithered: '/team/dithered/swayam.png', color: '/team/color/OUTREACH.png' },
  { name: 'Jitesh Gaikwad', role: 'Outreach Lead', dithered: '/team/color/Outreach (2).png', color: '/team/color/Outreach (2).png' },
];

function TeamMemberCard({ m, i }: { m: TeamMember; i: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const isShiftedDown = i % 2 === 1;
  const accent = GDG_SPECTRUM[i % GDG_SPECTRUM.length];
  const indexLabel = String(i + 1).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col w-full self-start ${isShiftedDown ? 'sm:mt-10 lg:mt-16' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-full aspect-[4/5] bg-[#0d0e0d] overflow-hidden border border-white/[0.08] transition-colors duration-300 group-hover:border-white/25">
        {/* Top spectrum accent bar on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] z-30 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
          style={{ backgroundColor: accent }}
        />

        {/* CAD dashed hover inset + corner handles */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 z-30 border border-dashed border-white/0 transition-colors duration-300 group-hover:border-white/20"
        >
          <BlueprintCorners />
        </span>

        {/* Color image underneath — revealed on hover */}
        <div className="absolute inset-0 z-0">
          <img
            src={m.color}
            alt={`${m.name} color`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top scale-[1.35] origin-top transition-transform duration-700 group-hover:scale-[1.25]"
          />
        </div>

        {/* Dithered image — multiply blend over dark card */}
        <motion.div
          className="absolute inset-0 z-10"
          animate={{ opacity: isHovered ? 0 : 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={m.dithered}
            alt={`${m.name} dithered`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top scale-[1.35] origin-top brightness-[1.15]"
            style={{ mixBlendMode: 'multiply' }}
          />
        </motion.div>

        {/* Bottom gradient for text legibility */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/45 to-transparent z-15 pointer-events-none" />

        {/* Top CAD metadata */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono tracking-[0.2em] text-white/45 bg-black/50 backdrop-blur-sm px-2 py-0.5 border border-white/10">
            {indexLabel}
          </span>
          <span
            className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: accent }}
            aria-hidden="true"
          />
        </div>

        {/* Name & Role */}
        <div className="absolute inset-x-0 bottom-0 p-5 z-20">
          <div className="flex flex-col gap-1">
            <h3 className="font-space text-[20px] md:text-[23px] font-bold text-white leading-tight tracking-tight">
              {m.name}
            </h3>
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 group-hover:text-white">
              {m.role}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  return (
    <section
      id="team-section"
      className="relative w-full bg-[#0a0b0a] py-24 md:py-36 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-[60px]">
        <div className="text-center mb-16 md:mb-24">
          <SectionEyebrow index="05" label="Team Members" align="center" className="mb-6" />
          <h2 className="font-space text-[40px] sm:text-[56px] md:text-[74px] font-extrabold tracking-tighter text-white leading-[1.04]">
            The Minds <br className="hidden sm:block" />
            <HighlightText variant="spectrum">Behind</HighlightText> the Work
          </h2>
        </div>

        {/* Architectural horizontal spectrum ticker */}
        <div className="relative w-[100vw] left-1/2 -translate-x-1/2 overflow-hidden bg-[#111211] border-y border-white/[0.08] py-4 mb-20 md:mb-28 z-20 group">
          <SpectrumDivider className="absolute top-0 left-0 right-0" intensity="medium" />
          <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex shrink-0 gap-8 items-center px-5">
                <span className="font-space text-3xl md:text-4xl uppercase tracking-tighter font-extrabold text-white/85">
                  The Minds Behind
                </span>
                <WaveformBars barCount={10} spectrum animated={false} className="h-6 opacity-80" />
                <span
                  className="font-space text-3xl md:text-4xl uppercase tracking-tighter font-extrabold text-transparent"
                  style={{ WebkitTextStroke: '1.25px rgba(255,255,255,0.45)' }}
                >
                  Core Team
                </span>
                <WaveformBars barCount={10} spectrum animated={false} className="h-6 opacity-80" />
              </div>
            ))}
          </div>
          <SpectrumDivider className="absolute bottom-0 left-0 right-0" intensity="medium" />
        </div>

        {/* 4-column editorial team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-12 md:gap-y-14">
          {members.map((m, i) => (
            <TeamMemberCard key={m.name} m={m} i={i} />
          ))}

          {/* Recruitment Blueprint Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="group relative bg-[#111211] border border-dashed border-white/20 hover:border-white/40 aspect-[4/5] p-8 flex flex-col justify-between transition-colors duration-300 sm:mt-10 lg:mt-16 overflow-hidden"
          >
            <PlusIcon
              className="-left-[9px] -top-[9px] pointer-events-none absolute size-[17px] text-white/30"
              strokeWidth={1}
              aria-hidden="true"
            />
            <PlusIcon
              className="-right-[9px] -bottom-[9px] pointer-events-none absolute size-[17px] text-white/30"
              strokeWidth={1}
              aria-hidden="true"
            />

            {/* Subtle spectrum aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-[0.12] blur-3xl transition-opacity duration-500 group-hover:opacity-25"
              style={{
                background:
                  'linear-gradient(135deg, #4285f4, #34a853, #f9ab00, #ea4335)',
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono tracking-[0.2em] text-white/40 uppercase">
                  16 // Open Role
                </span>
                <WaveformBars barCount={8} spectrum className="h-4 opacity-80" />
              </div>

              <h3 className="font-space text-[28px] md:text-[32px] font-bold text-white tracking-tighter leading-[1.08] mb-4">
                We&apos;re Searching <br /> For Talents
              </h3>
              <p className="text-[14px] text-white/50 font-medium leading-relaxed">
                Join our core team of builders, designers, and organizers pushing campus tech forward.
              </p>
            </div>

            <a
              href="#contact"
              className="group/apply relative z-10 inline-flex items-center justify-between w-full bg-white text-black px-5 py-3.5 font-space font-bold text-[13px] uppercase tracking-[0.14em] border border-white transition-colors duration-300 hover:bg-[#111211] hover:text-white hover:border-white/30"
            >
              <BlueprintCorners />
              <span>Apply Now</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/apply:translate-x-0.5 group-hover/apply:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>

      <SpectrumDivider className="mt-24 md:mt-32" />
    </section>
  );
}
