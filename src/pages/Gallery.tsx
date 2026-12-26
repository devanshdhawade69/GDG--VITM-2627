import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, PlusIcon, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import DriftWall, { type DriftWallItem } from '../components/DriftWall';
import { HighlightText } from '../components/HighlightText';
import {
  SectionEyebrow,
  SpectrumDivider,
  WaveformBars,
} from '../components/DesignPrimitives';

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  tag: string;
  orientation: 'vertical' | 'horizontal';
}

const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, src: '/gallery/IMG_8592.JPG', title: 'Lead Guidance', tag: 'Break The Loop', orientation: 'vertical' },
  { id: 2, src: '/gallery/IMG_8630.JPG', title: "Winner's Felicitation", tag: 'Break The Loop', orientation: 'horizontal' },
  { id: 3, src: '/gallery/IMG_8626.JPG', title: 'Ideation', tag: 'Break The Loop', orientation: 'vertical' },
  { id: 4, src: '/gallery/DSC_0133.jpg', title: 'Thanking The Founders', tag: 'AI Workshop', orientation: 'horizontal' },
  { id: 5, src: '/gallery/Screen.png', title: 'Founder Interaction', tag: 'AI Workshop', orientation: 'vertical' },
  { id: 6, src: '/gallery/IMG_6718.jpg', title: 'AI Agent In Making', tag: 'AI Workshop', orientation: 'horizontal' },
  { id: 7, src: '/gallery/IMG_9350.JPG', title: 'Audience Questions', tag: 'GSOC Guidance', orientation: 'vertical' },
  { id: 8, src: '/gallery/IMG_9380.JPG', title: 'The Beginning', tag: 'GSOC Guidance', orientation: 'horizontal' },
  { id: 9, src: '/gallery/IMG_9337.JPG', title: 'Audience Interaction', tag: 'GSOC Guidance', orientation: 'horizontal' },
  { id: 10, src: '/gallery/DSC_0091.jpg', title: 'Hands-On Mentoring', tag: 'AI Workshop', orientation: 'horizontal' },
  { id: 11, src: '/gallery/IMG_9416.JPG', title: 'Team & Community', tag: 'GSOC Guidance', orientation: 'horizontal' },
];

const TAGS = ['All', 'Break The Loop', 'AI Workshop', 'GSOC Guidance'] as const;

export default function Gallery() {
  const [activeTag, setActiveTag] = useState<(typeof TAGS)[number]>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [driftColumns, setDriftColumns] = useState(7);

  useEffect(() => {
    const updateCols = () => {
      const cols = Math.max(5, Math.ceil((window.innerWidth * 1.15) / (200 + 18)));
      setDriftColumns(cols);
    };
    updateCols();
    window.addEventListener('resize', updateCols);
    return () => window.removeEventListener('resize', updateCols);
  }, []);

  const visibleImages = useMemo(
    () =>
      activeTag === 'All'
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter((img) => img.tag === activeTag),
    [activeTag]
  );

  const driftItems = useMemo<DriftWallItem[]>(() => {
    const base = visibleImages.map((img) => ({
      image: img.src,
      title: img.title,
    }));
    if (base.length === 0) return base;
    const minItems = driftColumns * 2;
    if (base.length >= minItems) return base;
    return Array.from({ length: minItems }, (_, i) => base[i % base.length]);
  }, [visibleImages, driftColumns]);

  const handleDriftItemClick = (item: DriftWallItem) => {
    const match = GALLERY_IMAGES.find((img) => img.src === item.image);
    if (match) setSelectedImage(match);
  };

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = visibleImages.findIndex((img) => img.id === selectedImage.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % visibleImages.length
            : (idx - 1 + visibleImages.length) % visibleImages.length;
        setSelectedImage(visibleImages[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage, visibleImages]);

  const stepSelected = (delta: 1 | -1) => {
    if (!selectedImage || visibleImages.length === 0) return;
    const idx = visibleImages.findIndex((img) => img.id === selectedImage.id);
    const nextIdx = (idx + delta + visibleImages.length) % visibleImages.length;
    setSelectedImage(visibleImages[nextIdx]);
  };

  return (
    <PageTransition>
      <section className="relative min-h-screen bg-[#080908] pt-24 pb-8 md:pt-28 md:pb-12 overflow-hidden">
        {/* Background grid & subtle Heatwave aura */}
        <div className="fixed inset-0 bg-grid-pattern opacity-35 pointer-events-none z-0" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="fixed -top-40 right-0 w-[680px] h-[440px] rounded-full opacity-[0.07] blur-[130px] pointer-events-none z-0"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, #4285f4, #34a853 45%, #f9ab00 75%, transparent)',
          }}
        />

        <div className="relative z-10 w-full">
          {/* Editorial Header */}
          <header className="mb-8 px-6 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6">
              <div>
                <SectionEyebrow index="01" label="Memory Archive" className="mb-3" />
                <h1 className="font-space text-[38px] sm:text-[52px] md:text-[66px] font-extrabold tracking-tighter text-white leading-[1.02]">
                  The Memory <HighlightText variant="spectrum">Chunks</HighlightText>
                </h1>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:items-end lg:flex-col">
                <div className="flex items-center gap-4">
                  <WaveformBars barCount={16} spectrum className="h-5 opacity-75" />
                  <span className="text-[10px] font-mono tracking-[0.22em] text-white/40 uppercase tabular-nums">
                    {String(visibleImages.length).padStart(2, '0')} Frames
                  </span>
                </div>

                {/* Filter tabs */}
                <div
                  role="tablist"
                  aria-label="Filter gallery by event"
                  className="flex flex-wrap gap-2"
                >
                  {TAGS.map((tag) => {
                    const active = activeTag === tag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTag(tag)}
                        className={`relative px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] border transition-colors duration-200 ${
                          active
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-[#111211] text-white/55 border-white/10 hover:text-white hover:border-white/25'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <SpectrumDivider intensity="medium" />
          </header>

          {/* Full-Bleed 3D Interactive DriftWall Photo Wall */}
          <div className="relative w-full border-y border-white/[0.08] bg-[#0b0b0c]">
            <div className="pointer-events-none absolute top-4 left-6 right-6 md:left-10 md:right-10 z-20 flex items-center justify-between">
              <span className="hidden sm:inline-block text-[10px] font-mono tracking-[0.2em] text-white/35 uppercase">
                Hover to Inspect &bull; Click to Expand
              </span>
            </div>

            <div className="overflow-hidden h-[560px] md:h-[620px]">
              <DriftWall
                items={driftItems}
                columns={driftColumns}
                tileWidth={200}
                tileHeight={132}
                gap={18}
                tilt={16}
                turn={-14}
                perspective={1200}
                depth={120}
                speed={42}
                direction="up"
                variance={0.45}
                parallax={0.6}
                lift={64}
                fade={0.35}
                dim={0.55}
                overlayColor="#0b0b0c"
                radius={14}
                roll={0}
                pauseOnHover={false}
                grayscale={false}
                onItemClick={handleDriftItemClick}
              />
            </div>

            <SpectrumDivider className="relative z-20" />
          </div>
        </div>

        {/* Architectural Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedImage(null)}
              role="dialog"
              aria-modal="true"
              aria-label={selectedImage.title}
              className="fixed inset-0 z-[150] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl border border-white/15 bg-[#0d0e0d] p-4 sm:p-6"
              >
                <PlusIcon
                  className="-left-[9px] -top-[9px] pointer-events-none absolute size-[17px] text-white/40"
                  strokeWidth={1}
                  aria-hidden="true"
                />
                <PlusIcon
                  className="-right-[9px] -bottom-[9px] pointer-events-none absolute size-[17px] text-white/40"
                  strokeWidth={1}
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-white/45 uppercase">
                      {String(selectedImage.id).padStart(2, '0')} // {selectedImage.tag}
                    </span>
                    <span className="hidden sm:inline font-space font-bold text-white text-base">
                      {selectedImage.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepSelected(-1)}
                      aria-label="Previous image"
                      className="w-8 h-8 border border-white/15 bg-[#111211] flex items-center justify-center text-white/70 hover:text-white hover:border-white/35 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSelected(1)}
                      aria-label="Next image"
                      className="w-8 h-8 border border-white/15 bg-[#111211] flex items-center justify-center text-white/70 hover:text-white hover:border-white/35 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedImage(null)}
                      aria-label="Close lightbox"
                      className="w-8 h-8 border border-white/15 bg-white text-black flex items-center justify-center hover:bg-[#111211] hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative w-full max-h-[70vh] flex items-center justify-center bg-[#080908] overflow-hidden">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.title}
                    className="max-h-[70vh] w-auto object-contain"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </PageTransition>
  );
}
