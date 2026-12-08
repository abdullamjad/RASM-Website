import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PROCESS_STEPS } from '../data/rasmData';

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.6'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#292219] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#A68B5B]">
            How It Works
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#EEE3D2]">
            From a thought to a <span className="italic text-[#E5CFAF]">celebration.</span>
          </h2>
        </motion.div>

        {/* Scroll-Animated Timeline Connector (Desktop) */}
        <div className="relative mt-16 hidden lg:block">
          <div className="h-px w-full bg-[#A68B5B]/20" />
          <motion.div
            style={{ scaleX: lineScaleX }}
            className="absolute left-0 top-0 h-px w-full origin-left bg-[#E5CFAF]"
          />
        </div>

        {/* Four-Stage Numbered Grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:gap-8">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative border-t border-[#A68B5B]/20 pt-8 lg:border-t-0 lg:pt-10"
            >
              {/* Subtle Node Marker on Desktop Timeline */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -top-[4.5px] left-0 h-2 w-2 rotate-45 border border-[#E5CFAF] bg-[#292219]"
              />

              <span className="font-serif text-4xl font-normal tracking-wide text-[#E5CFAF] tabular-nums md:text-5xl">
                {step.number}
              </span>
              <h3 className="mt-5 font-serif text-2xl font-normal leading-snug text-[#EEE3D2]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#EEE3D2]/75">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
