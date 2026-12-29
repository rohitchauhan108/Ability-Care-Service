'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CPR_CLASSES_ENABLED, CPR_PAGE_ENABLED, SERVICES, SITE_INFO, SOCIAL_LINKS } from '../../data/siteData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const AGENCY_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Mission Statement', path: '/mission' },
  { label: 'Enrollment', path: '/enrollment' },
  ...(CPR_PAGE_ENABLED ? [{ label: 'CPR Info', path: '/cpr-information' }] : []),
  { label: 'FAQs', path: '/faqs' },
  { label: 'Family Guide', path: '/resources' },
  { label: 'Client Stories', path: '/testimonials' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact Us', path: '/contact' },
];

/* One house per county, each drawn on a 240 x 190 plot with the ground at y=190. */
const HOUSES = [
  {
    county: 'Lake County',
    walls: 'M30 190V96L120 26L210 96V190Z',
    chimney: 'M160 60V24H182V78Z',
    windows: [[58, 112, 34, 34], [148, 112, 34, 34]],
    door: [106, 132, 28, 58],
  },
  {
    county: 'Sumter County',
    walls: 'M10 190V122L46 82H194L230 122V190Z',
    chimney: 'M62 84V56H84V84Z',
    windows: [[32, 134, 44, 28], [164, 134, 44, 28]],
    door: [106, 132, 28, 58],
  },
  {
    county: 'Hernando County',
    walls: 'M52 190V74L120 8L188 74V190Z',
    chimney: 'M74 54V18H94V34Z',
    windows: [[76, 80, 28, 32], [136, 80, 28, 32], [136, 136, 28, 32]],
    door: [76, 132, 28, 58],
  },
  {
    county: 'Citrus County',
    walls: 'M14 190V120L76 62L138 120H226V190Z',
    chimney: 'M190 122V92H210V122Z',
    windows: [[40, 126, 28, 32], [152, 138, 52, 26]],
    door: [88, 132, 28, 58],
  },
];

export function Footer({ onNavigate }: FooterProps) {
  const nav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  const linkClass = 'inline-block py-1.5 text-white/85 hover:text-[#F5B841] transition-colors focus-light';

  return (
    <footer className="bg-[#0D2924] text-white overflow-hidden">
      {/* Night sky: the one thing most visitors come down here for */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-16 lg:pt-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-xl space-y-4">
          <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
            Care at home starts with a call.
          </h2>
          <p className="text-[16px] leading-relaxed text-white/80">
            {CPR_CLASSES_ENABLED
              ? 'Home health, personal home care, and AHA BLS CPR training'
              : 'Home health and personal home care'}{' '}
            serving Hernando, Lake, Sumter, and Citrus counties from Clermont, Florida.
          </p>
        </div>
        <div className="flex flex-col items-start lg:items-end gap-5">
          <a
            href={SITE_INFO.phoneHref}
            className="font-display text-[clamp(2.5rem,5.6vw,4.75rem)] font-extrabold leading-none tracking-[-0.03em] text-[#F5B841] hover:text-white transition-colors whitespace-nowrap focus-light"
          >
            {SITE_INFO.phone}
          </a>
          <a
            href="/enrollment"
            onClick={nav('/enrollment')}
            className="inline-flex items-center gap-2 px-6 min-h-[50px] rounded-[14px] bg-white text-[#17433B] text-[15px] font-bold hover:bg-[#F5B841] transition-colors focus-light"
          >
            <span>Set an Appointment</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* The street: a home with its lights on in every county served */}
      <motion.div
        initial="dark"
        whileInView="lit"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ staggerChildren: 0.35 }}
        aria-hidden="true"
        className="max-w-[1360px] mx-auto px-3 sm:px-8 lg:px-10 mt-14 lg:mt-16 grid grid-cols-4 gap-2 sm:gap-8 lg:gap-16"
      >
        {HOUSES.map((house) => (
          <motion.div key={house.county} variants={{ dark: {}, lit: {} }}>
            <svg viewBox="0 0 240 190" className="block w-full h-auto">
              <path d={house.chimney} fill="#17433B" />
              <path d={house.walls} fill="#17433B" />
              <rect x={house.door[0]} y={house.door[1]} width={house.door[2]} height={house.door[3]} rx="3" fill="#0D2924" />
              <motion.g
                fill="#F5B841"
                variants={{ dark: { opacity: 0.12 }, lit: { opacity: 1 } }}
                transition={{ duration: 0.6 }}
              >
                {house.windows.map(([x, y, width, height]) => (
                  <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx="3" />
                ))}
              </motion.g>
            </svg>
          </motion.div>
        ))}
      </motion.div>

      {/* Ground level */}
      <div className="bg-[#17433B]">
        <ul
          aria-label="Counties we serve"
          className="max-w-[1360px] mx-auto px-3 sm:px-8 lg:px-10 pt-3 grid grid-cols-4 gap-2 sm:gap-8 lg:gap-16 text-center text-[12px] sm:text-[15px] font-bold leading-tight"
        >
          {HOUSES.map((house) => (
            <li key={house.county}>{house.county}</li>
          ))}
        </ul>

        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 lg:pt-14 pb-10 grid lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Office card */}
          <div className="lg:col-span-5 bg-white text-[#1D3530] rounded-[24px] p-6 sm:p-8">
            <a href="/" onClick={nav('/')} className="inline-flex" aria-label="Ability Care Services home">
              <img
                src={SITE_INFO.logo}
                alt="Ability Care Services — Finding the ability in disability"
                className="h-12 w-auto object-contain"
              />
            </a>
            <div className="mt-7 space-y-4 text-[15px]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#2A6E61] mt-0.5 shrink-0" />
                <div>
                  <p>{SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}</p>
                  <a
                    href={SITE_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1 font-bold text-[#2A6E61] hover:underline"
                  >
                    <span>View Map &amp; Directions</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#2A6E61] mt-0.5 shrink-0" />
                <p>Phone: <a href={SITE_INFO.phoneHref} className="hover:underline">{SITE_INFO.phone}</a></p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#2A6E61] mt-0.5 shrink-0" />
                <p>Fax: {SITE_INFO.fax}</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#2A6E61] mt-0.5 shrink-0" />
                <a href={SITE_INFO.emailHref} className="break-all hover:underline">{SITE_INFO.email}</a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#2A6E61] mt-0.5 shrink-0" />
                <div>
                  <p>{SITE_INFO.hoursWeekday}</p>
                  <p>{SITE_INFO.hoursWeekend}</p>
                </div>
              </div>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-7 grid sm:grid-cols-2 gap-10 lg:py-4">
            <div>
              <h3 className="font-display text-[22px] font-extrabold mb-4">Care Services</h3>
              <ul className="text-[16px]">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <a href={`/services/${service.slug}`} onClick={nav(`/services/${service.slug}`)} className={linkClass}>
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-[22px] font-extrabold mb-4">Our Agency</h3>
              <ul className="text-[16px]">
                {AGENCY_LINKS.map((link) => (
                  <li key={link.path}>
                    <a href={link.path} onClick={nav(link.path)} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* Extra bottom space on phones keeps this row clear of the floating corner buttons */}
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pb-28 sm:pb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[14px] text-white/80">
          <p>© {new Date().getFullYear()} {SITE_INFO.name} All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 text-white font-semibold hover:text-[#F5B841] transition-colors focus-light"
              >
                <span>{soc.label}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
