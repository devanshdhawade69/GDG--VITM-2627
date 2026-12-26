import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface WaveBackgroundProps {
  variant?: 'hero' | 'section' | 'subtle';
  className?: string;
  glow?: boolean;
}

export default function WaveBackground({
  variant = 'hero',
  className = '',
  glow = true,
}: WaveBackgroundProps) {
  // Wave configurations based on variant
  const waves = useMemo(() => {
    if (variant === 'hero') {
      return [
        {
          id: 1,
          color: 'url(#grad-blue)',
          strokeWidth: 1.5,
          opacity: 0.8,
          duration: 22,
          delay: 0,
          d: 'M0,240 C320,180 440,320 800,220 C1160,120 1280,290 1600,200 C1920,110 2040,280 2400,210',
        },
        {
          id: 2,
          color: 'url(#grad-cyan)',
          strokeWidth: 1.2,
          opacity: 0.6,
          duration: 18,
          delay: 2,
          d: 'M0,260 C280,340 520,160 840,250 C1160,340 1400,180 1720,260 C2040,340 2200,190 2400,240',
        },
        {
          id: 3,
          color: 'url(#grad-green)',
          strokeWidth: 1.0,
          opacity: 0.45,
          duration: 26,
          delay: 1,
          d: 'M0,210 C360,120 600,300 960,190 C1320,80 1560,260 1920,170 C2280,80 2360,220 2400,190',
        },
        {
          id: 4,
          color: 'url(#grad-amber)',
          strokeWidth: 0.8,
          opacity: 0.35,
          duration: 30,
          delay: 3,
          d: 'M0,280 C300,220 580,340 900,270 C1220,200 1500,310 1820,250 C2140,190 2300,290 2400,260',
        },
        {
          id: 5,
          color: 'url(#grad-red)',
          strokeWidth: 0.8,
          opacity: 0.25,
          duration: 20,
          delay: 4,
          d: 'M0,190 C340,270 640,150 980,240 C1320,330 1620,160 1960,230 C2300,300 2380,180 2400,210',
        },
      ];
    } else if (variant === 'section') {
      return [
        {
          id: 1,
          color: 'url(#grad-blue)',
          strokeWidth: 1,
          opacity: 0.4,
          duration: 25,
          delay: 0,
          d: 'M0,120 C400,60 800,180 1200,110 C1600,40 2000,160 2400,110',
        },
        {
          id: 2,
          color: 'url(#grad-cyan)',
          strokeWidth: 0.8,
          opacity: 0.3,
          duration: 32,
          delay: 2,
          d: 'M0,140 C350,190 750,70 1150,130 C1550,190 1950,80 2400,130',
        },
      ];
    } else {
      return [
        {
          id: 1,
          color: 'rgba(66, 133, 244, 0.2)',
          strokeWidth: 0.8,
          opacity: 0.2,
          duration: 35,
          delay: 0,
          d: 'M0,100 C600,50 1200,150 1800,90 C2100,60 2300,120 2400,100',
        },
      ];
    }
  }, [variant]);

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle background ambient line grid */}
      <div className="absolute inset-0 tech-grid opacity-30" />

      {/* Radial soft glow behind the waves */}
      {glow && (
        <>
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-gradient-to-tr from-[#4285F4]/10 via-[#38BDF8]/5 to-transparent blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-10 right-1/4 w-[500px] h-[300px] bg-gradient-to-bl from-[#34A853]/10 via-transparent to-transparent blur-[100px] rounded-full pointer-events-none" />
        </>
      )}

      {/* SVG Wave Streams */}
      <svg
        className="absolute w-[200%] h-full top-0 left-0"
        viewBox="0 0 2400 400"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4285F4" stopOpacity="0" />
            <stop offset="30%" stopColor="#4285F4" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="80%" stopColor="#818CF8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-green" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34A853" stopOpacity="0" />
            <stop offset="50%" stopColor="#34A853" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-amber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FBBC04" stopOpacity="0" />
            <stop offset="45%" stopColor="#FBBC04" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FBBC04" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-red" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EA4335" stopOpacity="0" />
            <stop offset="55%" stopColor="#EA4335" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
          </linearGradient>
        </defs>

        {waves.map((wave) => (
          <g key={wave.id}>
            {/* Primary wave path */}
            <motion.path
              d={wave.d}
              stroke={wave.color}
              strokeWidth={wave.strokeWidth}
              strokeLinecap="round"
              fill="none"
              opacity={wave.opacity}
              animate={{
                x: [0, -300, 0],
                y: [0, wave.id % 2 === 0 ? 15 : -15, 0],
              }}
              transition={{
                duration: wave.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: wave.delay,
              }}
            />

            {/* Glowing duplicate stroke with blur for technological bloom */}
            <motion.path
              d={wave.d}
              stroke={wave.color}
              strokeWidth={wave.strokeWidth * 3}
              strokeLinecap="round"
              fill="none"
              opacity={wave.opacity * 0.35}
              className="blur-[2px]"
              animate={{
                x: [0, -300, 0],
                y: [0, wave.id % 2 === 0 ? 15 : -15, 0],
              }}
              transition={{
                duration: wave.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: wave.delay,
              }}
            />
          </g>
        ))}
      </svg>

      {/* Horizontal precision coordinate tick marks */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent flex items-center justify-between px-12">
        <div className="w-1.5 h-1.5 bg-[#4285F4]/40 rotate-45" />
        <div className="w-1.5 h-1.5 bg-[#34A853]/40 rotate-45" />
        <div className="w-1.5 h-1.5 bg-[#FBBC04]/40 rotate-45" />
        <div className="w-1.5 h-1.5 bg-[#EA4335]/40 rotate-45" />
      </div>
    </div>
  );
}
