import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_IMAGES } from '../config/brand';

export const SpaceTransformationSection: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setSliderPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(4, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(96, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPosition(96);
    }
  };

  return (
    <section id="work" className="bg-[#181510] py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#A68B5B]/20 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#A68B5B]">
              Our Work · Space Transformation
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#EEE3D2]">
              Your space. <span className="italic text-[#E5CFAF]">Reimagined.</span>
            </h2>
          </div>

          <p className="max-w-lg text-base leading-relaxed text-[#EEE3D2]/80">
            You don&apos;t need an extravagant venue to create an extraordinary celebration. We
            bring the experience to you.
          </p>
        </motion.div>

        {/* Interactive Comparison Frame */}
        <div className="mt-12">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            role="slider"
            tabIndex={0}
            aria-label="Before and after residential courtyard transformation comparison"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPosition)}
            className="relative aspect-[16/10] w-full max-h-[680px] select-none overflow-hidden border border-[#A68B5B]/30 bg-[#181510] touch-none cursor-ew-resize md:aspect-[16/9]"
          >
            {/* Base Layer: AFTER Transformation (Full right side visible when slider moves left) */}
            <img
              src={BRAND_IMAGES.spaceAfter}
              alt="Residential arched veranda courtyard transformed at night with golden fairy light canopy, sheer champagne silk draping, brass lanterns, florals, and floor seating"
              draggable={false}
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Clipped Layer: BEFORE Unadorned Courtyard (Visible on the left of the divider) */}
            <div
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <img
                src={BRAND_IMAGES.spaceBefore}
                alt="Empty unadorned Lahore residential courtyard with arched cream stucco veranda and stone floor before event styling"
                draggable={false}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Subtle Corner Labels */}
            <div className="pointer-events-none absolute left-4 top-4 z-10 border border-[#EEE3D2]/20 bg-[#181510]/75 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#EEE3D2] backdrop-blur-xs md:left-6 md:top-6">
              Before · Private Courtyard
            </div>
            <div className="pointer-events-none absolute right-4 top-4 z-10 border border-[#E5CFAF]/35 bg-[#181510]/75 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#E5CFAF] backdrop-blur-xs md:right-6 md:top-6">
              After · Curated by Rasm
            </div>

            {/* Vertical Divider & Drag Handle */}
            <div
              style={{ left: `${sliderPosition}%` }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
            >
              <div className="h-full w-[1.5px] bg-[#E5CFAF] shadow-[0_0_16px_rgba(24,21,16,0.9)]" />
              <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5CFAF] bg-[#181510]/90 text-[#E5CFAF] shadow-xl backdrop-blur-xs transition-transform duration-150">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Quick Inspection Controls & Accessibility Hint */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs tracking-[0.12em] text-[#A68B5B]">
              Drag across the image or use Left / Right arrow keys to compare the transformation.
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSliderPosition(92)}
                className={`border px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  sliderPosition > 80
                    ? 'border-[#E5CFAF] bg-[#E5CFAF]/15 text-[#E5CFAF]'
                    : 'border-[#A68B5B]/30 text-[#EEE3D2]/75 hover:border-[#E5CFAF]/60 hover:text-[#EEE3D2]'
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setSliderPosition(50)}
                className={`border px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  sliderPosition >= 40 && sliderPosition <= 60
                    ? 'border-[#E5CFAF] bg-[#E5CFAF]/15 text-[#E5CFAF]'
                    : 'border-[#A68B5B]/30 text-[#EEE3D2]/75 hover:border-[#E5CFAF]/60 hover:text-[#EEE3D2]'
                }`}
              >
                50 / 50
              </button>
              <button
                type="button"
                onClick={() => setSliderPosition(8)}
                className={`border px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  sliderPosition < 20
                    ? 'border-[#E5CFAF] bg-[#E5CFAF]/15 text-[#E5CFAF]'
                    : 'border-[#A68B5B]/30 text-[#EEE3D2]/75 hover:border-[#E5CFAF]/60 hover:text-[#EEE3D2]'
                }`}
              >
                After
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
