'use client';

import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import MarqueeImport from 'react-fast-marquee';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  CPR_CLASSES_ENABLED,
  CPR_COURSES,
  ENROLLMENT_STEPS,
  FEEDBACK_THEMES,
  GALLERY_STRIP,
  IMAGES,
  PHILOSOPHY_PILLARS,
  SERVICES,
  SITE_INFO,
  type ServiceCategory,
} from '../../data/siteData';
import { ServiceIconBySlug } from '../icons/CareIcons';
import { MotionImage } from '../ui/MotionImage';
import { InquiryForm } from '../ui/Forms';
import { gsap } from '../ui/EditorialMotion';
import {
  AmbientAurora,
  AnimatedConnectorPath,
  EDITORIAL_EASE,
  MagneticWrap,
  MaskedHeadline,
  SectionReveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../ui/SectionEffects';
import { SectionLabel } from '../ui/SectionLabel';
import { HeroArches } from './HeroArches';
import { ServiceArea } from './ServiceArea';
import { WhyAbilityCare } from './WhyAbilityCare';

const Marquee: typeof MarqueeImport =
  typeof MarqueeImport === 'function' ||
  (typeof MarqueeImport === 'object' && MarqueeImport !== null && '$$typeof' in MarqueeImport)
    ? MarqueeImport
    : (MarqueeImport as unknown as { default: typeof MarqueeImport }).default;

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const RIBBON_ITEMS = [
  'Skilled Nursing',
  'Physical Therapy',
  'Occupational Therapy',
  'Speech Therapy',
  'Home Health Aide',
  'Companion Services',
  'Homemaker Services',
  'Appointment Companion',
  ...(CPR_CLASSES_ENABLED ? ['AHA BLS & CPR Training'] : []),
];

export function HomePage({ onNavigate }: HomePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<ServiceCategory>('home-health');
  const [activeSlug, setActiveSlug] = useState<string>('skilled-nursing');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [activeCprId, setActiveCprId] = useState<string>(CPR_COURSES[0].id);

  const visibleServices = useMemo(
    () => SERVICES.filter((s) => s.category === category),
    [category]
  );

  const selectedCpr = useMemo(
    () => CPR_COURSES.find((c) => c.id === activeCprId) ?? CPR_COURSES[0],
    [activeCprId]
  );

  const missionWords = useMemo(() => SITE_INFO.missionStatement.split(' '), []);

  const switchCategory = (next: ServiceCategory) => {
    setCategory(next);
    const first = SERVICES.find((s) => s.category === next);
    if (first) setActiveSlug(first.slug);
  };

  const nav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.gallery-drift', {
        xPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.gallery-band',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Full-bleed CPR photo zoom scrub
      if (CPR_CLASSES_ENABLED) {
        gsap.fromTo(
          '.cpr-parallax-bg',
          { scale: 1.14, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: '#cpr',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Word-by-word scroll-scrubbed Mission illumination
      gsap.fromTo(
        '.mission-word',
        { opacity: 0.24 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.mission-quote-wrap',
            start: 'top 80%',
            end: 'bottom 48%',
            scrub: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  const quote = FEEDBACK_THEMES[quoteIdx];
  const prevQuote = () =>
    setQuoteIdx((i) => (i - 1 + FEEDBACK_THEMES.length) % FEEDBACK_THEMES.length);
  const nextQuote = () => setQuoteIdx((i) => (i + 1) % FEEDBACK_THEMES.length);

  return (
    <div ref={containerRef} className="overflow-x-clip bg-white relative">
      {/* ------------------------------------------------------------
          01. PATTERNED DEEP-TEAL HERO + AURORA + RISING ARCHES
      ------------------------------------------------------------ */}
      <section
        id="hero"
        className="hero-teal-canvas relative pt-[148px] lg:pt-[164px] pb-24 lg:pb-32 text-white overflow-hidden"
      >
        <AmbientAurora />

        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Expressive Headline */}
            <div className="lg:col-span-6 space-y-6">
              <div className="hero-stagger">
                <SectionLabel tone="dark">{SITE_INFO.logoSlogan}</SectionLabel>
              </div>

              <MaskedHeadline
                as="h1"
                text="Helping You Thrive"
                accent="at Home."
                immediate
                delay={0.08}
                className="font-display text-[clamp(2.85rem,5.6vw,4.9rem)] font-extrabold leading-[1.01] tracking-[-0.03em] text-white"
              />

              <p className="hero-stagger text-[17px] leading-[1.6] text-white/82 max-w-[42ch]">
                {CPR_CLASSES_ENABLED
                  ? 'Nursing, therapy, personal care & CPR classes across Central Florida.'
                  : 'Nursing, therapy & personal care across Central Florida.'}
              </p>

              <div className="hero-stagger pt-2 flex flex-wrap items-center gap-4">
                <MagneticWrap>
                  <a
                    href="/enrollment"
                    onClick={nav('/enrollment')}
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#E59B11] text-[#0D2924] text-[14px] font-bold hover:bg-[#F5B841] transition-all shadow-[0_14px_34px_-12px_rgba(229,155,17,0.55)] min-h-[50px]"
                  >
                    <span>Set an Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </MagneticWrap>

                <MagneticWrap strength={0.16}>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/25 text-white text-[14px] font-mono font-semibold hover:bg-white/10 transition-colors min-h-[50px]"
                  >
                    <Phone className="w-4 h-4 text-[#F5B841]" />
                    <span>{SITE_INFO.phone}</span>
                  </a>
                </MagneticWrap>
              </div>

              <div className="hero-stagger pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/75">
                <span>Lake, Sumter, Hernando &amp; Citrus</span>
              </div>
            </div>

            {/* Right: three arches rising like the figures in the logo */}
            <div className="lg:col-span-6">
              <HeroArches />
            </div>
          </div>

          {/* Minimal Scroll Cue */}
          <div className="hidden lg:flex justify-center pt-14 -mb-10">
            <button
              type="button"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              aria-label="Scroll to services"
              className="scroll-cue-bob inline-flex flex-col items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-white/65 hover:text-[#F5B841] transition-colors cursor-pointer"
            >
              <span>Scroll</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Organic Curved SVG Bottom Divider */}
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-12 sm:h-16 text-white"
          aria-hidden="true"
        >
          <path d="M0 80V32C360 88 1080 -18 1440 38V80H0Z" fill="currentColor" />
        </svg>
      </section>

      {/* ------------------------------------------------------------
          02. KINETIC SERVICES RIBBON (react-fast-marquee)
      ------------------------------------------------------------ */}
      <div className="bg-white py-6 border-b border-[#E4ECEA] overflow-hidden" aria-label="Programs overview">
        <Marquee autoFill pauseOnHover speed={42} gradient gradientColor="#ffffff" gradientWidth={72}>
          {RIBBON_ITEMS.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-6 mx-6 text-[18px] sm:text-[22px] font-display font-bold text-[#17433B]">
              <span
                className="w-2.5 h-2.5 rotate-45 shrink-0"
                style={{
                  backgroundColor:
                    idx % 3 === 0 ? '#D62828' : idx % 3 === 1 ? '#E59B11' : '#2A6E61',
                }}
                aria-hidden="true"
              />
              <span>{item}</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ------------------------------------------------------------
          03. SCROLL-LINKED VISUAL PHOTO STRIP WITH HOVER CAPTIONS
      ------------------------------------------------------------ */}
      <section className="gallery-band py-10 bg-white overflow-hidden" aria-label="Care moments gallery">
        <div className="gallery-drift flex gap-4 sm:gap-5 px-4 w-max">
          {[...GALLERY_STRIP, ...GALLERY_STRIP].map((img, i) => (
            <div
              key={i}
              className="group relative w-[240px] sm:w-[300px] lg:w-[340px] shrink-0 rounded-2xl overflow-hidden shadow-[0_12px_30px_-18px_rgba(13,41,36,0.28)]"
            >
              <MotionImage
                src={img.src}
                alt={img.alt}
                aspectClass="aspect-[4/3]"
                imgClassName="group-hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2924]/82 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-[12px] font-medium text-white leading-snug translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------
          04. INTERACTIVE EXPANDING PHOTO SERVICES STAGE
      ------------------------------------------------------------ */}
      <section id="services" className="section-pattern-grid py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5">
              <SectionReveal variant="left">
                <SectionLabel>
                  Our Services
                </SectionLabel>
              </SectionReveal>
              <MaskedHeadline
                as="h2"
                text="Care that moves with"
                accent="your life."
                accentClassName="text-[#2A6E61]"
                className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0E1F1C]"
              />
            </div>

            <SectionReveal variant="right">
              <div
                role="tablist"
                aria-label="Service category"
                className="relative inline-flex p-1.5 rounded-full bg-[#EEF5F3] border border-[#CBDCD7] gap-1 self-start"
              >
                {(
                  [
                    { id: 'home-health', label: 'Home Health (5)' },
                    { id: 'home-care', label: 'Home Care (3)' },
                  ] as const
                ).map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => switchCategory(tab.id)}
                      className={`relative z-10 px-5 py-2.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active ? 'text-white' : 'text-[#405551] hover:text-[#0E1F1C]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="serviceCategoryPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#17433B] shadow-sm -z-10"
                        />
                      )}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </SectionReveal>
          </div>

          {/* Desktop: Expanding Horizontal Visual Accordion */}
          <SectionReveal variant="scale" className="hidden lg:flex gap-3.5 h-[470px]">
            {visibleServices.map((service) => {
              const isOpen = activeSlug === service.slug;
              return (
                <motion.div
                  key={service.slug}
                  layout
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  onMouseEnter={() => setActiveSlug(service.slug)}
                  onClick={() => setActiveSlug(service.slug)}
                  className={`relative rounded-[26px] overflow-hidden cursor-pointer select-none shadow-[0_18px_40px_-24px_rgba(13,41,36,0.4)] ${
                    isOpen ? 'flex-[3.4]' : 'flex-[0.78]'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isOpen ? 'scale-100' : 'scale-110'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isOpen
                        ? 'bg-gradient-to-t from-[#0D2924]/92 via-[#0D2924]/30 to-transparent'
                        : 'bg-[#0D2924]/58 hover:bg-[#0D2924]/45'
                    }`}
                    aria-hidden="true"
                  />

                  {isOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.34, delay: 0.08, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-0 bottom-0 p-8 text-white flex flex-col gap-3"
                    >
                      <div className="flex items-center gap-3 text-[#F5B841]">
                        <ServiceIconBySlug slug={service.slug} className="w-8 h-8" />
                        <span className="font-mono text-[13px] font-semibold">
                          {service.number} · {service.categoryLabel}
                        </span>
                      </div>
                      <h3 className="font-display text-[34px] font-bold leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-[15px] text-white/85 max-w-[44ch]">{service.summary}</p>
                      <div className="pt-2">
                        <a
                          href={`/services/${service.slug}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            onNavigate(`/services/${service.slug}`);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E59B11] text-[#0D2924] text-[13px] font-bold hover:bg-[#F5B841] transition-colors"
                        >
                          <span>Explore Service</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-between py-7 text-white">
                      <span className="font-mono text-[13px] text-[#F5B841]">{service.number}</span>
                      <span className="font-display font-bold text-[19px] tracking-[0.02em] [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                        {service.shortTitle}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </SectionReveal>

          {/* Mobile / Tablet: Sleek Full-Bleed Photo Cards */}
          <StaggerGroup className="grid sm:grid-cols-2 gap-4 lg:hidden">
            {visibleServices.map((service) => (
              <StaggerItem key={service.slug}>
                <a
                  href={`/services/${service.slug}`}
                  onClick={nav(`/services/${service.slug}`)}
                  className="relative rounded-2xl overflow-hidden aspect-[4/3] block group"
                >
                  <img src={service.image} alt={service.imageAlt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2924]/90 via-[#0D2924]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white space-y-1">
                    <p className="font-mono text-[11px] text-[#F5B841]">{service.number}</p>
                    <h3 className="font-display text-[22px] font-bold">{service.title}</h3>
                    <p className="text-[13px] text-white/80 line-clamp-2">{service.summary}</p>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <SectionReveal variant="rise" className="text-center pt-2">
            <a
              href="/services"
              onClick={nav('/services')}
              className="action-link text-[15px] text-[#17433B]"
            >
              <span>Browse all 8 Home Health &amp; Home Care services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </SectionReveal>
        </div>
      </section>

      {/* ------------------------------------------------------------
          05. WHY ABILITY CARE: WHO COMES TO YOUR DOOR
      ------------------------------------------------------------ */}
      <WhyAbilityCare onNavigate={onNavigate} />

      {/* ------------------------------------------------------------
          06. INTERACTIVE CENTRAL FLORIDA COUNTY EXPLORER
      ------------------------------------------------------------ */}
      <ServiceArea onNavigate={onNavigate} />

      {/* ------------------------------------------------------------
          07. FULL-BLEED PARALLAX CPR SPOTLIGHT + INTERACTIVE COURSE PREVIEW
      ------------------------------------------------------------ */}
      {CPR_CLASSES_ENABLED && (
        <section id="cpr" className="relative py-24 lg:py-32 text-white overflow-hidden">
          <img
            src={IMAGES.cprTraining}
            alt="AHA BLS CPR instructor leading hands-on training in a bright studio"
            className="cpr-parallax-bg absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0D2924]/95 via-[#0D2924]/84 to-[#0D2924]/48"
            aria-hidden="true"
          />

          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionReveal variant="left">
                <SectionLabel tone="dark" icon={<HeartPulse className="w-5 h-5 shrink-0" />}>
                  AHA BLS &amp; CPR Certification
                </SectionLabel>
              </SectionReveal>
              <MaskedHeadline
                as="h2"
                text="CPR classes at our site—or"
                accent="we come to you."
                className="font-display text-[clamp(2.3rem,4.4vw,3.7rem)] font-extrabold leading-[1.04] tracking-[-0.03em]"
              />

              <div className="flex flex-wrap gap-2.5 pt-1" role="tablist" aria-label="Preview CPR courses">
                {CPR_COURSES.map((c) => {
                  const active = c.id === activeCprId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCprId(c.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#F5B841] text-[#0D2924] border-[#F5B841]'
                          : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                      }`}
                    >
                      <span className="font-mono text-[11px]">{c.number}</span>
                      <span>{c.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <MagneticWrap>
                  <a
                    href="/cpr-information"
                    onClick={nav('/cpr-information')}
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#E59B11] text-[#0D2924] text-[14px] font-bold hover:bg-[#F5B841] transition-colors"
                  >
                    <span>Explore CPR Classes</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </MagneticWrap>
              </div>
            </div>

            <SectionReveal variant="right" className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCpr.id}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="rounded-[26px] bg-white/10 backdrop-blur-md border border-white/20 p-7 sm:p-8 space-y-4 shadow-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono text-[#F5B841]">
                    <span>Course {selectedCpr.number}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{selectedCpr.duration} · {selectedCpr.format}</span>
                    </span>
                  </div>
                  <h3 className="font-display text-[26px] sm:text-[30px] font-bold text-white leading-tight">
                    {selectedCpr.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-white/85">
                    {selectedCpr.description}
                  </p>
                  <p className="text-[13px] text-white/75 pt-3 border-t border-white/15">
                    <strong className="text-[#F5B841]">Ideal for:</strong> {selectedCpr.audience}
                  </p>
                </motion.div>
              </AnimatePresence>
            </SectionReveal>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------
          08. SCROLL-ILLUMINATED MISSION QUOTE BAND
      ------------------------------------------------------------ */}
      <section id="mission" className="hero-teal-canvas relative py-24 lg:py-32 text-white overflow-hidden">
        <AmbientAurora />
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 text-center space-y-10 relative z-10">
          <SectionReveal variant="rise">
            <SectionLabel tone="dark">
              Our Mission
            </SectionLabel>
          </SectionReveal>
          <blockquote className="mission-quote-wrap font-display text-[clamp(1.7rem,3.4vw,2.75rem)] font-bold leading-[1.28] tracking-[-0.02em]">
            &ldquo;
            {missionWords.map((word, idx) => (
              <span key={idx} className="mission-word inline-block mr-[0.26em]">
                {word}
              </span>
            ))}
            &rdquo;
          </blockquote>
          <StaggerGroup className="flex flex-wrap items-center justify-center gap-x-9 gap-y-3 pt-6 border-t border-white/15" stagger={0.07}>
            {PHILOSOPHY_PILLARS.map((p) => (
              <StaggerItem key={p.number}>
                <span className="font-display text-[18px] font-semibold text-[#F5B841]">
                  {p.title}
                </span>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ------------------------------------------------------------
          09. AIRY QUOTE STAGE WITH SPOTLIGHT & PROGRESS BAR
      ------------------------------------------------------------ */}
      <section id="stories" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1060px] mx-auto px-5 sm:px-8 lg:px-10">
          <SectionReveal variant="scale">
            <SpotlightCard className="rounded-[32px] bg-[#F7FAF9] border border-[#DCEBE6] p-8 sm:p-14 text-center space-y-8">
              <div className="mb-8">
                <SectionLabel>Stories from Clients</SectionLabel>
              </div>
              <div className="min-h-[160px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={quote.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                    className="space-y-4"
                  >
                    <blockquote className="font-display text-[clamp(1.45rem,2.9vw,2.3rem)] font-bold leading-[1.3] text-[#0E1F1C]">
                      &ldquo;{quote.quote}&rdquo;
                    </blockquote>
                    <p className="text-[13px] text-[#5C726D]">{quote.source}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-40 h-1 rounded-full bg-[#DCEBE6] overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#D62828] via-[#E59B11] to-[#17433B]"
                    animate={{ width: `${((quoteIdx + 1) / FEEDBACK_THEMES.length) * 100}%` }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  />
                </div>
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={prevQuote}
                    aria-label="Previous feedback"
                    className="w-11 h-11 rounded-full bg-white border border-[#CBDCD7] text-[#17433B] hover:bg-[#17433B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-[13px] text-[#5C726D] tabular-nums">
                    0{quoteIdx + 1} / 0{FEEDBACK_THEMES.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextQuote}
                    aria-label="Next feedback"
                    className="w-11 h-11 rounded-full bg-white border border-[#CBDCD7] text-[#17433B] hover:bg-[#17433B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </SectionReveal>
        </div>
      </section>

      {/* ------------------------------------------------------------
          10. CONNECTED 4-STEP FLOW WITH SCROLL-DRAWING SVG PATH
      ------------------------------------------------------------ */}
      <section id="steps" className="section-pattern-mist py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <MaskedHeadline
              as="h2"
              text="Starting care is"
              accent="simple."
              accentClassName="text-[#2A6E61]"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold text-[#0E1F1C] tracking-[-0.025em]"
            />
            <SectionReveal variant="right">
              <a
                href="/enrollment"
                onClick={nav('/enrollment')}
                className="action-link text-[15px] text-[#17433B]"
              >
                <span>Begin enrollment</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </SectionReveal>
          </div>

          <div className="relative">
            <AnimatedConnectorPath />
            <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pt-2 relative z-10" stagger={0.1}>
              {ENROLLMENT_STEPS.map((step) => (
                <StaggerItem key={step.number}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="space-y-3 group"
                  >
                    <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#17433B] text-[#F5B841] font-mono text-[15px] font-bold shadow-lg ring-4 ring-[#EEF5F3] group-hover:bg-[#E59B11] group-hover:text-[#0D2924] transition-colors">
                      {step.number}
                    </span>
                    <h3 className="font-display text-[22px] font-bold text-[#0E1F1C]">{step.title}</h3>
                    <p className="text-[15px] text-[#405551]">{step.description}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------
          11. CREATIVE SPLIT CONTACT HUB
      ------------------------------------------------------------ */}
      <section id="contact" className="bg-white py-20 lg:py-28">
        <SectionReveal variant="scale" className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 rounded-[32px] overflow-hidden shadow-[0_32px_80px_-32px_rgba(13,41,36,0.28)] border border-[#DCEBE6]">
            <div className="lg:col-span-5 hero-teal-canvas relative text-white p-8 sm:p-12 flex flex-col justify-between gap-10 overflow-hidden">
              <AmbientAurora />
              <div className="relative z-10 space-y-4">
                <SectionLabel tone="dark">
                  Let&rsquo;s Talk
                </SectionLabel>
                <h2 className="font-display text-[36px] sm:text-[42px] font-extrabold leading-[1.05]">
                  Ready for better care at home?
                </h2>
                <p className="text-[15px] text-white/80">
                  Clermont office open Mon–Fri, 9am – 5pm.
                </p>
              </div>

              <div className="relative z-10 space-y-4 text-[15px]">
                <a href={SITE_INFO.phoneHref} className="flex items-center gap-3 font-mono font-bold hover:text-[#F5B841] transition-colors">
                  <Phone className="w-4 h-4 text-[#F5B841]" />
                  <span>{SITE_INFO.phone}</span>
                </a>
                <p className="text-[13px] text-white/70 pl-7 font-mono">
                  Same number after hours
                </p>
                <p className="flex items-center gap-3 font-mono">
                  <Phone className="w-4 h-4 text-[#F5B841] shrink-0" />
                  <span>Fax: {SITE_INFO.fax}</span>
                </p>
                <a href={SITE_INFO.emailHref} className="flex items-center gap-3 hover:text-[#F5B841] transition-colors break-all">
                  <Mail className="w-4 h-4 text-[#F5B841] shrink-0" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <a
                  href={SITE_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-[#F5B841] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#F5B841] mt-1 shrink-0" />
                  <span>{SITE_INFO.fullAddress}</span>
                </a>
              </div>
            </div>

            <SpotlightCard glowColor="rgba(42, 110, 97, 0.08)" className="lg:col-span-7 bg-white p-8 sm:p-12">
              <InquiryForm variant="contact" />
            </SpotlightCard>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}