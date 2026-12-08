import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BRAND_IMAGES } from '../config/brand';

interface HeroSectionProps {
  onPlanEvent: () => void;
  onExploreWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onPlanEvent, onExploreWork }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, shouldReduceMotion ? 0 : 120]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#181510] pt-28 pb-16 md:items-center md:pb-20"
    >
      {/* Full-bleed Hero Photography with subtle parallax and Ken Burns drift */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute -top-32 inset-x-0 bottom-0 z-0 overflow-hidden"
      >
        <motion.img
          src={BRAND_IMAGES.heroCourtyard}
          alt="Intimate evening celebration in a transformed Lahore residential courtyard with warm fairy lights, brass lanterns, draped champagne silk, and floor seating"
          loading="eager"
          referrerPolicy="no-referrer"
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover object-[70%_50%] md:object-center"
        />
        {/* Measured editorial scrims for left-side text legibility while preserving right courtyard radiance */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#181510]/95 via-[#181510]/70 to-[#181510]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#181510] via-transparent to-[#181510]/60" />
      </motion.div>

      {/* Main Editorial Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="max-w-2xl">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-medium tracking-[0.26em] uppercase text-[#E5CFAF]"
          >
            Intimate Events. Extraordinary Experiences.
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-serif text-[clamp(3rem,6vw,5.4rem)] font-normal leading-[1.02] tracking-[-0.015em] text-[#EEE3D2]"
          >
            Small gatherings.
            <br />
            <span className="italic text-[#E5CFAF]">Big memories.</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-[15px] leading-[1.7] text-[#EEE3D2]/85 md:text-base"
          >
            From intimate celebrations at home to meaningful milestones at work, we thoughtfully
            design experiences that feel unmistakably yours.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onPlanEvent}
              className="inline-flex items-center gap-2.5 bg-[#E5CFAF] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#181510] transition-colors duration-200 hover:bg-[#EEE3D2] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Plan Your Event</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center gap-2 border border-[#A68B5B]/55 bg-[#181510]/50 px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#EEE3D2] backdrop-blur-xs transition-colors duration-200 hover:border-[#E5CFAF] hover:bg-[#292219]/80 hover:text-[#E5CFAF] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Our Work</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Minimal Animated Scroll Indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document
            .querySelector('#about')
            ?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
        }}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        aria-label="Scroll to brand introduction"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-[#A68B5B] transition-colors hover:text-[#E5CFAF] md:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
};
