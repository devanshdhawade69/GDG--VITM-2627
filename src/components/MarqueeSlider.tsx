import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SectionEyebrow,
  SpectrumDivider,
  WaveformBars,
} from './DesignPrimitives';

gsap.registerPlugin(ScrollTrigger);

const words = [
  { text: 'INNOVATIVE', outlined: false, accent: '#4285f4' },
  { text: 'VISIONARY', outlined: true, accent: '#34a853' },
  { text: 'CREATIVE', outlined: false, accent: '#f9ab00' },
];

export default function MarqueeSlider() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const horizontalContent = horizontalRef.current;
      if (!horizontalContent) return;

      const totalWidth = horizontalContent.scrollWidth;
      const viewportWidth = window.innerWidth;
      const xVal = Math.max(0, totalWidth - viewportWidth);

      gsap.to(horizontalContent, {
        x: -xVal,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          start: 'top top',
          end: () => `+=${xVal}`,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          refreshPriority: 10,
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={triggerRef}
      className="relative w-full min-h-screen overflow-hidden bg-[#0a0b0a]"
      aria-label="Core ethos"
    >
      <div className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />

        {/* Subtle Heatwave spectrum horizon glow */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] h-[42vh] opacity-[0.07] blur-[120px] pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #4285f4 0%, #34a853 33%, #f9ab00 66%, #ea4335 100%)',
          }}
        />

        <SpectrumDivider className="absolute top-0 left-0 right-0 z-20" />

        {/* Top editorial telemetry bar */}
        <div className="absolute top-24 left-0 right-0 z-20 max-w-[1400px] mx-auto px-6 md:px-[60px] flex items-center justify-between pointer-events-none">
          <SectionEyebrow index="03" label="Core Ethos" />
          <span className="hidden sm:inline-block text-[10px] font-mono tracking-[0.22em] text-white/30 uppercase">
            Signal // Motion Track
          </span>
        </div>

        {/* Horizontal scrubbed track */}
        <div
          ref={horizontalRef}
          className="relative flex items-center whitespace-nowrap will-change-transform px-[18vw]"
        >
          {words.map((item, i) => (
            <div key={item.text} className="flex items-center">
              <div className="group relative px-10 md:px-20 py-4">
                <span className="block text-[10px] font-mono tracking-[0.25em] text-white/30 uppercase mb-2">
                  0{i + 1} // FREQUENCY
                </span>
                <h2
                  className="font-space text-[96px] sm:text-[140px] md:text-[230px] font-black tracking-tighter leading-none select-none transition-all duration-500"
                  style={
                    item.outlined
                      ? {
                          WebkitTextStroke: '1.5px rgba(255,255,255,0.45)',
                          WebkitTextFillColor: 'transparent',
                        }
                      : { color: 'rgba(255,255,255,0.92)' }
                  }
                >
                  {item.text}
                </h2>
              </div>

              {/* Waveform separator instead of chevrons */}
              <div className="flex flex-col items-center gap-3 px-4 md:px-10">
                <WaveformBars
                  barCount={18}
                  direction={i % 2 === 0 ? 'right' : 'left'}
                  spectrum
                  animated={false}
                  className="h-14 md:h-24 gap-[6px] opacity-75"
                />
                <span className="text-[9px] font-mono tracking-[0.25em] text-white/25 uppercase">
                  ~~~
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Soft edge vignettes */}
        <div className="absolute top-0 left-0 w-[16vw] h-full bg-gradient-to-r from-[#0a0b0a] via-[#0a0b0a]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[16vw] h-full bg-gradient-to-l from-[#0a0b0a] via-[#0a0b0a]/80 to-transparent z-10 pointer-events-none" />

        {/* Bottom scroll indicator with mini waveform */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 pointer-events-none">
          <span className="text-[10px] font-mono tracking-[0.28em] text-white/40 uppercase">
            Scroll to Explore
          </span>
          <WaveformBars barCount={14} direction="center" spectrum className="h-5 opacity-70" />
        </div>

        <SpectrumDivider className="absolute bottom-0 left-0 right-0 z-20" />
      </div>
    </section>
  );
}
