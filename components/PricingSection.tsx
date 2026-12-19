'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (plan: 'Standard' | 'Pro') => void;
}

const PLANS: {
  id: 'Standard' | 'Pro';
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  description: string;
  features: string[];
  buttonVariant: 'light' | 'dark';
}[] = [
  {
    id: 'Standard',
    name: 'Standard',
    monthlyPrice: '29.00',
    annualPrice: '24.00',
    description: 'For individuals and small teams bringing calm clarity to weekly decisions.',
    features: [
      'AI-powered insights',
      'Smart summaries',
      'Context understanding',
      'Secure workspace',
      'Basic integrations',
    ],
    buttonVariant: 'light',
  },
  {
    id: 'Pro',
    name: 'Pro',
    monthlyPrice: '79.00',
    annualPrice: '65.00',
    description: 'For growing teams running deep synthesis, custom workflows, and shared context.',
    features: [
      'Everything in Standard',
      'Advanced AI reasoning',
      'Custom workflows',
      'Team collaboration',
      'Priority processing',
    ],
    buttonVariant: 'dark',
  },
];

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  return (
    <>
      <section
        id="pricing"
        className="relative w-full pt-20 md:pt-28 pb-28 md:pb-36 overflow-hidden bg-[#1e261d]"
      >
        {/* Full-bleed misty green hillside landscape fading cleanly from white top */}
        <Image
          src="/images/hills_misty_backdrop_1797657558915.jpg"
          alt="Rolling misty green hills under soft morning fog"
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-white/92 via-[32%] to-[#171f15]/48"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121712]/70 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 md:px-10">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#141614] text-balance leading-[1.1] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              <span className="font-medium">Pricing that </span>
              <span className="font-serif italic font-normal text-[1.12em] tracking-[-0.015em]">
                scales with you
              </span>
            </motion.h2>
            <p className="mt-3 text-[14.5px] md:text-[15px] text-[#4e544d]">
              Simple, transparent plans for every stage.
            </p>

            {/* Interactive Monthly / Annual segmented toggle */}
            <div className="mt-7 inline-flex items-center p-1 rounded-full bg-[#141614]/6 backdrop-blur-sm border border-[#141614]/8">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  billing === 'monthly'
                    ? 'bg-white text-[#141614] shadow-sm'
                    : 'text-[#4e544d] hover:text-[#141614]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  billing === 'annual'
                    ? 'bg-white text-[#141614] shadow-sm'
                    : 'text-[#4e544d] hover:text-[#141614]'
                }`}
              >
                Annual <span className="text-[#4a6230] font-normal ml-1">−17%</span>
              </button>
            </div>
          </div>

          {/* Translucent Glassmorphic Pricing Cards floating over the valley */}
          <div className="mt-12 md:mt-14 max-w-[780px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7 items-stretch">
            {PLANS.map((plan, index) => {
              const price = billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
              const isDarkBtn = plan.buttonVariant === 'dark';

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between rounded-[26px] p-7 sm:p-8 bg-white/68 backdrop-blur-xl border border-white/75 shadow-[0_26px_64px_-22px_rgba(14,20,12,0.32)]"
                >
                  <div>
                    <div className="text-[13px] font-medium text-[#3b413a]">
                      {plan.name}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[40px] sm:text-[44px] font-normal tracking-[-0.03em] text-[#141614] leading-none tabular-nums">
                        ${price}
                      </span>
                      <span className="text-[13px] text-[#555c54]">/month</span>
                    </div>

                    <p className="mt-3 text-[13px] leading-[1.5] text-[#4b514a]">
                      {plan.description}
                    </p>

                    <div className="my-6 h-px bg-[#141614]/10" />

                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-[13.5px] text-[#222721]"
                        >
                          <Check
                            className="w-4 h-4 text-[#4a5743] shrink-0"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`mt-8 group w-full inline-flex items-center justify-between pl-6 pr-2 py-2 rounded-full text-[13.5px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141614] focus-visible:ring-offset-2 ${
                      isDarkBtn
                        ? 'bg-[#141614] text-white hover:bg-[#232722]'
                        : 'bg-white text-[#141614] shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:bg-[#f6f7f5]'
                    }`}
                  >
                    <span>Get Started</span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isDarkBtn
                          ? 'bg-white text-[#141614]'
                          : 'bg-[#141614] text-white'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sleek Dark Conversion Banner */}
      <section className="relative w-full bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[28px] bg-[#161916] px-7 sm:px-12 md:px-16 py-12 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
          >
            {/* Subtle warm-olive atmospheric glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(196,214,96,0.14)_0%,transparent_70%)]"
            />
            <div className="relative z-10 max-w-xl">
              <h2
                className="text-white leading-[1.1] tracking-[-0.03em] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                <span className="font-medium">Build smarter </span>
                <span className="font-serif italic font-normal text-[1.12em]">
                  workflows with AI
                </span>
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.55] text-white/75">
                Turn complex signals into clear decisions with Auralis. Start
                your workspace in under two minutes.
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <button
                type="button"
                onClick={() => onSelectPlan('Pro')}
                className="group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-white text-[#141614] text-[14px] font-semibold hover:bg-[#f2f4ef] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#161916]"
              >
                <span>Start your practice</span>
                <span className="w-9 h-9 rounded-full bg-[#141614] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
