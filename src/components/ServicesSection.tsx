import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES } from '../data/rasmData';
import { EditorialImage } from './EditorialImage';

interface ServicesSectionProps {
  onSelectService: (eventType: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="bg-[#292219] py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#A68B5B]/20 pb-10 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#A68B5B]">
              What We Do
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#EEE3D2]">
              Made for your <span className="italic text-[#E5CFAF]">moments.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#EEE3D2]/75">
            Intimate, space-conscious styling and coordination designed for homes, offices,
            rooftops, and private gardens.
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Service Tiles */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: shouldReduceMotion ? 0 : (idx % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative overflow-hidden border border-[#A68B5B]/20 bg-[#181510] ${service.gridSpan}`}
            >
              <div className={`relative w-full overflow-hidden ${service.aspectClass} min-h-[340px]`}>
                <EditorialImage
                  src={service.image}
                  alt={service.imageAlt}
                  objectPosition={service.objectPosition}
                  fallbackTitle={service.title}
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />

                {/* Refined Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#181510]/95 via-[#181510]/45 to-[#181510]/15 transition-opacity duration-500 group-hover:opacity-90" />

                {/* Editorial Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 lg:p-10">
                  <div className="flex items-center justify-between text-xs tracking-[0.2em] uppercase text-[#E5CFAF]/90">
                    <span className="tabular-nums">{service.index}</span>
                    <span className="text-[11px] text-[#EEE3D2]/75">{service.settingNote}</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl font-normal leading-tight text-[#EEE3D2] transition-colors duration-300 group-hover:text-[#E5CFAF] md:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#EEE3D2]/85">
                      {service.description}
                    </p>

                    <div className="mt-5 pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.inquiryValue)}
                        className="inline-flex items-center gap-2 border-b border-[#E5CFAF]/45 pb-1 text-xs font-medium tracking-[0.18em] uppercase text-[#E5CFAF] transition-all duration-200 hover:border-[#E5CFAF] hover:text-[#EEE3D2] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Inquire about {service.title}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
