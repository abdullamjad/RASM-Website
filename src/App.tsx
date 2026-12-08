/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandIntroSection } from './components/BrandIntroSection';
import { ServicesSection } from './components/ServicesSection';
import { SpaceTransformationSection } from './components/SpaceTransformationSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyRasmSection } from './components/WhyRasmSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { PageLoader } from './components/PageLoader';

export default function App() {
  const [selectedEventType, setSelectedEventType] = useState<string>('Birthday Celebration');
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = useCallback(
    (selector: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
      }
    },
    [shouldReduceMotion]
  );

  const handleSelectEventForInquiry = useCallback(
    (eventType: string) => {
      setSelectedEventType(eventType);
      scrollToSection('#inquire');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#181510] text-[#EEE3D2]">
        <PageLoader />
        <Navbar onNavigateInquire={() => scrollToSection('#inquire')} />

        <main>
          <HeroSection
            onPlanEvent={() => scrollToSection('#inquire')}
            onExploreWork={() => scrollToSection('#work')}
          />
          <BrandIntroSection />
          <ServicesSection onSelectService={handleSelectEventForInquiry} />
          <SpaceTransformationSection />
          <ProcessSection />
          <WhyRasmSection />
          <InquirySection preselectedEventType={selectedEventType} />
        </main>

        <Footer onSelectService={handleSelectEventForInquiry} />
      </div>
    </MotionConfig>
  );
}
