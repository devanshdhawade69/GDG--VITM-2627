import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlusIcon } from 'lucide-react';
import {
  BlueprintCorners,
  GDG_SPECTRUM,
  SectionEyebrow,
  SpectrumDivider,
} from './DesignPrimitives';

const faqs = [
  {
    q: 'What is GDG VIT Mumbai and who can join?',
    a: 'GDG VIT Mumbai is a student-run Google Developer Group on campus at Vidyalankar Institute of Technology. Any student passionate about technology, design, or development is welcome to join regardless of year or branch.',
  },
  {
    q: 'How do I become a member of GDG VITM?',
    a: "You can apply through our website by clicking 'Join Us'. We review applications on a rolling basis and reach out to shortlisted candidates for a brief onboarding session.",
  },
  {
    q: 'What kind of events does GDG VITM organise?',
    a: 'We run hackathons, DevFests, study jams, workshops on Google technologies (Flutter, Firebase, Cloud, ML etc.), speaker sessions, and collaborative build sprints throughout the year.',
  },
  {
    q: 'Do I need prior coding experience to participate?',
    a: 'Not at all! We welcome beginners and experts alike. Our events are designed to be inclusive, with beginner tracks and hands-on mentoring from experienced members.',
  },
  {
    q: 'How can companies partner with or sponsor GDG VITM?',
    a: 'Reach out to us via the Contact page or email our core team directly. We offer various sponsorship tiers that give your brand exposure across our events and digital channels.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative w-full bg-[#0d0e0d] py-[96px] md:py-[144px] overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-[920px] mx-auto px-6 md:px-[60px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14 md:mb-16"
        >
          <SectionEyebrow index="06" label="Knowledge Base" align="center" className="mb-5" />
          <h2 className="font-space text-[36px] sm:text-[48px] md:text-[58px] font-bold tracking-tighter text-white leading-[1.08]">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const accent = GDG_SPECTRUM[i % GDG_SPECTRUM.length];
            const indexLabel = String(i + 1).padStart(2, '0');

            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative border transition-colors duration-300 ${
                  isOpen
                    ? 'border-white/25 bg-[#141514]'
                    : 'border-white/[0.08] bg-[#0d0e0d] hover:border-white/20 hover:bg-[#111211]'
                }`}
              >
                {/* Left spectrum rail when active or hovered */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] transition-transform duration-300 origin-top ${
                    isOpen ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
                  }`}
                  style={{ backgroundColor: accent }}
                />

                <BlueprintCorners active={isOpen} />

                <button
                  id={`faq-question-${i}`}
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="w-full flex items-center justify-between px-6 py-6 md:px-8 md:py-7 text-left gap-5"
                >
                  <div className="flex items-baseline gap-4 md:gap-5">
                    <span className="text-[11px] font-mono tracking-[0.2em] text-white/30 shrink-0">
                      {indexLabel}
                    </span>
                    <span
                      className={`font-space text-[16px] md:text-[19px] font-bold tracking-tight leading-snug transition-colors duration-300 ${
                        isOpen ? 'text-white' : 'text-white/80 group-hover:text-white'
                      }`}
                    >
                      {f.q}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex-shrink-0 w-9 h-9 flex items-center justify-center border transition-colors duration-300 ${
                      isOpen
                        ? 'bg-white text-black border-white'
                        : 'border-white/15 text-white/50 group-hover:border-white/35 group-hover:text-white'
                    }`}
                  >
                    <PlusIcon className="w-4 h-4" strokeWidth={1.75} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-7 md:px-8 md:pb-8 pl-14 md:pl-[72px]">
                        <SpectrumDivider className="mb-5 opacity-40" />
                        <p className="text-[15px] md:text-[16px] text-white/60 leading-relaxed font-medium max-w-[680px]">
                          {f.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
