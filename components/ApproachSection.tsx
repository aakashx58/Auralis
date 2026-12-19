'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Sun } from 'lucide-react';

interface ApproachCard {
  id: string;
  title: string;
  description: string;
  visualType: 'prism-rays' | 'orb' | 'horizon-glass';
}

const APPROACH_CARDS: ApproachCard[] = [
  {
    id: 'understanding',
    title: 'Long-term understanding',
    description:
      'A living system that connects insights, human context, and evolving long-term guidance.',
    visualType: 'prism-rays',
  },
  {
    id: 'expert',
    title: 'Expert-guided decisions',
    description:
      'Combines intelligent analysis with seasoned domain expertise for deeper, trusted guidance.',
    visualType: 'orb',
  },
  {
    id: 'perspective',
    title: 'Balanced perspective',
    description:
      'Surfaces competing signals and quiet trade-offs so every blind spot is clear before you act.',
    visualType: 'horizon-glass',
  },
];

function ApproachVisual({ type }: { type: ApproachCard['visualType'] }) {
  if (type === 'prism-rays') {
    return (
      <div className="relative w-full h-full bg-[#161922] overflow-hidden">
        {/* Warm golden core sunburst */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_12%_48%,rgba(255,220,148,0.96)_0%,rgba(232,126,64,0.75)_24%,rgba(84,116,184,0.45)_52%,rgba(22,25,34,0.95)_85%)]"
        />
        {/* Crisp prismatic angled light dispersion streaks */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70"
          style={{
            background:
              'repeating-conic-gradient(from -10deg at 12% 48%, rgba(255,232,175,0.28) 0deg 5deg, rgba(130,178,245,0.2) 5deg 11deg, rgba(226,108,82,0.18) 11deg 16deg, transparent 16deg 23deg)',
            maskImage:
              'radial-gradient(circle at 12% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0) 92%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent"
        />
      </div>
    );
  }

  if (type === 'orb') {
    return (
      <div className="relative w-full h-full bg-[#14171a] overflow-hidden">
        <Image
          src="/images/card_expert_orb_1797657561471.jpg"
          alt="Hand cradling a luminous refracting glass sphere"
          fill
          sizes="(max-width: 768px) 85vw, 360px"
          referrerPolicy="no-referrer"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#242a34] overflow-hidden">
      <Image
        src="/images/card_understand_patterns_1797657560801.jpg"
        alt="Translucent glass plane catching warm horizon light"
        fill
        sizes="(max-width: 768px) 85vw, 360px"
        referrerPolicy="no-referrer"
        className="object-cover object-top scale-[1.12] transition-transform duration-500 ease-out group-hover:scale-[1.16]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#2d3d57]/35 via-transparent to-[#e8a878]/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent"
      />
    </div>
  );
}

export default function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative w-full bg-white py-20 md:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5c615b] tracking-[0.01em]"
          >
            <Sun className="w-3.5 h-3.5 text-[#5c615b]" strokeWidth={1.75} aria-hidden="true" />
            <span>Intelligence & expertise</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-[#141614] text-balance leading-[1.1] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            <span className="font-medium">Designed to support </span>
            <span className="font-serif italic font-normal text-[1.12em] tracking-[-0.015em]">
              every decision
            </span>
          </motion.h2>

          <p className="mt-4 text-[14.5px] md:text-[15.5px] leading-[1.58] text-[#5e635d] max-w-[54ch] mx-auto">
            An intelligent system that brings together insights, human
            expertise, and long-term understanding — so every decision feels
            clear and confident.
          </p>
        </div>

        {/* 3-Card Editorial Showcase */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {APPROACH_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-[24px] bg-white border border-[#eceee9] overflow-hidden shadow-[0_14px_40px_-24px_rgba(20,22,20,0.14)] hover:shadow-[0_24px_56px_-24px_rgba(20,22,20,0.18)] transition-shadow duration-300 flex flex-col"
            >
              <div className="relative h-[230px] sm:h-[250px] w-full overflow-hidden">
                <ApproachVisual type={card.visualType} />
              </div>
              <div className="px-6 pt-2 pb-7 flex-1 flex flex-col">
                <h3 className="text-[19px] font-medium text-[#141614] tracking-[-0.02em]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#5e635d]">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
