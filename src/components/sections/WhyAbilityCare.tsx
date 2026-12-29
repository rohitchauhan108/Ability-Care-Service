'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../../data/siteData';
import { MaskedHeadline, SectionReveal } from '../ui/SectionEffects';
import { SectionLabel } from '../ui/SectionLabel';

interface WhyAbilityCareProps {
  onNavigate: (path: string) => void;
}

const VISITORS = [
  {
    id: 'nursing',
    role: 'Registered Nurses & LPNs',
    help: 'Clinical care, wound management, and medication oversight.',
    image: IMAGES.skilledNursing,
    position: 'object-center',
    alt: 'Registered nurse speaking warmly with an older woman in her living room',
    link: { label: 'Skilled nursing', path: '/services/skilled-nursing' },
  },
  {
    id: 'therapy',
    role: 'PT, OT & Speech Therapists',
    help: 'Strength, daily routines, clear speech, and safe swallowing.',
    image: IMAGES.physicalTherapy,
    position: 'object-[57%_50%]',
    alt: 'Physical therapist guiding an older woman through mobility exercises at home',
    link: { label: 'Therapy services', path: '/services' },
  },
  {
    id: 'aides',
    role: 'Home Health Aides & CNAs',
    help: 'Hands-on help with bathing, grooming, and safe transfers.',
    image: IMAGES.heroCareHome,
    position: 'object-[50%_60%]',
    alt: 'Caregiver holding hands with a smiling older woman on her sofa',
    link: { label: 'Home health aides', path: '/services/home-health-aide' },
  },
  {
    id: 'companions',
    role: 'Companions & Homemakers',
    help: 'Conversation, light housekeeping, laundry, and errands.',
    image: IMAGES.homemakerClean,
    position: 'object-center',
    alt: 'Homemaker folding fresh linens in a bright home while a senior relaxes',
    link: { label: 'Homemaker services', path: '/services/homemaker-services' },
  },
];

/* House drawn on a 600 x 620 grid. The outline runs along the street, up over the roof, and on. */
const HOUSE_SHAPE =
  'M0 600V262Q0 240 17 226L278 18Q300 0 322 18L583 226Q600 240 600 262V600Q600 620 580 620H20Q0 620 0 600Z';
const STREET_AND_ROOF =
  'M-1400 640H-22V231L300 -26L430 78V8H482V119L622 231V640H2000';

export function WhyAbilityCare({ onNavigate }: WhyAbilityCareProps) {
  const [activeId, setActiveId] = useState(VISITORS[0].id);
  const reduceMotion = useReducedMotion();
  const active = VISITORS.find((v) => v.id === activeId) ?? VISITORS[0];

  const nav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  const renderVisitor = (visitor: (typeof VISITORS)[number], side: 'left' | 'right') => {
    const isActive = visitor.id === activeId;
    return (
      <button
        key={visitor.id}
        type="button"
        aria-pressed={isActive}
        aria-controls="why-us-house"
        onClick={() => setActiveId(visitor.id)}
        onMouseEnter={() => setActiveId(visitor.id)}
        className={`w-full text-left cursor-pointer rounded-2xl p-4 xl:p-5 transition-colors duration-300 ${
          side === 'left' ? 'xl:text-right' : ''
        } ${isActive ? 'bg-[#17433B] text-white' : 'text-[#17433B] hover:bg-white'}`}
      >
        <span className="block font-display text-[17px] xl:text-[21px] font-extrabold leading-tight">
          {visitor.role}
        </span>
        <span
          className={`block mt-1.5 text-[14px] xl:text-[15px] leading-relaxed transition-colors duration-300 ${
            isActive ? 'text-white/85' : 'text-[#405551]'
          }`}
        >
          {visitor.help}
        </span>
      </button>
    );
  };

  return (
    <section id="why-us" className="section-pattern-mist relative overflow-hidden pt-24 lg:pt-32 pb-16 lg:pb-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 lg:items-end">
          <div className="lg:col-span-7 space-y-5">
            <SectionReveal variant="left">
              <SectionLabel>Why Ability Care</SectionLabel>
            </SectionReveal>
            <MaskedHeadline
              as="h2"
              text="Comfort of home."
              accent="Clinical confidence."
              accentClassName="text-[#E59B11]"
              className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#0E1F1C]"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[16px] leading-[1.68] text-[#405551] max-w-[46ch]">
              Background-checked, hands-on trained clinicians delivering care across Hernando, Lake, Sumter, and Citrus counties.
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <a
                href="/about"
                onClick={nav('/about')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#17433B] text-white text-[14px] font-bold hover:bg-[#2A6E61] transition-colors"
              >
                <span>About Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/careers"
                onClick={nav('/careers')}
                className="action-link text-[14px] text-[#0E1F1C] hover:text-[#17433B]"
              >
                <span>Join our team</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-20 grid sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,500px)_minmax(0,1fr)] gap-x-4 gap-y-3 xl:gap-x-12 xl:items-center">
          {/* The house: whoever is selected appears inside */}
          <div
            id="why-us-house"
            className="relative sm:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-1 w-[86%] max-w-[500px] mx-auto mb-12 xl:mb-6 aspect-[600/620]"
          >
            <svg
              viewBox="0 0 600 620"
              className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="why-us-house-clip" clipPathUnits="objectBoundingBox">
                  <path d={HOUSE_SHAPE} transform="scale(0.0016666667 0.0016129032)" />
                </clipPath>
                <linearGradient id="why-us-line" gradientUnits="userSpaceOnUse" x1="-100" y1="0" x2="700" y2="0">
                  <stop offset="0" stopColor="#D62828" />
                  <stop offset="0.5" stopColor="#E59B11" />
                  <stop offset="1" stopColor="#2A6E61" />
                </linearGradient>
              </defs>
              <motion.path
                d={STREET_AND_ROOF}
                stroke="url(#why-us-line)"
                strokeWidth="5"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 2, ease: 'easeInOut' }}
              />
            </svg>

            <div
              className="absolute inset-0 bg-[#17433B]"
              style={{ clipPath: 'url(#why-us-house-clip)' }}
            >
              {VISITORS.map((visitor) => (
                <img
                  key={visitor.id}
                  src={visitor.image}
                  alt={visitor.alt}
                  aria-hidden={visitor.id !== activeId}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${visitor.position} ${
                    visitor.id === activeId ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0D2924]/85 to-transparent" />
              <a
                href={active.link.path}
                onClick={nav(active.link.path)}
                className="focus-light absolute left-6 bottom-6 inline-flex items-center gap-2 min-h-11 text-white text-[17px] sm:text-[19px] font-bold hover:text-[#F5B841] transition-colors"
              >
                <span>{active.link.label}</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="contents xl:flex xl:flex-col xl:gap-6 xl:col-start-1 xl:row-start-1">
            {VISITORS.slice(0, 2).map((v) => renderVisitor(v, 'left'))}
          </div>
          <div className="contents xl:flex xl:flex-col xl:gap-6 xl:col-start-3 xl:row-start-1">
            {VISITORS.slice(2).map((v) => renderVisitor(v, 'right'))}
          </div>
        </div>
      </div>
    </section>
  );
}
