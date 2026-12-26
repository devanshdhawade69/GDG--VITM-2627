import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, PlusIcon } from 'lucide-react';
import {
  BlueprintCorners,
  SectionEyebrow,
  SpectrumDivider,
  WaveformBars,
} from './DesignPrimitives';

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const waveY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      ref={sectionRef}
      id="cta-section"
      className="relative w-full bg-[#0d0e0d] min-h-screen overflow-hidden flex items-center justify-center py-28 md:py-36"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />

      {/* Heatwave-inspired spectrum glow along lower horizon */}
      <motion.div
        aria-hidden="true"
        style={{ y: waveY }}
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[120vw] max-w-[1600px] h-[340px] opacity-[0.14] blur-[90px]"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'linear-gradient(90deg, #4285f4 0%, #34a853 33%, #f9ab00 66%, #ea4335 100%)',
          }}
        />
      </motion.div>

      {/* Subtle layered harmonic wave horizon */}
      <motion.svg
        aria-hidden="true"
        style={{ y: waveY }}
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-[140px] md:h-[200px] opacity-35"
      >
        <defs>
          <linearGradient id="cta-wave-spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4285f4" stopOpacity="0" />
            <stop offset="22%" stopColor="#4285f4" stopOpacity="0.6" />
            <stop offset="45%" stopColor="#34a853" stopOpacity="0.6" />
            <stop offset="68%" stopColor="#f9ab00" stopOpacity="0.6" />
            <stop offset="88%" stopColor="#ea4335" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ea4335" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,160 C240,90 460,210 720,140 C980,70 1200,190 1440,120"
          fill="none"
          stroke="url(#cta-wave-spectrum)"
          strokeWidth="1.5"
        />
        <path
          d="M0,190 C300,130 520,225 780,165 C1040,105 1240,205 1440,155"
          fill="none"
          stroke="url(#cta-wave-spectrum)"
          strokeWidth="1"
          opacity="0.55"
        />
      </motion.svg>

      {/* Central architectural manifesto frame */}
      <div className="relative z-20 w-full max-w-[1040px] mx-auto px-6">
        <div className="relative border border-white/[0.08] bg-[#0d0e0d]/75 backdrop-blur-sm px-6 py-14 sm:px-12 sm:py-20 md:px-16 md:py-24 text-center">
          {/* Corner crosshairs */}
          <PlusIcon
            className="-left-[10px] -top-[10px] pointer-events-none absolute size-5 text-white/30"
            strokeWidth={1}
            aria-hidden="true"
          />
          <PlusIcon
            className="-right-[10px] -top-[10px] pointer-events-none absolute size-5 text-white/30"
            strokeWidth={1}
            aria-hidden="true"
          />
          <PlusIcon
            className="-left-[10px] -bottom-[10px] pointer-events-none absolute size-5 text-white/30"
            strokeWidth={1}
            aria-hidden="true"
          />
          <PlusIcon
            className="-right-[10px] -bottom-[10px] pointer-events-none absolute size-5 text-white/30"
            strokeWidth={1}
            aria-hidden="true"
          />

          <div className="flex flex-col items-center">
            <SectionEyebrow index="04" label="Manifesto" align="center" className="mb-8" />

            {/* Top waveform motif (replacing chevron arrows) */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="mb-10"
            >
              <WaveformBars barCount={24} direction="center" align="center" spectrum className="h-6 opacity-75" />
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-space text-[52px] sm:text-[78px] md:text-[104px] font-black tracking-tighter leading-[0.9] text-white uppercase"
            >
              &ldquo;Build.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, #4285f4 0%, #34a853 38%, #f9ab00 72%, #ea4335 100%)',
                }}
              >
                Ship.
              </span>
              <br />
              Inspire.&rdquo;
            </motion.blockquote>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.9 }}
              className="mt-9 text-[15px] md:text-[17px] font-medium text-white/55 leading-relaxed max-w-[540px] mx-auto"
            >
              We don&apos;t just write code. We craft digital experiences that move people and define the future.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="mt-11"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center gap-3 bg-white text-black text-[13px] font-space font-bold px-8 py-4 border border-white transition-all duration-300 hover:bg-[#111211] hover:text-white hover:border-white/30 uppercase tracking-[0.18em]"
              >
                <BlueprintCorners />
                <span>Get In Touch</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </motion.div>

            {/* Bottom mirrored waveform motif */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="mt-10"
            >
              <WaveformBars barCount={24} direction="center" align="center" className="h-5 opacity-60" />
            </motion.div>
          </div>
        </div>
      </div>

      <SpectrumDivider className="absolute bottom-0 left-0 right-0 z-20" />
    </section>
  );
}
