'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { CPR_CLASSES_ENABLED, CPR_PAGE_ENABLED, SERVICES, SITE_INFO } from '../../data/siteData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const MARQUEE_ITEMS = [
  { text: 'Finding the "ability" in disability', dot: '#F5B841' },
  { text: `Call ${SITE_INFO.phone}`, dot: '#D62828' },
  { text: 'ACHC Accredited', dot: '#56B8A6' },
  { text: 'Medicare-Certified Home Health', dot: '#D62828' },
  { text: 'Lake · Sumter · Hernando · Citrus Counties', dot: '#F5B841' },
  ...(CPR_CLASSES_ENABLED
    ? [{ text: 'AHA BLS & CPR Classes — On-Site or At Our Office', dot: '#D62828' }]
    : []),
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const openServices = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServices = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
      closeTimerRef.current = null;
    }, 160);
  };

  const go = (path: string) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMobileOpen(false);
    setServicesOpen(false);
    onNavigate(path);
  };

  const homeHealthServices = SERVICES.filter((s) => s.category === 'home-health');
  const homeCareServices = SERVICES.filter((s) => s.category === 'home-care');

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Infinite Marquee Strip Above Header */}
        <div
          className="marquee-wrapper w-full h-9 bg-[#0D2924] text-white overflow-hidden flex items-center select-none border-b border-white/10"
          aria-label="Agency announcements"
        >
          <div className="marquee-track flex items-center gap-10 pr-10 text-[12px] font-medium tracking-[0.01em]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.dot }}
                  aria-hidden="true"
                />
                <span className="text-white/92">{item.text}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`transition-all duration-300 ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md shadow-[0_10px_32px_-20px_rgba(13,41,36,0.3)] border-b border-[#CBDCD7]'
              : 'bg-white border-b border-[#E4ECEA]'
          }`}
        >
          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-6">
            {/* Zone 1: Real Logo */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                go('/');
              }}
              className="inline-flex items-center shrink-0 py-1"
              aria-label="Ability Care Services home"
            >
              <img
                src={SITE_INFO.logo}
                alt="Ability Care Services — Finding the ability in disability"
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </a>

            {/* Zone 2: Clean single-line links */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-[16px] font-semibold text-[#1D3530]"
            >
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  go('/about');
                }}
                className={`modern-link whitespace-nowrap py-1 ${
                  currentPath === '/about' ? 'text-[#2A6E61]' : 'hover:text-[#2A6E61]'
                }`}
              >
                About
              </a>

              {/* Services Visual Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={openServices}
                onMouseLeave={scheduleCloseServices}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap py-2 transition-colors cursor-pointer ${
                    currentPath.startsWith('/services') ? 'text-[#2A6E61]' : 'hover:text-[#2A6E61]'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[620px]"
                    >
                      <div
                        className="w-full bg-white rounded-2xl border border-[#CBDCD7] p-5 grid grid-cols-2 gap-6 shadow-[0_28px_70px_-24px_rgba(13,41,36,0.28)]"
                        role="menu"
                      >
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#2A6E61] px-2.5 mb-2">
                          Home Health
                        </p>
                        <ul className="space-y-1">
                          {homeHealthServices.map((s) => (
                            <li key={s.slug}>
                              <a
                                href={`/services/${s.slug}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  go(`/services/${s.slug}`);
                                }}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#EEF5F3] transition-colors group"
                                role="menuitem"
                              >
                                <img
                                  src={s.image}
                                  alt=""
                                  className="w-10 h-10 rounded-lg object-cover shrink-0"
                                />
                                <span className="text-[14px] font-semibold text-[#0E1F1C] group-hover:text-[#17433B]">
                                  {s.title}
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#E59B11] px-2.5 mb-2">
                            Home Care
                          </p>
                          <ul className="space-y-1">
                            {homeCareServices.map((s) => (
                              <li key={s.slug}>
                                <a
                                  href={`/services/${s.slug}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    go(`/services/${s.slug}`);
                                  }}
                                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#EEF5F3] transition-colors group"
                                  role="menuitem"
                                >
                                  <img
                                    src={s.image}
                                    alt=""
                                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                                  />
                                  <span className="text-[14px] font-semibold text-[#0E1F1C] group-hover:text-[#17433B]">
                                    {s.title}
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <a
                          href="/services"
                          onClick={(e) => {
                            e.preventDefault();
                            go('/services');
                          }}
                          className="action-link text-[13px] text-[#17433B] px-2.5 pt-3 border-t border-[#E4ECEA]"
                        >
                          <span>Explore all 8 services</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                ...(CPR_PAGE_ENABLED ? [{ label: 'CPR Info', path: '/cpr-information' }] : []),
                { label: 'FAQs', path: '/faqs' },
                { label: 'Careers', path: '/careers' },
                { label: 'Family Guide', path: '/resources' },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.path);
                  }}
                  className={`modern-link whitespace-nowrap py-1 ${
                    currentPath === item.path ? 'text-[#2A6E61]' : 'hover:text-[#2A6E61]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: Single crisp primary CTA */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  go('/contact');
                }}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-[13px] font-bold bg-[#17433B] text-white hover:bg-[#2A6E61] transition-colors whitespace-nowrap min-h-[42px]"
              >
                Book Care Call
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#EEF5F3] text-[#17433B] cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Live Smooth Scroll Progress Line */}
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-[2.5px] logo-accent-bar w-full"
            aria-hidden="true"
          />
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-white flex flex-col overflow-y-auto"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between px-5 h-[72px] border-b border-[#E4ECEA]">
              <img src={SITE_INFO.logo} alt="Ability Care Services" className="h-9 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full bg-[#EEF5F3] text-[#17433B] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-5 space-y-1 flex-1">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                ...(CPR_PAGE_ENABLED ? [{ label: 'CPR Info', path: '/cpr-information' }] : []),
                { label: 'FAQs', path: '/faqs' },
                { label: 'Enrollment', path: '/enrollment' },
                { label: 'Careers', path: '/careers' },
                { label: 'Family Guide', path: '/resources' },
                { label: 'Client Stories', path: '/testimonials' },
                { label: 'Contact', path: '/contact' },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.path);
                  }}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-display text-[22px] font-bold ${
                    currentPath === item.path ? 'bg-[#EEF5F3] text-[#17433B]' : 'text-[#0E1F1C]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-5 h-5 opacity-40" />
                </a>
              ))}
            </nav>
            <div className="p-6 hero-teal-canvas text-white space-y-2">
              <p className="text-[12px] text-[#F5B841] font-semibold">Call our Clermont office</p>
              <a href={SITE_INFO.phoneHref} className="inline-flex items-center gap-2 font-mono text-[20px] font-bold">
                <Phone className="w-5 h-5 text-[#F5B841]" />
                <span>{SITE_INFO.phone}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}