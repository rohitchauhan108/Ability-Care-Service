'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES, SITE_INFO, type ServiceItem } from '../../data/siteData';
import { ServiceIconBySlug } from '../icons/CareIcons';
import { InquiryForm } from '../ui/Forms';
import { EDITORIAL_EASE, MaskedHeadline } from '../ui/SectionEffects';
import { SectionLabel } from '../ui/SectionLabel';

type Navigate = (path: string) => void;

/** Keeps both faces in frame when each photo is cropped to the tall hero. */
const HERO_POSITION: Record<string, string> = {
  'skilled-nursing': 'object-[56%_50%]',
  'physical-therapy': 'object-[60%_50%]',
  'occupational-therapy': 'object-[85%_50%]',
  'companion-services': 'object-[50%_40%]',
  'homemaker-services': 'object-[70%_50%]',
  'appointment-companion': 'object-[66%_50%]',
};

const HEADING =
  'font-display text-title-section font-extrabold leading-[1.06] tracking-[-0.025em]';

const link = (onNavigate: Navigate, path: string) => ({
  href: path,
  onClick: (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  },
});

/** Soft wallpaper made from the service's own icon, with every other row offset. */
function HeroPattern({ slug }: { slug: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_100%,rgba(245,184,65,0.26),transparent_70%),radial-gradient(55%_70%_at_45%_0%,rgba(78,140,126,0.6),transparent_70%)]" />
      {/* Fades out behind the copy so it stays easy to read */}
      <div className="absolute inset-0 [mask-image:linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6))] lg:[mask-image:radial-gradient(30%_46%_at_22%_56%,rgba(0,0,0,0.18)_70%,#000_100%)]">
        <div className="absolute -inset-10 -rotate-6 space-y-12 text-white/[0.13] lg:text-white/[0.22]">
          {Array.from({ length: 11 }, (_, row) => (
            <div key={row} className={`flex gap-20 ${row % 2 ? 'ml-[62px]' : ''}`}>
              {Array.from({ length: 10 }, (_, i) => (
                <ServiceIconBySlug key={i} slug={slug} className="shrink-0 w-11 h-11 lg:w-16 lg:h-16" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServiceHero({ service, onNavigate }: { service: ServiceItem; onNavigate: Navigate }) {
  const toForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('request')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section className="relative bg-[#17433B] text-white lg:min-h-[720px] lg:h-[86vh] lg:max-h-[860px] flex flex-col lg:block">
      <HeroPattern slug={service.slug} />
      <div className="relative max-w-[1360px] mx-auto w-full h-full px-5 sm:px-8 lg:px-10 pt-[150px] lg:pt-[120px] pb-12 lg:pb-0 flex items-center">
        <div className="lg:w-[46%] lg:pr-10 space-y-6">
          <SectionLabel tone="dark">{service.categoryLabel}</SectionLabel>
          <MaskedHeadline
            as="h1"
            immediate
            text={service.title}
            className="font-display text-title-page font-extrabold leading-[1] tracking-[-0.035em]"
          />
          <p className="text-[16px] leading-[1.6] text-white/85 max-w-[44ch]">{service.description}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-2">
            <a
              href="#request"
              onClick={toForm}
              className="focus-light inline-flex items-center justify-center min-h-[54px] px-7 rounded-[14px] bg-[#F5B841] text-[#0D2924] text-[16px] font-bold hover:bg-white transition-colors"
            >
              Request {service.title}
            </a>
            <a
              {...link(onNavigate, '/services')}
              className="focus-light text-[16px] font-bold underline decoration-2 decoration-[#F5B841] underline-offset-[6px] hover:text-[#F5B841] transition-colors"
            >
              All services
            </a>
          </div>
        </div>
      </div>

      <div className="relative h-[340px] sm:h-[460px] overflow-hidden rounded-tl-[90px] lg:rounded-tl-none lg:rounded-bl-[180px] lg:absolute lg:right-0 lg:inset-y-0 lg:w-1/2 lg:h-auto">
        <motion.img
          key={service.slug}
          src={service.image}
          alt={service.imageAlt}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: EDITORIAL_EASE }}
          className={`absolute inset-0 w-full h-full object-cover ${HERO_POSITION[service.slug] ?? 'object-center'}`}
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------
   THE FRIDGE DOOR: WHERE FAMILIES KEEP THE CARE PLAN
------------------------------------------------------------ */
function Magnet({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="absolute z-10 -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full shadow-[0_5px_8px_-2px_rgba(13,41,36,0.55),inset_0_3px_4px_rgba(255,255,255,0.45)]"
      style={{ backgroundColor: color }}
    />
  );
}

/** A sheet that is stuck on slightly crooked, and straightens when you point at it. */
function Paper({
  tilt,
  delay,
  magnet,
  className = '',
  children,
}: {
  tilt: number;
  delay: number;
  magnet: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -26, rotate: tilt * 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, transition: { duration: 0.25 } }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: 'spring', stiffness: 130, damping: 13, delay }}
      style={{ transformOrigin: '50% 0%' }}
      className={`relative shadow-[0_18px_28px_-16px_rgba(13,41,36,0.75)] ${className}`}
    >
      <Magnet color={magnet} />
      {children}
    </motion.div>
  );
}

function FridgeDoor({ service }: { service: ServiceItem }) {
  return (
    <section className="bg-[#EEF5F3] py-16 lg:py-24 overflow-x-clip">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-8 lg:px-10">
        <div className="relative rounded-[36px] lg:rounded-[56px] bg-[#4E8C7E] px-5 sm:px-10 lg:pl-32 lg:pr-20 pt-16 lg:pt-20 pb-16 lg:pb-20 shadow-[inset_0_0_0_6px_rgba(255,255,255,0.14),inset_-18px_-18px_50px_rgba(13,41,36,0.28),0_40px_70px_-45px_rgba(13,41,36,0.8)]">
          {/* Handle */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute left-11 top-1/2 -translate-y-1/2 w-6 h-[300px] rounded-full bg-[#EEF5F3] shadow-[8px_12px_18px_-4px_rgba(13,41,36,0.6),inset_-6px_0_8px_rgba(13,41,36,0.2)]"
          />

          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-12 items-start">
            <Paper tilt={-1.2} delay={0} magnet="#D62828" className="lg:col-span-7 bg-white px-6 sm:px-10 pt-12 pb-10">
              <h2 className="font-display text-title-feature font-extrabold leading-tight tracking-[-0.02em] text-[#0E1F1C]">
                What’s included
              </h2>
              <ul className="mt-5">
                {service.focusPoints.map((point, i) => (
                  <li key={point} className="flex items-center gap-5 py-5 border-t border-[#CBDCD7]">
                    <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0 overflow-visible" fill="none" aria-hidden="true">
                      <rect x="4" y="6" width="29" height="29" rx="3" stroke="#17433B" strokeWidth="2.5" />
                      <motion.path
                        d="M10 20C13 23 15 26 17.5 30C22 18 29 9 39 2"
                        stroke="#D62828"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 1 }}
                        transition={{ duration: 0.4, delay: 0.45 + i * 0.22, opacity: { duration: 0.01, delay: 0.45 + i * 0.22 } }}
                      />
                    </svg>
                    <span className="font-display text-[16px] font-bold leading-snug text-[#0E1F1C]">{point}</span>
                  </li>
                ))}
              </ul>
            </Paper>

            <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-12">
              <Paper tilt={2.2} delay={0.15} magnet="#17433B" className="bg-[#F5B841] px-7 pt-10 pb-8">
                <h3 className="font-display text-title-medium font-extrabold text-[#0D2924]">Best for</h3>
                <p className="mt-2 text-[16px] leading-[1.55] font-semibold text-[#0D2924]">{service.whoItHelps}</p>
              </Paper>
              <Paper tilt={-1.8} delay={0.3} magnet="#E59B11" className="bg-[#FFFFFF] px-7 pt-10 pb-8">
                <h3 className="font-display text-title-medium font-extrabold text-[#0E1F1C]">Getting started</h3>
                <p className="mt-2 text-[16px] leading-[1.55] font-semibold text-[#405551]">{service.howVisitsWork}</p>
              </Paper>
              {/* The agency's own fridge magnet */}
              <a
                href={SITE_INFO.phoneHref}
                className="focus-light sm:col-span-2 lg:col-span-1 justify-self-center lg:justify-self-end rotate-1 hover:rotate-0 transition-transform rounded-[12px] bg-[#17433B] text-white px-7 py-4 text-center shadow-[0_8px_12px_-4px_rgba(13,41,36,0.7),inset_0_2px_3px_rgba(255,255,255,0.25)]"
              >
                <span className="block text-[16px] font-bold">{SITE_INFO.shortName}</span>
                <span className="block font-display text-[27px] font-extrabold leading-tight text-[#F5B841]">{SITE_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RequestForm({ service }: { service: ServiceItem }) {
  return (
    <section id="request" className="bg-[#17433B] text-white py-20 lg:py-28 overflow-x-clip">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 space-y-5">
          <h2 className={HEADING}>Request {service.title}</h2>
          <p className="text-[16px] leading-[1.65] text-white/85 max-w-[40ch]">
            Our Clermont office is open {SITE_INFO.hoursWeekday}. You can also call{' '}
            <a
              href={SITE_INFO.phoneHref}
              className="focus-light font-bold text-[#F5B841] underline decoration-2 underline-offset-4 hover:text-white transition-colors whitespace-nowrap"
            >
              {SITE_INFO.phone}
            </a>
            .
          </p>
          {/* Postage stamp: the dotted border in the section colour cuts the perforations */}
          <div className="hidden lg:block w-[250px] mt-10 ml-2 -rotate-3 bg-white border-[9px] border-dotted border-[#17433B] p-2.5">
            <img
              src={service.image}
              alt=""
              loading="lazy"
              decoding="async"
              className={`block w-full aspect-[4/5] object-cover ${HERO_POSITION[service.slug] ?? 'object-center'}`}
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <InquiryForm key={service.slug} variant="enrollment" defaultService={service.title} envelope />
        </div>
      </div>
    </section>
  );
}

function MoreCare({ service, onNavigate }: { service: ServiceItem; onNavigate: Navigate }) {
  // Services from the same family of care come first.
  const others = SERVICES.filter((s) => s.slug !== service.slug)
    .sort((a, b) => Number(b.category === service.category) - Number(a.category === service.category))
    .slice(0, 3);

  return (
    <section className="bg-[#EEF5F3] py-20 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        <h2 className={`${HEADING} text-[#0E1F1C]`}>More care options</h2>
        <ul className="flex flex-col lg:flex-row gap-4 lg:h-[440px]">
          {others.map((item) => (
            <li
              key={item.slug}
              className="lg:basis-0 lg:grow lg:min-w-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-out lg:hover:grow-[1.7] lg:focus-within:grow-[1.7]"
            >
              <a
                {...link(onNavigate, `/services/${item.slug}`)}
                className="focus-light relative block h-[250px] sm:h-[320px] lg:h-full rounded-[24px] overflow-hidden bg-[#17433B]"
              >
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover ${HERO_POSITION[item.slug] ?? 'object-center'}`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#0D2924] via-[#0D2924]/45 via-35% to-transparent to-65%" />
                <span className="absolute inset-x-6 bottom-6 lg:w-[340px] lg:max-w-[calc(100%-3rem)] text-white">
                  <span className="block font-display text-title-medium font-extrabold leading-tight">{item.title}</span>
                  <span className="block mt-1.5 text-[16px] leading-snug text-white/90">{item.summary}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServiceDetailPage({ slug, onNavigate }: { slug: string; onNavigate: Navigate }) {
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];

  return (
    <div className="bg-white">
      <ServiceHero service={service} onNavigate={onNavigate} />
      <FridgeDoor key={service.slug} service={service} />
      <RequestForm service={service} />
      <MoreCare service={service} onNavigate={onNavigate} />
    </div>
  );
}
