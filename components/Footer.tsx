'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Triangle,
  Twitter,
} from 'lucide-react';

interface FooterProps {
  onOpenSignup: (plan?: 'Standard' | 'Pro') => void;
}

const NAVIGATE_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Approach', href: '#approach' },
  { label: 'Pricing', href: '#pricing' },
];

const COMPANY_LINKS = ['About', 'Careers', 'Press', 'Partners'];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'X (Twitter)', href: 'https://x.com', icon: Twitter },
];

function BotanicalMeadowPattern() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[360px] md:h-[400px] opacity-[0.13]"
    >
      {/* Far-left wheat / reed stem */}
      <g stroke="#d8e4d4" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M98 420 C96 355, 86 290, 74 228" />
        <path d="M88 338 C64 320, 48 298, 42 274 C64 282, 78 302, 88 338Z" />
        <path d="M93 360 C116 340, 132 318, 136 294 C114 304, 100 324, 93 360Z" />
        <path d="M74 228 C66 210, 62 192, 65 178" />
        <path d="M72 218 L61 206 M75 212 L84 198 M69 200 L59 189 M71 194 L80 182" />
      </g>

      {/* Left dandelion / radial bloom 1 */}
      <g stroke="#d8e4d4" strokeWidth="1.1" strokeLinecap="round">
        <path d="M276 420 C272 340, 266 276, 262 186" />
        <path d="M270 322 C240 304, 224 282, 222 260 C244 270, 260 288, 270 322Z" />
        <path d="M274 352 C300 330, 318 310, 326 284 C302 294, 286 314, 274 352Z" />
        <circle cx="262" cy="176" r="21" />
        <path d="M262 155 L262 197 M241 176 L283 176 M247 161 L277 191 M247 191 L277 161" />
      </g>

      {/* Left-center tall radial bloom 2 */}
      <g stroke="#d8e4d4" strokeWidth="1.15" strokeLinecap="round">
        <path d="M438 420 C432 325, 424 242, 412 132" />
        <path d="M428 286 C394 266, 376 238, 374 214 C400 226, 418 250, 428 286Z" />
        <path d="M434 326 C462 302, 480 278, 486 250 C460 264, 444 288, 434 326Z" />
        <circle cx="410" cy="120" r="24" />
        <path d="M410 96 L410 144 M386 120 L434 120 M393 103 L427 137 M393 137 L427 103 M400 98 L420 142 M388 110 L432 130" />
      </g>

      {/* Center delicate bud stem */}
      <g stroke="#d8e4d4" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M624 420 C622 330, 616 240, 608 128" />
        <path d="M618 296 C590 280, 578 260, 578 238 C598 250, 612 268, 618 296Z" />
        <path d="M622 346 C648 328, 660 308, 662 284 C642 296, 628 314, 622 346Z" />
        <path d="M608 128 C598 116, 598 92, 608 78 C618 92, 618 116, 608 128Z" />
      </g>

      {/* Center-right open petal flower */}
      <g stroke="#d8e4d4" strokeWidth="1.15" strokeLinecap="round">
        <path d="M726 420 C724 316, 718 222, 704 114" />
        <path d="M718 264 C746 244, 764 218, 768 190 C742 204, 728 228, 718 264Z" />
        <path d="M722 322 C694 300, 680 274, 680 248 C702 262, 714 286, 722 322Z" />
        <circle cx="702" cy="96" r="7" />
        <ellipse cx="702" cy="76" rx="7" ry="13" />
        <ellipse cx="720" cy="86" rx="7" ry="13" transform="rotate(60 720 86)" />
        <ellipse cx="720" cy="106" rx="7" ry="13" transform="rotate(120 720 106)" />
        <ellipse cx="702" cy="116" rx="7" ry="13" />
        <ellipse cx="684" cy="106" rx="7" ry="13" transform="rotate(60 684 106)" />
        <ellipse cx="684" cy="86" rx="7" ry="13" transform="rotate(120 684 86)" />
      </g>

      {/* Right-center dandelion bloom */}
      <g stroke="#d8e4d4" strokeWidth="1.1" strokeLinecap="round">
        <path d="M904 420 C898 340, 896 270, 902 192" />
        <path d="M898 312 C870 296, 856 276, 854 252 C876 264, 890 284, 898 312Z" />
        <circle cx="904" cy="176" r="20" />
        <path d="M904 156 L904 196 M884 176 L924 176 M890 162 L918 190 M890 190 L918 162" />
      </g>

      {/* Twin-head stem */}
      <g stroke="#d8e4d4" strokeWidth="1.1" strokeLinecap="round">
        <path d="M1116 420 C1108 352, 1094 294, 1072 238" />
        <path d="M1104 342 C1118 290, 1126 244, 1122 196" />
        <path d="M1110 348 C1082 328, 1066 306, 1064 282 C1086 294, 1102 316, 1110 348Z" />
        <circle cx="1066" cy="222" r="19" />
        <path d="M1066 203 L1066 241 M1047 222 L1085 222 M1053 209 L1079 235 M1053 235 L1079 209" />
        <circle cx="1120" cy="180" r="16" />
        <path d="M1120 164 L1120 196 M1104 180 L1136 180 M1109 169 L1131 191 M1109 191 L1131 169" />
      </g>

      {/* Far-right tall meadow bloom */}
      <g stroke="#d8e4d4" strokeWidth="1.15" strokeLinecap="round">
        <path d="M1324 420 C1316 334, 1320 250, 1336 142" />
        <path d="M1322 296 C1292 276, 1276 250, 1274 226 C1298 238, 1314 262, 1322 296Z" />
        <path d="M1320 344 C1348 320, 1364 294, 1368 268 C1344 282, 1330 306, 1320 344Z" />
        <circle cx="1339" cy="120" r="26" />
        <path d="M1339 94 L1339 146 M1313 120 L1365 120 M1321 102 L1357 138 M1321 138 L1357 102 M1329 96 L1349 144 M1315 110 L1363 130" />
      </g>
    </svg>
  );
}

export default function Footer({ onOpenSignup }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [legalNotice, setLegalNotice] = useState<'privacy' | 'terms' | null>(
    null
  );

  const scrollTo = (href: string) => {
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <footer className="relative w-full bg-[#09120d] text-white overflow-hidden">
      {/* Subtle darkened forest-meadow landscape texture at top */}
      <Image
        src="/images/hills_misty_backdrop_1797657558915.jpg"
        alt=""
        fill
        sizes="100vw"
        referrerPolicy="no-referrer"
        className="object-cover object-bottom opacity-[0.22] saturate-[0.85] brightness-[0.65]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b1710]/72 via-[#09120d]/90 to-[#050b07]"
      />

      {/* Delicate botanical meadow line-art stems rising from the base */}
      <BotanicalMeadowPattern />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-12 pt-16 md:pt-20 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left Column: Brand wordmark + quiet invitation + underline email signup */}
          <div className="lg:col-span-5 max-w-[360px]">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#top');
              }}
              className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
            >
              <Triangle
                className="w-5 h-5 fill-white text-white"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span className="text-[22px] font-medium tracking-[-0.025em]">
                auralis
              </span>
            </a>

            <p className="mt-6 text-[14.5px] leading-[1.6] text-white/65 max-w-[29ch]">
              Join our community for clear insights and thoughtful guidance.
            </p>

            {/* Underline newsletter input with circular white arrow button */}
            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-7"
              aria-label="Newsletter signup"
            >
              <div className="flex items-center gap-3 pb-2.5 border-b border-white/25 focus-within:border-white/70 transition-colors">
                <Mail
                  className="w-4 h-4 text-white/50 shrink-0"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="w-full bg-transparent text-[14px] text-white placeholder:text-white/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="group w-9 h-9 rounded-full bg-white text-[#0d140f] flex items-center justify-center shrink-0 hover:bg-[#e8f0d8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09120d]"
                >
                  {status === 'success' ? (
                    <Check className="w-4 h-4" strokeWidth={2.2} />
                  ) : (
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  )}
                </button>
              </div>

              {status === 'error' && (
                <p role="alert" className="mt-2.5 text-[12px] text-[#f4b6a6]">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'success' && (
                <p
                  role="status"
                  className="mt-2.5 text-[12px] text-[#d5e99c]"
                >
                  Subscribed — welcome to the Auralis journal.
                </p>
              )}
            </form>
          </div>

          {/* Right Columns: 4 Structured Navigation & Social Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-8">
            {/* Navigate */}
            <div>
              <h3 className="text-[13.5px] font-medium text-white tracking-[-0.01em]">
                Navigate
              </h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
                {NAVIGATE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-[13.5px] font-medium text-white tracking-[-0.01em]">
                Company
              </h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
                {COMPANY_LINKS.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onOpenSignup()}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-[13.5px] font-medium text-white tracking-[-0.01em]">
                Support
              </h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
                <li>
                  <a
                    href="mailto:hello@auralis.studio"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo('#how-it-works')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    FAQs
                  </button>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-[13.5px] font-medium text-white tracking-[-0.01em]">
                Social
              </h3>
              <ul className="mt-5 flex sm:flex-col gap-5 sm:gap-4 text-white/60">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={label}
                      className="inline-flex items-center justify-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.7} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Optional quiet inline legal disclosure when clicked */}
        {legalNotice && (
          <div className="mt-10 rounded-xl bg-white/[0.06] border border-white/10 px-5 py-3.5 flex items-start justify-between gap-4 text-[12.5px] leading-[1.55] text-white/75">
            <p>
              {legalNotice === 'privacy'
                ? 'Privacy Policy: Auralis processes workspace signals strictly to generate insights inside your private account. We never sell or share customer data with third parties.'
                : 'Terms of Use: By creating an Auralis workspace, you agree to responsible use of automated insights and retain full ownership of all uploaded data and outcomes.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalNotice(null)}
              className="text-white/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer underline underline-offset-4"
            >
              Close
            </button>
          </div>
        )}

        {/* Bottom Hairline Legal Bar */}
        <div className="mt-24 md:mt-28 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-white/55">
          <p>© 2026 Auralis. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() =>
                setLegalNotice((prev) =>
                  prev === 'privacy' ? null : 'privacy'
                )
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() =>
                setLegalNotice((prev) => (prev === 'terms' ? null : 'terms'))
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
