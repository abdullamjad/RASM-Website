import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { BRAND_CONFIG } from '../config/brand';
import { NAV_LINKS, SERVICES } from '../data/rasmData';
import { RasmLogo } from './RasmLogo';

interface FooterProps {
  onSelectService: (eventType: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const shouldReduceMotion = useReducedMotion();
  const [contactNotice, setContactNotice] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  const whatsappDigits = BRAND_CONFIG.whatsappNumber.replace(/[^\d]/g, '');

  const handleUnconfiguredChannel = (channelName: string) => {
    setContactNotice(
      `${channelName} link placeholder: configure your official ${channelName} URL in src/config/brand.ts, or prepare your inquiry in the form above.`
    );
  };

  return (
    <footer className="border-t border-[#A68B5B]/20 bg-[#120F0B] pt-20 pb-12 text-[#EEE3D2]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12 md:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              aria-label="RASM Back to Top"
              className="inline-block text-[#E5CFAF] transition-opacity hover:opacity-85"
            >
              <RasmLogo size="lg" />
            </a>
            <p className="mt-6 font-serif text-2xl italic text-[#EEE3D2]">
              {BRAND_CONFIG.footerTagline}
            </p>
            <p className="mt-3 text-xs tracking-[0.2em] uppercase text-[#A68B5B]">
              {BRAND_CONFIG.city}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.22em] uppercase text-[#A68B5B]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#EEE3D2]/75 transition-colors hover:text-[#E5CFAF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#inquire"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#inquire');
                  }}
                  className="text-[#E5CFAF] transition-colors hover:text-[#EEE3D2]"
                >
                  Plan Your Event
                </a>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.22em] uppercase text-[#A68B5B]">
              Celebrations
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.inquiryValue)}
                    className="text-left text-[#EEE3D2]/75 transition-colors hover:text-[#E5CFAF] cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Channels */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.22em] uppercase text-[#A68B5B]">
              Connect
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                {BRAND_CONFIG.instagramUrl ? (
                  <a
                    href={BRAND_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#EEE3D2]/80 transition-colors hover:text-[#E5CFAF]"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleUnconfiguredChannel('Instagram')}
                    className="inline-flex items-center gap-1.5 text-[#EEE3D2]/80 transition-colors hover:text-[#E5CFAF] cursor-pointer"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </li>

              <li>
                {whatsappDigits ? (
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#EEE3D2]/80 transition-colors hover:text-[#E5CFAF]"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      handleUnconfiguredChannel('WhatsApp');
                      scrollToSection('#inquire');
                    }}
                    className="inline-flex items-center gap-1.5 text-[#EEE3D2]/80 transition-colors hover:text-[#E5CFAF] cursor-pointer"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </li>
            </ul>

            {contactNotice && (
              <p className="mt-4 border-t border-[#A68B5B]/20 pt-3 text-[11px] leading-relaxed text-[#A68B5B]">
                {contactNotice}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#A68B5B]/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs tracking-[0.12em] text-[#EEE3D2]/55">
            © {currentYear} {BRAND_CONFIG.name} ({BRAND_CONFIG.urduName}). All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#A68B5B] transition-colors hover:text-[#E5CFAF] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
