import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_IMAGES } from '../config/brand';
import { WHY_RASM_PRINCIPLES } from '../data/rasmData';
import { EditorialImage } from './EditorialImage';

export const WhyRasmSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="why-rasm" className="bg-[#181510] py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Split: Close-up Editorial Detail Photography */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[420px] overflow-hidden border border-[#A68B5B]/25 bg-[#181510]">
              <EditorialImage
                src={BRAND_IMAGES.tableDetails}
                alt="Close-up styling details showing hammered brass candlesticks, fresh jasmine garlands, burgundy roses, and ceramic tableware"
                objectPosition="object-[50%_58%]"
                className="lg:h-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181510]/65 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#E5CFAF]">
                  Craft · Warmth · Restraint
                </p>
                <p className="mt-1 font-serif text-xl italic text-[#EEE3D2]">
                  Designed for presence, not spectacle.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Split: Editorial Narrative & Six Principles */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#A68B5B]">
                Why Rasm
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.25rem,3.8vw,3.35rem)] font-normal leading-[1.08] text-[#EEE3D2]">
                It&apos;s the little things that make it{' '}
                <span className="italic text-[#E5CFAF]">extraordinary.</span>
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#A68B5B]/25 pt-10 sm:grid-cols-2">
              {WHY_RASM_PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: shouldReduceMotion ? 0 : idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-b border-[#A68B5B]/15 pb-6"
                >
                  <span className="text-[11px] tracking-[0.22em] text-[#A68B5B] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-normal text-[#EEE3D2]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#EEE3D2]/75">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
