'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Phone, Plus } from 'lucide-react';
import { HOME_CARE_POSITIONS, SITE_INFO } from '../../data/siteData';
import { EDITORIAL_EASE, MaskedHeadline, SectionReveal } from '../ui/SectionEffects';
import { SectionLabel } from '../ui/SectionLabel';

interface ServiceAreaProps {
  onNavigate: (path: string) => void;
}

interface CountyShape {
  path: string;
  label: [number, number];
  towns: { name: string; x: number; y: number; anchor: 'start' | 'middle' | 'end'; lift?: number; nudge?: number; onLight?: boolean }[];
}

/* Real county boundaries (US Census), projected onto a 660 x 510 grid. */
const COUNTY_SHAPES: Record<string, CountyShape> = {
  sumter: {
    path: 'M385.9 175L386.2 244.5L384.4 482.4L341.3 498.6L341.8 415.8L341.9 394.3L274.5 369L250.5 321.2L290.9 259.9L229.1 174.8Z',
    label: [332.9, 295],
    towns: [
      { name: 'The Villages', x: 378.4, y: 187.8, anchor: 'end' },
      { name: 'Wildwood', x: 348, y: 222.3, anchor: 'middle', lift: -33, nudge: -8 },
      { name: 'Bushnell', x: 316.4, y: 322.5, anchor: 'middle' },
    ],
  },
  citrus: {
    path: 'M130.9 132.6L178.6 144.3L229.1 174.8L290.9 259.9L250.5 321.2L182.6 322.1L182.4 307.6L82.3 307.8L82.8 306.2L79.5 302.2L78.1 298.8L79.5 295.4L78.1 291L75.4 286.4L80.3 281.4L82.8 271.5L83.8 263.7L83.8 260L81.4 256.9L80.6 252.6L79.5 239.5L85.7 233.3L83.8 225L85.2 216.9L83 210.4L78.1 205.4L70.5 204.8L63.7 202.2L57.7 188.5L55 187L48.4 178.2L43.2 168.1L42.2 157.1L33 158.4L63.3 138L97.2 150.4Z',
    label: [159.7, 230],
    towns: [
      { name: 'Inverness', x: 220.9, y: 237.1, anchor: 'end' },
      { name: 'Hernando', x: 201.6, y: 205.2, anchor: 'end' },
      { name: 'Floral City', x: 235.7, y: 280, anchor: 'end' },
      { name: 'Homosassa', x: 96.1, y: 264.3, anchor: 'start', lift: 4 },
    ],
  },
  hernando: {
    path: 'M341.8 415.8L254.7 415.8L254.7 437.6L102.4 438L68.2 438.3L68.6 437.8L69.9 434L67.4 426.4L70.9 422.6L74.2 412.8L74.4 410.6L73.6 406.3L71.9 404.6L72.3 395.1L72.9 390.9L74.8 389.9L77.8 382.6L75.6 380.1L75.7 377.9L77.7 371L79 359.6L74.6 351.7L77.9 343.1L77 336.6L78.9 320.8L82.3 307.8L182.4 307.6L182.6 322.1L250.5 321.2L274.5 369L341.9 394.3Z',
    label: [181.6, 380],
    towns: [
      { name: 'Brooksville', x: 195.7, y: 377.4, anchor: 'end' },
      { name: 'Spring Hill', x: 135.4, y: 416.6, anchor: 'start' },
      { name: 'Weeki Wachee', x: 114.6, y: 397.2, anchor: 'start' },
      { name: 'Ridge Manor', x: 290.4, y: 404.6, anchor: 'middle', lift: -39, nudge: 8, onLight: true },
    ],
  },
  lake: {
    path: 'M516.1 481.5L445.2 474.1L384.4 482.4L386.2 244.5L385.9 175L434.6 175.1L435 174.5L515.5 174.8L524 123.6L523.4 89.2L522.8 16.6L535.8 53.5L571.3 66.7L584.1 106.1L648.8 162.8L643.4 215.4L643.3 215.8L643.5 216.7L643.7 217.6L643.5 218.4L642.7 218.5L642.2 219.7L641.2 220.5L640.5 219.9L639.4 222L639.8 223.3L622.6 262.5L544.3 262L530.4 262L515.7 313.6L516 378.4Z',
    label: [455, 285],
    towns: [
      { name: 'Lady Lake', x: 399.6, y: 196.3, anchor: 'start' },
      { name: 'Leesburg', x: 419.3, y: 249.6, anchor: 'start' },
      { name: 'Eustis', x: 503.8, y: 228.6, anchor: 'start' },
      { name: 'Mount Dora', x: 521.7, y: 253.8, anchor: 'start', lift: 6 },
    ],
  },
};

const OFFICE = { x: 468.4, y: 379.5 };

export function ServiceArea({ onNavigate }: ServiceAreaProps) {
  const [activeId, setActiveId] = useState('lake');

  return (
    <section id="service-area" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-14 gap-y-8">
        <div className="lg:col-span-5 lg:col-start-8 space-y-5">
          <SectionReveal variant="left">
            <SectionLabel>Service Area</SectionLabel>
          </SectionReveal>
          <MaskedHeadline
            as="h2"
            text="Local care across"
            accent="4 counties."
            accentClassName="text-[#2A6E61]"
            className="font-display text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#0E1F1C]"
          />
        </div>

        {/* The map: click a county, or use the list beside it */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:row-span-2 self-center">
          <svg
            viewBox="0 0 660 510"
            className="block w-full h-auto select-none"
            role="img"
            aria-label="Map of Citrus, Hernando, Sumter, and Lake counties, with our office in Clermont"
          >
            {HOME_CARE_POSITIONS.map(({ id, county }) => {
              const shape = COUNTY_SHAPES[id];
              const isActive = id === activeId;
              return (
                <g key={id} onClick={() => setActiveId(id)} className="group cursor-pointer">
                  <path
                    d={shape.path}
                    stroke="#ffffff"
                    strokeWidth="5"
                    strokeLinejoin="round"
                    className={`transition-colors duration-300 ${
                      isActive ? 'fill-[#17433B]' : 'fill-[#DCEBE6] group-hover:fill-[#BFD9D0]'
                    }`}
                  />
                  <text
                    x={shape.label[0]}
                    y={shape.label[1]}
                    textAnchor="middle"
                    fontSize="23"
                    fontWeight="800"
                    className={isActive ? 'fill-white sm:hidden' : 'fill-[#17433B]'}
                  >
                    {county.replace(' County', '')}
                  </text>
                  {isActive &&
                    shape.towns.map((town) => (
                      <g key={town.name}>
                        <circle cx={town.x} cy={town.y} r="4.5" fill="#F5B841" className="hidden sm:block" />
                        <text
                          x={town.x + (town.anchor === 'start' ? 10 : town.anchor === 'end' ? -10 : 0) + (town.nudge ?? 0)}
                          y={town.y + (town.anchor === 'middle' ? -11 : 5) - (town.lift ?? 0)}
                          textAnchor={town.anchor}
                          fontSize="14"
                          fontWeight="700"
                          fill={town.onLight ? '#17433B' : '#ffffff'}
                          className="hidden sm:block"
                        >
                          {town.name}
                        </text>
                      </g>
                    ))}
                </g>
              );
            })}

            {/* Clermont office, with its label out in the open space to the east */}
            <g className="pointer-events-none">
              <path d={`M${OFFICE.x} ${OFFICE.y}H532`} stroke="#D62828" strokeWidth="2.5" />
              <circle cx={OFFICE.x} cy={OFFICE.y} r="9" fill="#D62828" stroke="#ffffff" strokeWidth="3.5" />
              <text x="540" y={OFFICE.y - 1} fontSize="19" fontWeight="800" fill="#0E1F1C">
                Our office
              </text>
              <text x="540" y={OFFICE.y + 20} fontSize="17" fontWeight="600" fill="#405551">
                Clermont
              </text>
            </g>
          </svg>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <ul className="border-t border-[#CBDCD7]">
            {HOME_CARE_POSITIONS.map(({ id, county, cities }) => {
              const isActive = id === activeId;
              return (
                <li key={id} className="border-b border-[#CBDCD7]">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`county-${id}`}
                      onClick={() => setActiveId(id)}
                      className={`w-full flex items-center justify-between gap-4 py-4 text-left font-display text-[24px] sm:text-[28px] font-extrabold tracking-[-0.015em] cursor-pointer transition-colors ${
                        isActive ? 'text-[#17433B]' : 'text-[#5C726D] hover:text-[#17433B]'
                      }`}
                    >
                      <span>{county}</span>
                      <Plus
                        aria-hidden="true"
                        className={`w-6 h-6 shrink-0 text-[#E59B11] transition-all duration-300 ${
                          isActive ? 'rotate-45 opacity-0' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`county-${id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="text-[16px] leading-[1.6] text-[#405551]">
                          Serving communities including {cities}.
                        </p>
                        <div className="pt-4 pb-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <a
                            href={SITE_INFO.phoneHref}
                            className="inline-flex items-center gap-2 px-5 min-h-[46px] rounded-[14px] bg-[#17433B] text-white text-[15px] font-bold hover:bg-[#2A6E61] transition-colors"
                          >
                            <Phone className="w-4 h-4 text-[#F5B841]" />
                            <span>{SITE_INFO.phone}</span>
                          </a>
                          <a
                            href="/careers"
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate('/careers');
                            }}
                            className="action-link text-[15px] text-[#17433B]"
                          >
                            <span>View openings</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex items-start gap-3 text-[15px] text-[#405551]">
            <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#D62828]" />
            <p>
              {SITE_INFO.fullAddress}{' '}
              <a
                href={SITE_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#2A6E61] hover:underline whitespace-nowrap"
              >
                Get directions
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
