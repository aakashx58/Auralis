'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X, Triangle, Globe } from 'lucide-react';

interface NavbarHeroProps {
  onOpenSignup: (plan?: 'Standard' | 'Pro') => void;
}

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Approach', href: '#approach' },
  { label: 'Pricing', href: '#pricing' },
];

export default function NavbarHero({ onOpenSignup }: NavbarHeroProps) {
  const [scrolled, setScrolled] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const hero = document.getElementById('top');
      const heroHeight = hero ? hero.offsetHeight : 760;
      const footer = document.querySelector('footer');
      const footerRect = footer ? footer.getBoundingClientRect() : null;
      const overFooter = footerRect ? footerRect.top < 72 : false;
      setOverLight(y > heroHeight - 96 && !overFooter);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative w-full min-h-[680px] h-[100svh] max-h-[960px] flex flex-col justify-between overflow-hidden bg-[#2b3440]"
    >
      {/* Full-bleed atmospheric twilight meadow & glass partition photograph */}
      <Image
        src="/images/hero_twilight_horizon_1797657560182.jpg"
        alt="Solitary figure standing beside a vertical glass mirror in a calm twilight meadow"
        fill
        priority
        sizes="100vw"
        referrerPolicy="no-referrer"
        className="object-cover object-center scale-[1.01]"
      />

      {/* Measured contrast scrims so top nav and centered white typography pass WCAG AA clearly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1e2632]/75 via-[#253040]/30 to-[#1a1814]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_26%,rgba(30,38,50,0.42)_0%,transparent_62%)]"
      />

      {/* Fixed 3-Zone Top Navigation Bar: transparent with feathered fade blur on scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-[padding] duration-300 ${
          scrolled ? 'py-3.5' : 'py-5'
        }`}
      >
        {/* Masked transparent blur fade layer (no hard bar edge or border) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[112px] backdrop-blur-md transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          } ${
            overLight
              ? 'bg-gradient-to-b from-white/55 via-white/20 to-transparent'
              : 'bg-gradient-to-b from-black/22 via-black/8 to-transparent'
          }`}
          style={{
            maskImage:
              'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.82) 48%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.82) 48%, transparent 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex items-center gap-2 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 rounded-sm transition-colors duration-300 ${
              overLight
                ? 'text-[#141614] focus-visible:ring-[#141614]/40'
                : 'text-white focus-visible:ring-white/60'
            }`}
          >
            <Triangle
              className={`w-4 h-4 transition-all duration-300 group-hover:scale-105 ${
                overLight
                  ? 'fill-[#141614] text-[#141614]'
                  : 'fill-white text-white'
              }`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="text-[19px] font-medium tracking-[-0.025em]">
              auralis
            </span>
          </a>

          {/* Zone 2: 4 concise single-line nav links in subtle glass container */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:flex items-center gap-7 px-6 py-2 rounded-full backdrop-blur-md transition-all duration-300 ${
              overLight
                ? 'bg-white/55 border border-[#141614]/10'
                : 'bg-white/10 border border-white/15'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline underline-offset-4 ${
                  overLight
                    ? 'text-[#141614]/75 hover:text-[#141614]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenSignup()}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full text-[13px] font-medium backdrop-blur-md transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
                overLight
                  ? 'text-[#141614] bg-[#141614]/6 hover:bg-[#141614]/12 border border-[#141614]/15 focus-visible:ring-[#141614]/40'
                  : 'text-white bg-white/10 hover:bg-white/20 border border-white/20 focus-visible:ring-white/70'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                overLight
                  ? 'bg-[#141614]/6 hover:bg-[#141614]/12 border border-[#141614]/15 text-[#141614]'
                  : 'bg-white/10 hover:bg-white/20 border border-white/20 text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mx-4 mt-3 p-4 rounded-2xl bg-[#161a20]/95 backdrop-blur-xl border border-white/15 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-4 py-3 rounded-xl text-[15px] font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 mt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSignup();
                  }}
                  className="w-full py-3 rounded-full bg-white text-[#141614] text-[14px] font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Top spacer for header clearance */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Center Hero Headline & CTA */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-8 md:pt-12 lg:pt-14 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          <h1
            className="text-white text-balance leading-[1.06] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
          >
            <span className="block font-medium">Understand where you are</span>
            <span className="block font-serif italic font-normal text-[1.08em] tracking-[-0.015em] text-white/95 mt-0.5">
              Analyze, reflect, and move forward
            </span>
          </h1>

          <p className="mt-5 max-w-[44ch] text-[15px] md:text-[16px] leading-[1.58] text-white/85 font-normal">
            Auralis is an AI copilot that transforms complex data into clear,
            actionable insights for modern teams.
          </p>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onOpenSignup()}
            className="mt-7 group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-white text-[#141614] text-[14px] font-semibold shadow-[0_12px_36px_rgba(0,0,0,0.22)] hover:bg-[#f7f7f5] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#253040]"
          >
            <span>Start your practice</span>
            <span className="w-9 h-9 rounded-full bg-[#141614] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom edge subtle cues */}
      <div className="relative z-10 w-full mx-auto max-w-[1320px] px-6 md:px-10 pb-6 md:pb-8 flex items-center justify-between text-white/75">
        <a
          href="#how-it-works"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#how-it-works');
          }}
          className="text-[12px] tracking-[0.01em] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          (Scroll to explore)
        </a>

        <div
          className="flex items-center gap-1.5 text-white/70"
          aria-hidden="true"
        >
          <Globe className="w-4 h-4 stroke-[1.35]" />
          <span className="text-[12px] font-medium tracking-[-0.01em]">Global workspaces</span>
        </div>
      </div>
    </section>
  );
}
