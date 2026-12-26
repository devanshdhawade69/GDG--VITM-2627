import { motion } from 'motion/react';
import { HighlightText } from './HighlightText';
import {
  BlueprintCorners,
  SectionEyebrow,
  SpectrumDivider,
  WaveformBars,
} from './DesignPrimitives';

const pillars = [
  {
    index: '01',
    value: 'Build',
    tag: 'Hands-On Labs',
    accent: '#4285f4',
    label:
      'Hands-on learning through workshops, hackathons, and real-world projects.',
  },
  {
    index: '02',
    value: 'Connect',
    tag: 'Peer Network',
    accent: '#34a853',
    label:
      'Collaborate with passionate developers, mentors, and industry experts.',
  },
  {
    index: '03',
    value: 'Grow',
    tag: 'Tech Leadership',
    accent: '#f9ab00',
    label:
      'Explore emerging technologies and evolve into future-ready tech leaders.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about-section"
      className="page-section relative w-full bg-[#0d0e0d] py-[80px] md:py-[144px] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none" />

      {/* Subtle Heatwave-inspired ambient spectrum aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[420px] rounded-full opacity-[0.06] blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, #4285f4, #34a853 45%, #f9ab00 75%, transparent)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-[60px]"
      >
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-start">
          {/* Left editorial column */}
          <div className="flex-1 flex flex-col justify-center">
            <SectionEyebrow index="02" label="About Us" className="mb-6" />

            <h2 className="font-space text-[36px] sm:text-[44px] md:text-[56px] xl:text-[64px] font-bold leading-[1.06] tracking-tighter text-white">
              We believe technology is more than code — it&apos;s{' '}
              <HighlightText>community</HighlightText>,{' '}
              <HighlightText variant="yellow">creativity</HighlightText>, and{' '}
              <HighlightText variant="pink">impact</HighlightText>.
            </h2>

            <div className="mt-10 pt-6 border-t border-white/[0.08] flex items-center justify-between gap-6">
              <WaveformBars barCount={22} direction="left" spectrum className="h-6 opacity-75" />
              <span className="text-[10px] font-mono tracking-[0.22em] text-white/35 uppercase whitespace-nowrap">
                GDG On Campus // VITM
              </span>
            </div>
          </div>

          {/* Right architectural pillar cards */}
          <div className="flex-1 w-full flex flex-col gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-[#121312] border border-white/[0.08] px-7 py-6 md:px-8 md:py-7 flex flex-col gap-3.5 transition-all duration-300 hover:bg-[#161716] hover:border-white/20"
              >
                {/* Left spectrum rail */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100"
                  style={{ backgroundColor: pillar.accent }}
                />

                {/* CAD dashed hover inset + corner handles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 border border-dashed border-white/0 transition-colors duration-300 group-hover:border-white/15"
                >
                  <BlueprintCorners />
                </span>

                <div className="relative flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="text-[11px] font-mono tracking-[0.18em] text-white/35">
                      {pillar.index}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{ backgroundColor: pillar.accent }}
                      aria-hidden="true"
                    />
                    <h3 className="font-space text-[26px] md:text-[32px] font-bold text-white tracking-tighter leading-none">
                      {pillar.value}
                    </h3>
                  </div>

                  <span className="text-[10px] font-mono tracking-[0.2em] text-white/30 uppercase transition-colors duration-300 group-hover:text-white/60">
                    {pillar.tag}
                  </span>
                </div>

                <p className="relative text-[14px] md:text-[15px] text-white/55 font-medium leading-relaxed pl-9">
                  {pillar.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <SpectrumDivider className="mt-20 md:mt-28" />
    </section>
  );
}
