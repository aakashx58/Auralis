'use client';

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface SignupModalProps {
  open: boolean;
  plan: 'Standard' | 'Pro';
  onPlanChange: (plan: 'Standard' | 'Pro') => void;
  onClose: () => void;
}

export default function SignupModal({
  open,
  plan,
  onPlanChange,
  onClose,
}: SignupModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setError('');
    }, 220);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signup-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#121512]/55 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[440px] rounded-[26px] bg-white p-7 sm:p-8 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.35)] border border-[#e7eae4]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-[#5e635d] hover:text-[#141614] hover:bg-[#f2f4f0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center flex flex-col items-center">
                <CheckCircle2 className="w-11 h-11 text-[#4a6230]" strokeWidth={1.6} />
                <h3
                  id="signup-modal-title"
                  className="mt-4 text-[24px] font-medium tracking-[-0.02em] text-[#141614]"
                >
                  You&apos;re in,{' '}
                  <span className="font-serif italic font-normal">
                    {name.split(' ')[0]}
                  </span>
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#5e635d] max-w-[32ch]">
                  Your {plan} workspace invitation has been reserved for{' '}
                  <span className="text-[#141614] font-medium">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 px-7 py-2.5 rounded-full bg-[#141614] text-white text-[13.5px] font-medium hover:bg-[#232722] transition-colors cursor-pointer"
                >
                  Return to Auralis
                </button>
              </div>
            ) : (
              <div>
                <h3
                  id="signup-modal-title"
                  className="text-[26px] leading-[1.15] tracking-[-0.025em] text-[#141614]"
                >
                  <span className="font-medium">Start your </span>
                  <span className="font-serif italic font-normal text-[1.1em]">
                    practice
                  </span>
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.5] text-[#5e635d]">
                  Create your Auralis workspace and begin turning complexity
                  into clear next steps.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {/* Plan selector */}
                  <div>
                    <span className="block text-[12px] font-medium text-[#4a5049] mb-2">
                      Selected plan
                    </span>
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#f2f4f0]">
                      {(['Standard', 'Pro'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => onPlanChange(option)}
                          className={`py-2 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer ${
                            plan === option
                              ? 'bg-white text-[#141614] shadow-sm'
                              : 'text-[#5e635d] hover:text-[#141614]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="auralis-name"
                      className="block text-[12px] font-medium text-[#4a5049] mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id="auralis-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Claire Bennett"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f8f9f7] border border-[#dfe3dc] text-[14px] text-[#141614] placeholder:text-[#90968e] focus:outline-none focus:ring-2 focus:ring-[#141614]/20 focus:border-[#141614]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="auralis-email"
                      className="block text-[12px] font-medium text-[#4a5049] mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="auralis-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="claire@studio.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f8f9f7] border border-[#dfe3dc] text-[14px] text-[#141614] placeholder:text-[#90968e] focus:outline-none focus:ring-2 focus:ring-[#141614]/20 focus:border-[#141614]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[12.5px] text-[#9b2c2c]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-2 group w-full inline-flex items-center justify-between pl-6 pr-2 py-2 rounded-full bg-[#141614] text-white text-[14px] font-semibold hover:bg-[#232722] transition-colors cursor-pointer"
                  >
                    <span>Continue with {plan}</span>
                    <span className="w-8 h-8 rounded-full bg-white text-[#141614] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                    </span>
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
