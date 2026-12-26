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
  ShieldCheck,
} from 'lucide-react';
import {
  CPR_COURSES,
  ENROLLMENT_STEPS,
  FEEDBACK_THEMES,
  GALLERY_STRIP,
  HOME_CARE_POSITIONS,
  IMAGES,
  PHILOSOPHY_PILLARS,
  SERVICES,
  SITE_INFO,
  TEAM_DISCIPLINES,
  type ServiceCategory,
} from '../../data/siteData';
import { ServiceIconBySlug } from '../icons/CareIcons';
import { MotionImage } from '../ui/MotionImage';
import { InquiryForm } from '../ui/Forms';
import { gsap } from '../ui/EditorialMotion';
import {
  AmbientAurora,
  AnimatedConnectorPath,
  ClipReveal,
  EDITORIAL_EASE,
  MagneticWrap,
  MaskedHeadline,
  ScrollChapterRail,
  SectionReveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
  TiltFrame,
} from '../ui/SectionEffects';

const Marquee: typeof MarqueeImport =
  typeof MarqueeImport === 'function' ||
  (typeof MarqueeImport === 'object' && MarqueeImport !== null && '$$typeof' in MarqueeImport)
    ? MarqueeImport
    : (MarqueeImport as unknown as { default: typeof MarqueeImport }).default;

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const HOME_CHAPTERS = [
  { id: 'hero', label: 'Top' },
  { id: 'services', label: 'Services' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'service-area', label: 'Counties' },
  { id: 'cpr', label: 'CPR' },
  { id: 'mission', label: 'Mission' },
  { id: 'stories', label: 'Stories' },
  { id: 'steps', label: 'Start' },
  { id: 'contact', label: 'Contact' },
];

const RIBBON_ITEMS = [
  'Skilled Nursing',
  'Physical Therapy',
  'Occupational Therapy',
  'Speech Therapy',
  'Home Health Aide',
  'Companion Services',
  'Homemaker Services',
  'Appointment Companion',
  'AHA BLS & CPR Training',
];

const COUNTY_COORDS: Record<string, { cx: number; cy: number; labelX: number; labelY: number }> = {
  citrus: { cx: 112, cy: 84, labelX: 112, labelY: 56 },
  hernando: { cx: 120, cy: 146, labelX: 120, labelY: 178 },
  sumter: { cx: 186, cy: 116, labelX: 186, labelY: 88 },
  lake: { cx: 256, cy: 126, labelX: 256, labelY: 98 },
};

export function HomePage({ onNavigate }: HomePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<ServiceCategory>('home-health');
  const [activeSlug, setActiveSlug] = useState<string>('skilled-nursing');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [selectedCountyId, setSelectedCountyId] = useState<string>('lake');
  const [activeCprId, setActiveCprId] = useState<string>(CPR_COURSES[0].id);

  const visibleServices = useMemo(
    () => SERVICES.filter((s) => s.category === category),
    [category]
  );

  const selectedCounty = useMemo(
    () => HOME_CARE_POSITIONS.find((c) => c.id === selectedCountyId) ?? HOME_CARE_POSITIONS[0],
    [selectedCountyId]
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

      gsap.to('.parallax-up', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.overlap-story',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.parallax-down', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.overlap-story',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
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
      {/* Right-Edge Desktop Chapter Progress Rail */}
      <ScrollChapterRail chapters={HOME_CHAPTERS} />

      {/* ------------------------------------------------------------
          01. PATTERNED DEEP-TEAL HERO + AURORA + 3D TILT COLLAGE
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
              <div className="hero-stagger inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#F5B841]">
                <span className="w-8 h-[2px] bg-[#E59B11]" aria-hidden="true" />
                <span>{SITE_INFO.logoSlogan}</span>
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
                Medicare-certified nursing, therapy, personal care &amp; CPR classes across Central Florida.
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
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#F5B841]" />
                  <span>{SITE_INFO.medicareCcn}</span>
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>Lake, Sumter, Hernando &amp; Citrus</span>
              </div>
            </div>

            {/* Right Asymmetric Overlapping 3D Tilt Photography */}
            <div className="lg:col-span-6 relative pb-10 sm:pb-0">
              <ClipReveal immediate delay={0.14} className="rounded-[28px] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.55)] border border-white/15">
                <TiltFrame maxAngle={5}>
                  <MotionImage
                    src={IMAGES.heroAbilityMovement}
                    alt="Smiling older woman walking with a walker alongside her physical therapist on a sunlit Florida patio"
                    aspectClass="aspect-[16/11]"
                    priority
                  />
                </TiltFrame>
              </ClipReveal>

              {/* Floating Overlapping Secondary Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 36, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.32, ease: EDITORIAL_EASE }}
                className="hidden sm:block absolute -bottom-10 -left-8 z-20 w-[42%] max-w-[230px]"
              >
                <div className="float-slow">
                  <TiltFrame maxAngle={8}>
                    <div className="rounded-2xl overflow-hidden border-[3px] border-white shadow-[0_24px_60px_-16px_rgba(0,0,0,0.5)]">
                      <MotionImage
                        src={IMAGES.heroCareHome}
                        alt="Caregiver smiling warmly beside a senior woman"
                        aspectClass="aspect-[4/5]"
                        imgClassName="object-top"
                        priority
                      />
                    </div>
                  </TiltFrame>
                </div>
              </motion.div>

              {/* Crisp Corner Label */}
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.44, ease: EDITORIAL_EASE }}
                className="hidden sm:flex items-center gap-2.5 absolute -top-5 right-5 z-20 bg-white text-[#0D2924] rounded-full px-4 py-2.5 shadow-xl text-[12px] font-bold"
              >
                <HeartPulse className="w-4 h-4 text-[#D62828]" />
                <span>In-Home Care &amp; CPR Training</span>
              </motion.div>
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
      <div className="bg-white py-5 border-b border-[#E4ECEA] overflow-hidden" aria-label="Programs overview">
        <Marquee autoFill pauseOnHover speed={42} gradient gradientColor="#ffffff" gradientWidth={72}>
          {RIBBON_ITEMS.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-5 mx-5 text-[15px] font-display font-bold text-[#17433B]">
              <span
                className="w-2 h-2 rotate-45 shrink-0"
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
                <p className="text-[13px] font-bold text-[#2A6E61] uppercase tracking-[0.06em]">
                  Our Services
                </p>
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
          05. OVERLAPPING PARALLAX STORY BAND + TILT FRAMES
      ------------------------------------------------------------ */}
      <section id="why-us" className="overlap-story section-pattern-mist py-24 lg:py-32">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative h-[380px] sm:h-[480px]">
            <div className="parallax-down w-[74%] relative z-0">
              <ClipReveal direction="left" className="rounded-[24px] shadow-[0_24px_60px_-20px_rgba(13,41,36,0.35)] border-[3px] border-white">
                <TiltFrame maxAngle={5}>
                  <MotionImage
                    src={IMAGES.storyHealingHome}
                    alt="Caregiver holding the hand of an older adult over morning tea"
                    aspectClass="aspect-[4/3]"
                  />
                </TiltFrame>
              </ClipReveal>
            </div>
            <div className="parallax-up w-[52%] absolute right-0 bottom-0 z-10">
              <ClipReveal
                direction="up"
                delay={0.14}
                className="rounded-[22px] border-[4px] border-white shadow-2xl"
              >
                <TiltFrame maxAngle={7}>
                  <MotionImage
                    src={IMAGES.skilledNursing}
                    alt="Registered nurse speaking warmly with a senior patient"
                    aspectClass="aspect-[4/3]"
                  />
                </TiltFrame>
              </ClipReveal>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <SectionReveal variant="right">
              <p className="text-[13px] font-bold text-[#2A6E61] uppercase tracking-[0.06em]">
                Why Ability Care
              </p>
            </SectionReveal>
            <MaskedHeadline
              as="h2"
              text="Comfort of home."
              accent="Clinical confidence."
              accentClassName="text-[#E59B11]"
              className="font-display text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0E1F1C]"
            />
            <SectionReveal variant="blur" delay={0.12}>
              <p className="text-[16px] leading-[1.68] text-[#405551] max-w-[46ch]">
                Background-checked, hands-on trained clinicians delivering care across Hernando, Lake, Sumter, and Citrus counties.
              </p>
            </SectionReveal>

            <StaggerGroup className="grid sm:grid-cols-2 gap-3 pt-2" stagger={0.07}>
              {TEAM_DISCIPLINES.slice(0, 4).map((t) => (
                <StaggerItem key={t.id}>
                  <div className="flex items-center gap-3 py-2.5 border-b border-[#CBDCD7]">
                    <span className="font-mono text-[12px] font-bold text-[#E59B11]">{t.number}</span>
                    <span className="text-[14px] font-semibold text-[#17433B]">{t.role}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <SectionReveal variant="rise" delay={0.18} className="pt-3 flex flex-wrap gap-6 items-center">
              <MagneticWrap>
                <a
                  href="/about"
                  onClick={nav('/about')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#17433B] text-white text-[14px] font-bold hover:bg-[#2A6E61] transition-colors"
                >
                  <span>About Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticWrap>
              <a
                href="/careers"
                onClick={nav('/careers')}
                className="action-link text-[14px] text-[#0E1F1C] hover:text-[#17433B]"
              >
                <span>Join our team</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------
          06. INTERACTIVE CENTRAL FLORIDA COUNTY EXPLORER
      ------------------------------------------------------------ */}
      <section id="service-area" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionReveal variant="left">
              <p className="text-[13px] font-bold text-[#2A6E61] uppercase tracking-[0.06em]">
                Service Area
              </p>
            </SectionReveal>
            <MaskedHeadline
              as="h2"
              text="Local care across"
              accent="4 counties."
              accentClassName="text-[#2A6E61]"
              className="font-display text-[clamp(2.1rem,3.8vw,3.2rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0E1F1C]"
            />

            {/* Interactive County Selector */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select a county">
              {HOME_CARE_POSITIONS.map((c) => {
                const isSelected = c.id === selectedCountyId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCountyId(c.id)}
                    className={`relative px-4 py-2.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#17433B] bg-[#EEF5F3] hover:bg-[#DCEBE6]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeCountyChip"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#17433B] -z-0"
                      />
                    )}
                    <span className="relative z-10">{c.county.replace(' County', '')}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCounty.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              >
                <SpotlightCard className="rounded-[24px] bg-[#EEF5F3] border border-[#CBDCD7] p-7 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-[24px] font-bold text-[#0E1F1C]">
                      {selectedCounty.county}
                    </h3>
                    <span className="font-mono text-[12px] font-semibold text-[#2A6E61]">
                      Central Florida
                    </span>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#405551]">
                    Serving communities including <strong className="text-[#0E1F1C]">{selectedCounty.cities}</strong>.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-5 text-[14px]">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center gap-2 font-mono font-bold text-[#17433B] hover:text-[#2A6E61]"
                    >
                      <Phone className="w-4 h-4 text-[#E59B11]" />
                      <span>{SITE_INFO.phone}</span>
                    </a>
                    <a
                      href="/careers"
                      onClick={nav('/careers')}
                      className="action-link text-[#17433B]"
                    >
                      <span>View openings</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Stylized Region Map SVG */}
          <SectionReveal variant="scale" className="lg:col-span-6">
            <TiltFrame maxAngle={4} glare={false}>
              <div className="hero-teal-canvas relative rounded-[30px] p-8 sm:p-10 text-white shadow-[0_28px_70px_-28px_rgba(13,41,36,0.45)] overflow-hidden">
                <AmbientAurora />
                <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/15">
                  <div>
                    <p className="text-[12px] font-semibold text-[#F5B841]">Clermont Headquarters</p>
                    <p className="text-[14px] text-white/85">{SITE_INFO.fullAddress}</p>
                  </div>
                  <a
                    href={SITE_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#F5B841] hover:underline shrink-0"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Directions</span>
                  </a>
                </div>

                <svg
                  viewBox="0 0 360 220"
                  className="w-full h-auto mt-4 select-none"
                  role="img"
                  aria-label="Interactive map showing Citrus, Hernando, Sumter, and Lake counties"
                >
                  {/* Subtle decorative contour arcs */}
                  <path
                    d="M40 190 Q 95 40, 210 38 T 330 140"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />
                  {/* Connecting network lines between the 4 counties */}
                  <line x1="112" y1="84" x2="186" y2="116" stroke="rgba(245,184,65,0.4)" strokeWidth="2" />
                  <line x1="120" y1="146" x2="186" y2="116" stroke="rgba(245,184,65,0.4)" strokeWidth="2" />
                  <line x1="186" y1="116" x2="256" y2="126" stroke="rgba(245,184,65,0.6)" strokeWidth="2.5" />
                  <line x1="112" y1="84" x2="120" y2="146" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

                  {HOME_CARE_POSITIONS.map((c) => {
                    const pos = COUNTY_COORDS[c.id];
                    const active = c.id === selectedCountyId;
                    return (
                      <g
                        key={c.id}
                        onClick={() => setSelectedCountyId(c.id)}
                        className="cursor-pointer"
                      >
                        <motion.circle
                          cx={pos.cx}
                          cy={pos.cy}
                          r={active ? 30 : 18}
                          fill={active ? 'rgba(229,155,17,0.22)' : 'rgba(255,255,255,0.08)'}
                          animate={{ r: active ? 32 : 16, opacity: active ? 1 : 0.6 }}
                          transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                        />
                        <circle
                          cx={pos.cx}
                          cy={pos.cy}
                          r={active ? 11 : 7}
                          fill={active ? '#F5B841' : '#ffffff'}
                          stroke="#0D2924"
                          strokeWidth="3"
                        />
                        <text
                          x={pos.labelX}
                          y={pos.labelY}
                          textAnchor="middle"
                          fill={active ? '#F5B841' : 'rgba(255,255,255,0.85)'}
                          fontSize={active ? '14' : '12'}
                          fontWeight="700"
                          fontFamily="Bricolage Grotesque, sans-serif"
                        >
                          {c.county.replace(' County', '')}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </TiltFrame>
          </SectionReveal>
        </div>
      </section>

      {/* ------------------------------------------------------------
          07. FULL-BLEED PARALLAX CPR SPOTLIGHT + INTERACTIVE COURSE PREVIEW
      ------------------------------------------------------------ */}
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
              <div className="inline-flex items-center gap-2 text-[13px] font-bold text-[#F5B841]">
                <HeartPulse className="w-4 h-4 text-[#D62828]" />
                <span>AHA BLS &amp; CPR Certification</span>
              </div>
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

      {/* ------------------------------------------------------------
          08. SCROLL-ILLUMINATED MISSION QUOTE BAND
      ------------------------------------------------------------ */}
      <section id="mission" className="hero-teal-canvas relative py-24 lg:py-32 text-white overflow-hidden">
        <AmbientAurora />
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 text-center space-y-10 relative z-10">
          <SectionReveal variant="rise">
            <p className="text-[13px] font-bold text-[#F5B841] uppercase tracking-[0.08em]">
              Our Mission
            </p>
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
              <p className="text-[13px] font-bold text-[#2A6E61] uppercase tracking-[0.06em]">
                Stories from Clients
              </p>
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
                <p className="text-[13px] font-bold text-[#F5B841] uppercase tracking-[0.06em]">
                  Let&rsquo;s Talk
                </p>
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
                  After hours: {SITE_INFO.afterHoursPhone}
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