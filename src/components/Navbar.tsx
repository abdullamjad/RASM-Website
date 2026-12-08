import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_LINKS } from '../data/rasmData';
import { BRAND_CONFIG } from '../config/brand';
import { RasmLogo } from './RasmLogo';

interface NavbarProps {
  onNavigateInquire: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateInquire }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'border-b border-[#A68B5B]/20 bg-[#181510]/95 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#181510]/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5 md:px-10 lg:px-16">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            aria-label="RASM Home"
            className="whitespace-nowrap shrink-0 text-[#E5CFAF] transition-opacity duration-200 hover:opacity-85"
          >
            <RasmLogo size="sm" />
          </a>

          {/* Zone 2: Single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="group relative py-1 text-xs font-medium tracking-[0.16em] uppercase text-[#EEE3D2]/85 transition-colors duration-200 hover:text-[#E5CFAF] whitespace-nowrap shrink-0"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#E5CFAF] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onNavigateInquire}
              className="hidden sm:inline-flex items-center gap-2 border border-[#E5CFAF]/50 bg-[#E5CFAF]/10 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#E5CFAF] transition-all duration-200 hover:border-[#E5CFAF] hover:bg-[#E5CFAF] hover:text-[#181510] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Plan Your Event</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#A68B5B]/30 text-[#EEE3D2] transition-colors hover:border-[#E5CFAF] hover:text-[#E5CFAF] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#181510] px-6 py-6 md:px-10"
          >
            <div className="flex items-center justify-between border-b border-[#A68B5B]/20 pb-4">
              <RasmLogo size="sm" className="text-[#E5CFAF]" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#A68B5B]/30 text-[#EEE3D2] transition-colors hover:border-[#E5CFAF] hover:text-[#E5CFAF] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Links" className="my-auto flex flex-col gap-5 py-8">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: shouldReduceMotion ? 0 : idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="flex items-baseline justify-between border-b border-[#A68B5B]/15 pb-3 font-serif text-3xl text-[#EEE3D2] transition-colors hover:text-[#E5CFAF]"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[#A68B5B] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-[#A68B5B]/20 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateInquire();
                }}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#E5CFAF] px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-[#181510] transition-colors hover:bg-[#EEE3D2] cursor-pointer"
              >
                <span>Plan Your Event</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-center text-xs tracking-[0.2em] uppercase text-[#A68B5B]">
                {BRAND_CONFIG.city} · {BRAND_CONFIG.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
