import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight, PlusIcon } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { HighlightText } from '../components/HighlightText';
import {
  BlueprintCorners,
  GDG_SPECTRUM,
  SectionEyebrow,
  SpectrumDivider,
  WaveformBars,
} from '../components/DesignPrimitives';

interface EventData {
  id: string;
  title: string;
  date: string;
  type: string;
  desc: string;
  status: 'COMPLETED' | 'ACTIVE' | 'UPCOMING' | 'LOCKED';
  image?: string;
  href?: string;
}

const EVENTS_DATA: EventData[] = [
  {
    id: '01',
    title: 'WINTER OF CODE 5.0',
    date: 'DEC 15',
    type: 'OPEN SOURCE',
    desc: 'Open source contribution program with mentored PR sprints.',
    status: 'COMPLETED',
    image: '/events/WOC_1.jpeg',
  },
  {
    id: '02',
    title: 'TECHSPRINT',
    date: 'JAN 28',
    type: 'HACKATHON',
    desc: 'The ultimate 24-hour on-campus hackathon for student builders.',
    status: 'COMPLETED',
    image: '/events/Tech_Sprint_2.jpeg',
  },
  {
    id: '03',
    title: 'GSOC GUIDANCE',
    date: 'FEB 06',
    type: 'GUIDANCE',
    desc: 'Strategy session and proposal roadmap for Google Summer of Code.',
    status: 'COMPLETED',
    image: '/events/GSOC_3.jpeg',
  },
  {
    id: '04',
    title: 'AGENTIC AI',
    date: 'FEB 12-13',
    type: 'WORKSHOP',
    desc: 'Hands-on deep dive into AI-powered developer tools and agents.',
    status: 'COMPLETED',
    image: '/events/AI_5.jpeg',
  },
  {
    id: '05',
    title: 'BREAK THE LOOP',
    date: 'MAR 06',
    type: 'CODING',
    desc: 'Women-only team-based technical problem-solving challenge.',
    status: 'COMPLETED',
    image: '/events/Women_6.jpeg',
  },
  {
    id: '06',
    title: 'SPECTRUM 2026',
    date: 'APR 01-04',
    type: 'FLAGSHIP EVENT',
    desc: 'Four days of flagship technical challenges, showcases, and keynotes.',
    status: 'UPCOMING',
    image: '/events/spectrum.jpeg',
    href: 'https://spectrum26.gdgvitm.tech/',
  },
];

function EventCard({
  event,
  progress,
  index,
  total,
}: {
  event: EventData;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const step = total > 1 ? 1 / (total - 1) : 1;
  const center = index * step;
  const accent = GDG_SPECTRUM[index % GDG_SPECTRUM.length];
  const isActionable = event.status !== 'COMPLETED' && event.status !== 'LOCKED';

  const scale = useTransform(
    progress,
    [center - step, center, center + step],
    [0.94, 1.03, 0.94]
  );
  const opacity = useTransform(
    progress,
    [center - step, center, center + step],
    [0.55, 1, 0.55]
  );

  return (
    <motion.article
      style={{ scale, opacity }}
      className="group relative shrink-0 w-[82vw] sm:w-[60vw] md:w-[36vw] lg:w-[27vw] h-[54vh] min-h-[380px] max-h-[540px] flex flex-col border border-white/[0.08] bg-[#0d0e0d] transition-colors duration-300 hover:border-white/25"
    >
      {/* Top GDG spectrum accent bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] z-30 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: accent }}
      />

      {/* CAD dashed inner hover frame & corners */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 z-30 border border-dashed border-white/0 transition-colors duration-300 group-hover:border-white/20"
      >
        <BlueprintCorners />
      </span>

      <PlusIcon
        className="-left-[9px] -top-[9px] pointer-events-none absolute z-30 size-[17px] text-white/25 transition-colors duration-300 group-hover:text-white/55"
        strokeWidth={1}
        aria-hidden="true"
      />
      <PlusIcon
        className="-right-[9px] -bottom-[9px] pointer-events-none absolute z-30 size-[17px] text-white/25 transition-colors duration-300 group-hover:text-white/55"
        strokeWidth={1}
        aria-hidden="true"
      />

      <div className="relative h-full w-full p-6 flex flex-col justify-between overflow-hidden">
        {/* Poster background */}
        {event.image && event.status !== 'LOCKED' && (
          <>
            <img
              src={event.image}
              alt={event.title}
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-55 transition-all duration-700 group-hover:opacity-80 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080908] via-[#080908]/45 to-[#080908]/85 z-0" />
          </>
        )}

        {/* Top metadata row */}
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono tracking-[0.22em] text-white/45 uppercase">
              {event.id} // {event.type}
            </span>
            <span className="font-space text-xl md:text-2xl font-bold tracking-tight text-white">
              {event.date}
            </span>
            <span
              aria-hidden="true"
              className="h-[2px] w-7 mt-0.5 transition-all duration-300 group-hover:w-12"
              style={{ backgroundColor: accent }}
            />
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[9px] tracking-[0.2em] uppercase backdrop-blur-sm ${
              isActionable
                ? 'border-white/25 bg-white/10 text-white'
                : 'border-white/10 bg-black/50 text-white/55'
            }`}
          >
            {isActionable && (
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />
            )}
            {event.status}
          </span>
        </div>

        {/* Bottom title, description, and CTA */}
        <div className="relative z-10 flex flex-col gap-3">
          <h2
            className={`font-space text-2xl md:text-[28px] font-bold uppercase tracking-tight leading-[0.98] ${
              event.status === 'LOCKED' ? 'text-white/20' : 'text-white'
            }`}
          >
            {event.title}
          </h2>

          <p className="text-[13px] md:text-[14px] text-white/65 leading-relaxed font-medium">
            {event.status === 'LOCKED' ? 'Details locked until release.' : event.desc}
          </p>

          {isActionable && event.href && (
            <div className="pt-2 flex justify-end">
              <a
                href={event.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative inline-flex items-center gap-2 bg-white text-black px-4 py-2 font-space font-bold text-[11px] uppercase tracking-[0.16em] border border-white transition-colors duration-300 hover:bg-[#111211] hover:text-white hover:border-white/30"
              >
                <BlueprintCorners />
                <span>Access</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Events() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxOffset, setMaxOffset] = useState(0);

  useEffect(() => {
    const updateBounds = () => {
      const track = trackRef.current;
      if (!track) return;
      setMaxOffset(Math.max(0, track.scrollWidth - window.innerWidth));
    };

    updateBounds();
    const resizeObserver = new ResizeObserver(updateBounds);
    if (trackRef.current) resizeObserver.observe(trackRef.current);
    window.addEventListener('resize', updateBounds);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateBounds);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const x = useTransform(smoothProgress, [0, 1], [0, -maxOffset]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  return (
    <PageTransition>
      <section
        ref={containerRef}
        className="relative h-[460vh] bg-[#080908]"
        aria-label="Events timeline"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-8 md:pt-28 md:pb-10">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />

          {/* Heatwave-inspired horizon spectrum glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[120vw] h-[300px] opacity-[0.1] blur-[110px]"
            style={{
              background:
                'linear-gradient(90deg, #4285f4 0%, #34a853 33%, #f9ab00 66%, #ea4335 100%)',
            }}
          />

          {/* Top page header inside sticky viewport */}
          <header className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-[60px] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionEyebrow index="01" label="Events Timeline" className="mb-3" />
              <h1 className="font-space text-[30px] sm:text-[38px] md:text-[46px] font-bold tracking-tighter text-white leading-none">
                Sessions &amp; <HighlightText variant="spectrum">Milestones</HighlightText>
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <WaveformBars barCount={16} spectrum className="h-5 opacity-75" />
              <span className="text-[10px] font-mono tracking-[0.22em] text-white/40 uppercase">
                {String(EVENTS_DATA.length).padStart(2, '0')} Events
              </span>
            </div>
          </header>

          {/* Horizontal track */}
          <div className="relative z-10 flex items-center flex-1 overflow-hidden">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex gap-[6vw] md:gap-[4vw] px-[9vw] md:px-[10vw] items-center will-change-transform"
            >
              {EVENTS_DATA.map((event, index) => (
                <EventCard
                  key={event.id}
                  event={event}
                  progress={smoothProgress}
                  index={index}
                  total={EVENTS_DATA.length}
                />
              ))}
            </motion.div>

            {/* Edge vignettes */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[6vw] bg-gradient-to-r from-[#080908] to-transparent z-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-[6vw] bg-gradient-to-l from-[#080908] to-transparent z-20" />
          </div>

          {/* Bottom scroll telemetry */}
          <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-[60px] flex flex-col gap-3">
            <div className="relative h-px w-full bg-white/[0.08] overflow-hidden">
              <motion.div
                style={{
                  scaleX: progressScaleX,
                  transformOrigin: 'left',
                  background:
                    'linear-gradient(90deg, #4285f4 0%, #34a853 33%, #f9ab00 66%, #ea4335 100%)',
                }}
                className="h-full w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-[0.25em] text-white/35 uppercase">
                Scroll to Navigate Timeline
              </span>
              <WaveformBars barCount={10} direction="center" spectrum className="h-4 opacity-60" />
              <span className="hidden sm:inline-block text-[10px] font-mono tracking-[0.22em] text-white/35 uppercase">
                2025 — 2026
              </span>
            </div>
          </div>

          <SpectrumDivider className="absolute bottom-0 left-0 right-0 z-30" />
        </div>
      </section>
    </PageTransition>
  );
}
