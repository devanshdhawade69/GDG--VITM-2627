import { useState, useEffect, useCallback, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import {
  BlueprintCorners,
  GDG_SPECTRUM,
  SpectrumDivider,
} from './DesignPrimitives';

const navLinks = [
  { name: 'About Us', href: '/' },
  { name: 'Events', href: '/events' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Spectrum', href: 'https://spectrum26.gdgvitm.tech/', target: '_blank' },
];

export default function GDGNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [blobStyle, setBlobStyle] = useState({ left: 0, width: 0 });
  const location = useLocation();
  const navigate = useNavigate();
  const rafRef = useRef<number>(0);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const navContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      setIsScrolled(window.scrollY > 20);
      rafRef.current = 0;
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    const idx = navLinks.findIndex((l) => l.href === location.pathname);
    setActiveIndex(idx >= 0 ? idx : 0);
  }, [location.pathname]);

  const updateBlobPosition = useCallback(() => {
    const activeLink = linkRefs.current[activeIndex];
    const container = navContainerRef.current;
    if (!activeLink || !container) return;
    const linkRect = activeLink.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    setBlobStyle({
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    updateBlobPosition();
  }, [updateBlobPosition]);

  useEffect(() => {
    window.addEventListener('resize', updateBlobPosition);
    return () => window.removeEventListener('resize', updateBlobPosition);
  }, [updateBlobPosition]);

  useEffect(() => {
    if (
      location.pathname !== '/' ||
      !(location.state as { scrollToContact?: boolean } | null)?.scrollToContact
    ) {
      return;
    }
    let attempts = 0;
    const timer = setInterval(() => {
      const target = document.getElementById('contact');
      if (target) {
        clearInterval(timer);
        target.scrollIntoView({ behavior: 'smooth' });
      } else if (++attempts > 25) {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, [location]);

  const handleJoinClick = () => {
    setIsMobileMenuOpen(false);
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollToContact: true } });
    }
  };

  const glassSurface = isScrolled
    ? 'bg-[#0a0b0a]/85 border-white/[0.14] shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
    : 'bg-[#0d0e0d]/65 border-white/[0.1] shadow-[0_8px_28px_rgba(0,0,0,0.35)]';

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] pt-4 md:pt-5 pointer-events-none"
      aria-label="Main navigation"
    >
      <div className="w-full px-6 md:px-10 flex items-center justify-between gap-4 pointer-events-auto">
        {/* LEFT: BRAND BADGE */}
        <Link
          to="/"
          aria-label="GDG VIT Mumbai Home"
          className="group relative z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <motion.div
            whileHover={{ y: -1 }}
            className={`relative flex items-center gap-3 px-3 py-2 border backdrop-blur-xl transition-colors duration-300 text-white ${glassSurface}`}
          >
            <BlueprintCorners />
            <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center shrink-0">
              <img
                src="/GDG-Sticker-Brackets.gif"
                alt="GDG Logo"
                className="w-full h-full object-contain"
                width={36}
                height={36}
              />
            </div>
            <div className="flex flex-col pr-2">
              <span className="font-space text-[12px] md:text-[13px] font-bold tracking-tight text-white uppercase leading-none">
                Google Developer Group
              </span>
              <span className="inline-flex items-center gap-1.5 text-[9px] font-mono tracking-[0.2em] uppercase leading-none mt-1.5 text-white/50">
                <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                  {GDG_SPECTRUM.map((color) => (
                    <span
                      key={color}
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                VIT MUMBAI
              </span>
            </div>
          </motion.div>
        </Link>

        {/* CENTER: ARCHITECTURAL NAV LINKS */}
        <div
          ref={navContainerRef}
          className={`hidden md:flex items-center p-1 border backdrop-blur-xl transition-colors duration-300 relative ${glassSurface}`}
        >
          {/* Active Link Sliding Indicator */}
          <motion.div
            className="absolute inset-y-1 z-0 bg-white"
            animate={{
              left: blobStyle.left,
              width: blobStyle.width,
            }}
            transition={{
              type: 'spring',
              stiffness: 420,
              damping: 34,
            }}
          >
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-[2px]"
              style={{
                background:
                  'linear-gradient(90deg, #4285f4 0%, #34a853 33%, #f9ab00 66%, #ea4335 100%)',
              }}
            />
          </motion.div>

          {navLinks.map((link, i) => {
            const isActive = location.pathname === link.href;
            const commonClass = `relative z-10 px-5 py-2 font-space text-[12px] font-bold transition-colors duration-200 uppercase tracking-[0.14em] focus-visible:outline-none ${
              isActive
                ? 'text-black'
                : 'text-white/65 hover:text-white'
            }`;
            const commonEvents = {
              onMouseEnter: () => {
                const el = linkRefs.current[i];
                const container = navContainerRef.current;
                if (!el || !container) return;
                const r = el.getBoundingClientRect();
                const cr = container.getBoundingClientRect();
                setBlobStyle({ left: r.left - cr.left, width: r.width });
              },
              onMouseLeave: updateBlobPosition,
            };

            return link.target ? (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                {...commonEvents}
                className={commonClass}
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                {...commonEvents}
                className={commonClass}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* RIGHT: JOIN BUTTON & MOBILE MENU TOGGLE */}
        <div className="flex items-center gap-3 relative z-10">
          <motion.button
            type="button"
            onClick={handleJoinClick}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="group relative hidden md:inline-flex items-center gap-2 bg-white text-black font-space text-[12px] font-bold uppercase tracking-[0.16em] px-5 py-3 border border-white transition-colors duration-300 hover:bg-[#111211] hover:text-white hover:border-white/30"
          >
            <BlueprintCorners />
            <span>Join Us</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            className={`md:hidden relative w-11 h-11 border flex items-center justify-center text-white backdrop-blur-xl transition-colors duration-300 ${glassSurface}`}
          >
            <BlueprintCorners active={isMobileMenuOpen} />
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-[76px] z-[90] md:hidden px-6 pt-8 pb-10 pointer-events-auto bg-[#080908]/95 backdrop-blur-2xl text-white border-t border-white/[0.08] flex flex-col justify-between"
          >
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono tracking-[0.24em] text-white/35 uppercase mb-4">
                Navigation // GDG VITM
              </span>

              {navLinks.map((link, idx) => {
                const isActive = location.pathname === link.href;
                const accent = GDG_SPECTRUM[idx % GDG_SPECTRUM.length];
                const mobileClass = `group flex items-center justify-between py-4 border-b border-white/[0.06] font-space text-2xl font-bold tracking-tight uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-white/45 hover:text-white'
                }`;
                const linkContent = (
                  <>
                    <div className="flex items-center gap-4">
                      <span className="text-[11px] font-mono tracking-[0.18em] text-white/30">
                        0{idx + 1}
                      </span>
                      <span>{link.name}</span>
                    </div>
                    {isActive ? (
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: accent }}
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-white/25 group-hover:text-white transition-colors" />
                    )}
                  </>
                );

                return link.target ? (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={mobileClass}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {linkContent}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={mobileClass}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {linkContent}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-col gap-5">
              <SpectrumDivider />
              <button
                type="button"
                onClick={handleJoinClick}
                className="group relative w-full bg-white text-black font-space font-bold py-4 text-sm uppercase tracking-[0.2em] border border-white flex items-center justify-center gap-2 transition-colors hover:bg-[#111211] hover:text-white hover:border-white/30"
              >
                <BlueprintCorners />
                <span>Join Community</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
