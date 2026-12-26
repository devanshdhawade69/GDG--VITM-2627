import { useState, useEffect } from "react";
import { motion } from "motion/react";
import TechText from "./TechText";
import ModelViewer from "./ModelViewer";
import Heatwave from "./Heatwave";
import { HighlightText } from "./HighlightText";

const WAVE_BARS = Array.from({ length: 24 }, (_, i) => {
  const t = i / 23;
  const envelope = Math.sin(Math.PI * t);
  const ripple = 0.55 + 0.45 * Math.sin(t * Math.PI * 5);
  return 0.22 + 0.78 * envelope * ripple;
});

function SubtleWaveform({ direction, className = "" }: { direction: "left" | "right"; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.9 }}
      aria-hidden="true"
      className={`hidden sm:flex items-center gap-[5px] h-6 md:h-7 w-full overflow-hidden pointer-events-none ${direction === "right" ? "justify-center md:justify-end" : "justify-center md:justify-start"} ${className}`}
    >
      {WAVE_BARS.map((ratio, i) => {
        const phaseIndex = direction === "left" ? WAVE_BARS.length - 1 - i : i;
        return (
          <motion.span
            key={i}
            className="w-[2px] rounded-full bg-white/45 origin-center shrink-0"
            style={{ height: `${Math.round(ratio * 100)}%` }}
            animate={{
              scaleY: [0.45, 1, 0.45],
              opacity: [0.18, 0.55, 0.18],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: phaseIndex * 0.055,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </motion.div>
  );
}

export default function Hero() {
  const [webcamReady, setWebcamReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setWebcamReady(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black pt-20 sm:pt-24 md:pt-28">
      {/* Heatwave background */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Heatwave colors={["#4285f4", "#34a853", "#f9ab00", "#ea4335"]} source="bottom" spacing={0.95} spread={1} heat={1} speed={1} mouseInteraction clickWave tilt={0} stretch={1} sharpness={1} fill={0.3} haze={0.25} shimmer={0} grain={0.25} fade={0} opacity={1} intro mouseStrength={1} />
      </div>

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none z-[1]" />

      <div id="hero-content" className="relative z-10 w-full flex flex-col items-center justify-center flex-1 py-6 sm:py-10 -mt-4 sm:-mt-6 md:-mt-8">
        {/* Main Content */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-8 md:px-12 flex flex-col items-center">
          {/* Top Heading */}
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-[20px] sm:text-[26px] md:text-[32px] lg:text-[38px] font-medium text-white tracking-tight mb-6 sm:mb-8 md:mb-10 text-center font-space">
            Google Developers Group - LIVE
          </motion.h2>

          {/* Three columns */}
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
            {/* LEFT: ON / CAMPUS + waveform below */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center md:items-start w-full md:w-[28%]">
              <h1 className="font-black leading-[0.88] tracking-tighter text-white text-center md:text-left font-space" style={{ fontSize: "clamp(48px, 5.5vw, 82px)" }}>
                <TechText text="ON" fontWeight={600} fontSize={150} reveal="letter" dashLength={4} dashGap={2} specks={15} intro="none" introDuration={2} clickKick guides={false} fontFamily="" letterSpacing={-0.05} accentColor="currentColor" reach={200} softness={0.7} lineStyle="dashed" strokeWidth={1.5} speed={1} bounce={0.4} selection labels color="currentColor" align="center" draggable sweep />

                <TechText text="CAMPUS" fontWeight={600} fontSize={150} reveal="letter" dashLength={4} dashGap={2} specks={15} intro="none" introDuration={2} clickKick guides={false} fontFamily="" letterSpacing={-0.05} accentColor="currentColor" reach={200} softness={0.7} lineStyle="dashed" strokeWidth={1.5} speed={1} bounce={0.4} selection labels color="currentColor" align="center" draggable sweep />
              </h1>

              <SubtleWaveform direction="left" />
            </motion.div>

            {/* CENTER: Empty area for layout balance */}
            <div className="w-full md:w-[40%] flex justify-center min-h-[clamp(200px,26vw,300px)]">
              <ModelViewer url="gdg_logo_3d.glb" width={500} height={500} environment="studio" autoRotate environmentIntensity={1} exposure={1} intro="rise" autoRotateSpeed={0.4} autoRotateDelay={2} dragRotate turntable={false} zoom hoverTilt={0.15} float={0.3} shadow shadowOpacity={0.45} fit={0.8} offsetX={0} offsetY={0} startAngle={-35} tilt={12} resetOnDoubleClick />
            </div>

            {/* RIGHT: waveform above + VIT / MUMBAI */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center md:items-end w-full md:w-[28%]">
              <h1 className="font-black leading-[0.88] tracking-tighter text-white text-center md:text-right font-space" style={{ fontSize: "clamp(48px, 5.5vw, 82px)" }}>
                <TechText text="VIT," fontWeight={600} fontSize={150} reveal="letter" dashLength={4} dashGap={2} specks={15} intro="none" introDuration={2} clickKick guides={false} fontFamily="" letterSpacing={-0.05} accentColor="currentColor" reach={200} softness={0.7} lineStyle="dashed" strokeWidth={1.5} speed={1} bounce={0.4} selection labels color="currentColor" align="center" draggable sweep />

                <TechText text="MUMBAI" fontWeight={600} fontSize={150} reveal="letter" dashLength={4} dashGap={2} specks={15} intro="none" introDuration={2} clickKick guides={false} fontFamily="" letterSpacing={-0.05} accentColor="currentColor" reach={200} softness={0.7} lineStyle="dashed" strokeWidth={1.5} speed={1} bounce={0.4} selection labels color="currentColor" align="center" draggable sweep />
              </h1>
              <SubtleWaveform direction="right" />
            </motion.div>
          </div>

          {/* Footer Text */}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-10 sm:mt-12 md:mt-14 text-center text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] font-medium text-white/75 max-w-[520px] leading-relaxed">
            Advancing a culture of <HighlightText>innovation</HighlightText> at VIT Mumbai by developing <HighlightText variant="yellow">scalable</HighlightText>, technology-driven solutions that create measurable societal and industry <HighlightText variant="pink">impact</HighlightText>.
          </motion.p>
        </div>
      </div>
    </div>
  );
}
