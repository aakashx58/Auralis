'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import NavbarHero from './NavbarHero';
import WorkflowDeck from './WorkflowDeck';
import ClarityBento from './ClarityBento';
import ApproachSection from './ApproachSection';
import PricingSection from './PricingSection';
import Footer from './Footer';
import SignupModal from './SignupModal';

export default function AuralisLanding() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'Standard' | 'Pro'>('Pro');

  const handleOpenSignup = (plan?: 'Standard' | 'Pro') => {
    if (plan) setSelectedPlan(plan);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-white text-[#141614]">
        <NavbarHero onOpenSignup={handleOpenSignup} />
        <WorkflowDeck />
        <ClarityBento />
        <ApproachSection />
        <PricingSection onSelectPlan={handleOpenSignup} />
        <Footer onOpenSignup={handleOpenSignup} />
        <SignupModal
          open={modalOpen}
          plan={selectedPlan}
          onPlanChange={setSelectedPlan}
          onClose={() => setModalOpen(false)}
        />
      </main>
    </MotionConfig>
  );
}
