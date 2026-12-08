import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BRAND_CONFIG, BRAND_IMAGES } from '../config/brand';
import { EditorialImage } from './EditorialImage';

export const BrandIntroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const primaryImgY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [28, -28]);
  const detailImgY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-18, 24]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#181510] py-24 md:py-32 lg:py-40"
    >
      {/* Decorative Urdu Calligraphic Vector Ornament at very low opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-16 select-none text-[#E5CFAF] opacity-[0.035] md:left-4 lg:left-12"
      >
        <svg viewBox="0 0 260 110" fill="none" className="h-44 w-auto md:h-64">
          <path
            d="M218 36C223 45 224 57 215 67C208 75 198 80 185 81"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M175 45C170 53 162 55 157 50C154 47 154 43 155 41C151 50 143 54 136 49C134 47 133 44 133 42C129 52 119 56 106 55L82 55"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M82 55C76 55 71 51 70 46C69 40 73 36 79 37C85 38 87 44 84 50C80 57 68 59 59 63C48 68 45 78 46 95"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pr-8"
          >
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#A68B5B]">
              The Philosophy
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#EEE3D2]">
              Every occasion deserves its own{' '}
              <span className="italic text-[#E5CFAF]">Rasm.</span>
            </h2>

            <div className="mt-8 h-px w-16 bg-[#A68B5B]/45" aria-hidden="true" />

            <p className="mt-8 max-w-xl text-base leading-[1.8] text-[#EEE3D2]/85">
              We believe the most meaningful celebrations aren&apos;t always the biggest.
              They&apos;re the ones that feel personal. At Rasm, we bring thoughtful design, creative
              styling and seamless planning together to turn familiar spaces into unforgettable
              settings.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#A68B5B]/20 pt-6 text-xs tracking-[0.18em] uppercase text-[#A68B5B]">
              <span>Curated in {BRAND_CONFIG.city}</span>
              <span aria-hidden="true">·</span>
              <span>Homes · Offices · Rooftops · Gardens</span>
            </div>
          </motion.div>

          {/* Right Asymmetrical Editorial Image Composition */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 items-end gap-5">
              {/* Primary Vertical Still-Life Frame */}
              <motion.div
                style={{ y: primaryImgY }}
                className="col-span-8 overflow-hidden border border-[#A68B5B]/20 bg-[#292219] aspect-[3/4]"
              >
                <EditorialImage
                  src={BRAND_IMAGES.tableDetails}
                  alt="Candlelit private dinner table styled with antique brass candlesticks, deep burgundy roses, cream ranunculus, white jasmine garlands, and raw silk"
                  className="transition-transform duration-700 hover:scale-[1.03]"
                />
              </motion.div>

              {/* Offset Secondary Detail Frame */}
              <motion.div
                style={{ y: detailImgY }}
                className="col-span-4 mb-10 flex flex-col gap-4"
              >
                <div className="overflow-hidden border border-[#A68B5B]/20 bg-[#292219] aspect-[3/4]">
                  <EditorialImage
                    src={BRAND_IMAGES.heroCourtyard}
                    alt="Warm brass lanterns and draped champagne silk along a residential veranda"
                    objectPosition="object-[88%_28%]"
                    className="transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
                <p className="text-[11px] leading-relaxed tracking-[0.06em] text-[#A68B5B]">
                  Candlelight, raw silk, seasonal florals, and residential warmth curated for close
                  circles.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
