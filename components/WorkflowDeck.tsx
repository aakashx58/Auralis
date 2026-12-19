'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt: string;
  artStyle: 'doorway' | 'photo' | 'embers';
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'act',
    title: 'Act with confidence',
    description: 'Turn insights into decisions instantly.',
    imageAlt: 'Warm vertical beam of light emerging from an architectural doorway in darkness',
    artStyle: 'doorway',
  },
  {
    id: 'reason',
    title: 'Reason & explain',
    description: 'Clear summaries with transparent reasoning.',
    image: '/images/card_reason_eye_1797657560666.jpg',
    imageAlt: 'Close-up editorial photograph of a serene eye illuminated by warm amber light',
    artStyle: 'photo',
  },
  {
    id: 'gather',
    title: 'Gather context',
    description: 'Connect your data, tools, and workflows in one place.',
    image: '/images/card_gather_context_1797657558914.jpg',
    imageAlt: 'Two silhouetted hands reaching together in warm sunrise light',
    artStyle: 'photo',
  },
  {
    id: 'patterns',
    title: 'Understand patterns',
    description: 'Analyzes signals, trends, and relationships.',
    image: '/images/card_understand_patterns_1797657560801.jpg',
    imageAlt: 'Hands holding a glowing square glass panel against a dusk sky',
    artStyle: 'photo',
  },
  {
    id: 'recommend',
    title: 'Recommend actions',
    description: 'Prioritized, actionable next steps tailored to you.',
    imageAlt: 'Warm amber light glowing softly inside dark shadow rays',
    artStyle: 'embers',
  },
];

function CardVisual({ step }: { step: WorkflowStep }) {
  if (step.artStyle === 'doorway') {
    return (
      <div className="relative w-full h-full bg-[#120e0b] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_38%_85%_at_50%_58%,rgba(255,168,76,0.92)_0%,rgba(196,92,28,0.45)_38%,rgba(18,14,11,0)_76%)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-[16%] w-[14%] h-[68%] bg-gradient-to-b from-[#fff1cc] via-[#f6a145] to-[#b84c14] opacity-95 blur-[2px] rounded-t-sm"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[68%] h-[28%] bg-gradient-to-t from-[#f2a14d]/55 via-[#a64b19]/25 to-transparent blur-md"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 bottom-[20%] w-2.5 h-10 bg-[#120d0a] rounded-full opacity-90"
        />
      </div>
    );
  }

  if (step.artStyle === 'embers') {
    return (
      <div className="relative w-full h-full bg-[#110c09] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_48%_60%,rgba(255,134,51,0.95)_0%,rgba(198,66,22,0.58)_28%,rgba(42,16,8,0.22)_60%,rgba(14,10,8,1)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-8 top-4 w-[70%] h-[90%] rotate-12 bg-gradient-to-l from-[#ffaa5c]/22 via-transparent to-transparent blur-xl"
        />
        <div
          aria-hidden="true"
          className="absolute left-[38%] top-[52%] w-[24%] h-[24%] rounded-full bg-[#ffd699]/80 blur-xl"
        />
      </div>
    );
  }

  return (
    <Image
      src={step.image!}
      alt={step.imageAlt}
      fill
      sizes="(max-width: 768px) 80vw, 280px"
      referrerPolicy="no-referrer"
      className="object-cover object-center transition-transform duration-500 ease-out"
    />
  );
}

export default function WorkflowDeck() {
  const [activeIndex, setActiveIndex] = useState(2);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? WORKFLOW_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === WORKFLOW_STEPS.length - 1 ? 0 : prev + 1));
  };

  const scrollToFeatures = () => {
    const el = document.querySelector('#features');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="how-it-works"
      className="relative w-full bg-white py-24 md:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 text-center">
        {/* Quiet unboxed kicker */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5c615b] tracking-[0.01em]"
        >
          <Plus className="w-3.5 h-3.5 text-[#5c615b]" strokeWidth={1.75} aria-hidden="true" />
          <span>How Auralis works</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-[#141614] text-balance leading-[1.1] tracking-[-0.03em]"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 3.15rem)' }}
        >
          <span className="font-medium">From information to insight —</span>
          <br />
          <span className="font-serif italic font-normal text-[1.12em] tracking-[-0.015em]">
            effortlessly
          </span>
        </motion.h2>
      </div>

      {/* Fanned 5-card interactive arc */}
      <div className="relative mt-14 md:mt-20 w-full max-w-[1280px] mx-auto px-4">
        <div
          className="relative flex items-center justify-center h-[390px] sm:h-[420px] md:h-[440px]"
          style={{ perspective: 1400 }}
        >
          {WORKFLOW_STEPS.map((step, index) => {
            const rawOffset = index - activeIndex;
            const total = WORKFLOW_STEPS.length;
            let offset = rawOffset;
            if (offset > Math.floor(total / 2)) offset -= total;
            if (offset < -Math.floor(total / 2)) offset += total;

            const absOffset = Math.abs(offset);
            const isActive = offset === 0;

            const translateX = offset * 195;
            const translateY = absOffset === 0 ? -10 : absOffset === 1 ? 16 : 48;
            const rotateDeg = offset * 6.2;
            const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.91 : 0.81;
            const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.95 : 0.78;
            const zIndex = 30 - absOffset * 10;

            return (
              <motion.button
                key={step.id}
                type="button"
                aria-label={`View step: ${step.title}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                initial={false}
                animate={{
                  x: translateX,
                  y: translateY,
                  rotate: rotateDeg,
                  scale,
                  opacity,
                }}
                whileHover={
                  isActive
                    ? { y: -14 }
                    : { scale: scale + 0.025, opacity: 1 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{ zIndex }}
                className={`group absolute w-[228px] sm:w-[248px] md:w-[262px] rounded-[22px] bg-white overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141614] focus-visible:ring-offset-4 ${
                  isActive
                    ? 'shadow-[0_28px_70px_-18px_rgba(20,22,20,0.22),0_0_0_1px_rgba(20,22,20,0.06)]'
                    : 'shadow-[0_18px_45px_-20px_rgba(20,22,20,0.16),0_0_0_1px_rgba(20,22,20,0.05)]'
                }`}
              >
                <div className="relative w-full h-[215px] sm:h-[235px] overflow-hidden bg-[#181917]">
                  <CardVisual step={step} />
                  {/* Smooth dissolve into white card body */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/75 to-transparent"
                  />
                </div>
                <div className="px-5 pt-2 pb-6 bg-white">
                  <h3 className="text-[18px] leading-[1.2] text-[#141614] font-serif italic font-medium tracking-[-0.01em]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#5e635d] line-clamp-2">
                    {step.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Accessible subtle step controls & indicator */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous workflow step"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#e3e5e1] text-[#141614] hover:bg-[#f4f5f3] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[12px] font-medium text-[#5c615b] tabular-nums min-w-[44px] text-center">
            {activeIndex + 1} / {WORKFLOW_STEPS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next workflow step"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#e3e5e1] text-[#141614] hover:bg-[#f4f5f3] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Section dark primary CTA */}
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={scrollToFeatures}
            className="group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-[#141614] text-white text-[13.5px] font-medium hover:bg-[#232623] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141614] focus-visible:ring-offset-2"
          >
            <span>See how it works</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#141614] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
