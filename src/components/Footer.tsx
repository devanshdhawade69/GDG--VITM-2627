import { motion } from 'motion/react';
import { ArrowUp, Instagram, Linkedin, Github, Twitter, PlusIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BlueprintCorners,
  GDG_SPECTRUM,
  SpectrumDivider,
  WaveformBars,
} from './DesignPrimitives';

const navLinks = [
  { name: 'About Us', href: '/' },
  { name: 'Events', href: '/events' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Spectrum', href: '/spectrum' },
];

const socials = [
  { name: 'Instagram', icon: <Instagram className="w-4 h-4" />, href: 'https://www.instagram.com/gdg_vit' },
  { name: 'LinkedIn', icon: <Linkedin className="w-4 h-4" />, href: 'https://www.linkedin.com/company/google-developer-groups-vit-mumbai/' },
  { name: 'Twitter', icon: <Twitter className="w-4 h-4" />, href: 'https://x.com/gdgvit' },
  { name: 'Github', icon: <Github className="w-4 h-4" />, href: 'https://github.com/GDGVITM' },
];

export default function Footer() {
  const handleTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#050505] overflow-hidden"
    >
      <SpectrumDivider intensity="medium" />

      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Heatwave-inspired spectrum glow rising from bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[110vw] max-w-[1400px] h-[260px] opacity-[0.12] blur-[100px]"
        style={{
          background:
            'linear-gradient(90deg, #4285f4 0%, #34a853 33%, #f9ab00 66%, #ea4335 100%)',
        }}
      />

      {/* Subtle watermark */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.025]"
        aria-hidden="true"
      >
        <span className="font-space text-[180px] md:text-[280px] font-black tracking-tighter text-white uppercase whitespace-nowrap">
          GDG
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-[60px] py-20 md:py-28 flex flex-col gap-16 md:gap-20 relative z-10">
        {/* Main architectural row */}
        <div className="relative border border-white/[0.08] bg-[#0a0b0a]/70 p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
          <PlusIcon
            className="-left-[10px] -top-[10px] pointer-events-none absolute size-5 text-white/30"
            strokeWidth={1}
            aria-hidden="true"
          />
          <PlusIcon
            className="-right-[10px] -bottom-[10px] pointer-events-none absolute size-5 text-white/30"
            strokeWidth={1}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5 max-w-md"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                {GDG_SPECTRUM.map((color) => (
                  <span
                    key={color}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </span>
              <span className="text-[10px] font-mono tracking-[0.24em] text-white/40 uppercase">
                Chapter // VIT Mumbai
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="font-space text-[36px] sm:text-[44px] md:text-[52px] font-black tracking-tighter leading-[0.95] text-white">
                Google Developer Group
              </h2>
              <span className="text-[12px] font-mono font-bold tracking-[0.2em] uppercase px-2.5 py-1 border border-white/15 bg-white/[0.04] text-white/80">
                VITM
              </span>
            </div>

            <p className="text-[14px] md:text-[15px] text-white/50 font-medium leading-relaxed">
              Empowering the student developer community at Vidyalankar Institute of Technology through innovation, collaboration, and design excellence.
            </p>

            <div className="flex items-center gap-4 pt-1">
              <div className="relative flex items-center justify-center">
                <div className="w-2 h-2 bg-[#34a853] rounded-full" />
                <div className="absolute w-2 h-2 bg-[#34a853] rounded-full animate-ping" />
              </div>
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.22em]">
                All systems online
              </span>
              <WaveformBars barCount={10} spectrum className="h-4 opacity-70" />
            </div>
          </motion.div>

          <div className="flex flex-col gap-9 items-start lg:items-end w-full lg:w-auto">
            <nav
              className="flex flex-wrap items-center gap-7 md:gap-10"
              aria-label="Footer navigation"
            >
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to={l.href}
                    className="group block text-[12px] font-space font-bold tracking-[0.2em] uppercase"
                  >
                    <span className="inline-block text-white/55 transition-colors duration-300 group-hover:text-white">
                      {l.name}
                    </span>
                    <span
                      className="block h-[1.5px] w-0 group-hover:w-full transition-all duration-300 mt-1"
                      style={{
                        background:
                          'linear-gradient(90deg, #4285f4, #34a853, #f9ab00, #ea4335)',
                      }}
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {socials.map((s, i) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="group relative w-11 h-11 bg-[#111211] border border-white/[0.08] flex items-center justify-center text-white/55 hover:text-white hover:border-white/30 transition-all duration-300"
                  title={s.name}
                  aria-label={s.name}
                >
                  <BlueprintCorners />
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <p className="text-[11px] font-mono text-white/40 tracking-[0.2em] uppercase">
              &copy; 2026 GDG VIT Mumbai
            </p>
            <div className="hidden sm:block w-px h-3 bg-white/10" />
            <span className="text-[11px] font-mono text-white/30 tracking-[0.15em]">
              Build &bull; Ship &bull; Inspire
            </span>
          </div>

          <motion.button
            type="button"
            onClick={handleTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Back to top"
            className="group relative bg-white text-black font-space font-bold text-[11px] py-3.5 px-6 flex items-center gap-3 uppercase tracking-[0.18em] border border-white hover:bg-[#111211] hover:text-white hover:border-white/30 transition-colors duration-300"
          >
            <BlueprintCorners />
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
