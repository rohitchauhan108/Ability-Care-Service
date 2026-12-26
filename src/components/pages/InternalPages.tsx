'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  CPR_COURSES,
  EMPLOYEE_FORMS,
  ENROLLMENT_STEPS,
  EXTERNAL_RESOURCES,
  FEEDBACK_THEMES,
  HOME_CARE_COMPENSATION,
  HOME_CARE_POSITIONS,
  HOME_CARE_REQUIREMENTS,
  HOME_HEALTH_APPLICATIONS,
  IMAGES,
  PHILOSOPHY_PILLARS,
  REAL_LINKS,
  RESOURCE_GROUPS,
  SERVICES,
  SITE_INFO,
  SOCIAL_LINKS,
  TEAM_DISCIPLINES,
} from '../../data/siteData';
import { ServiceIconBySlug } from '../icons/CareIcons';
import { MotionImage } from '../ui/MotionImage';
import { InquiryForm } from '../ui/Forms';
import {
  AmbientAurora,
  ClipReveal,
  MaskedHeadline,
  SectionReveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
  TiltFrame,
} from '../ui/SectionEffects';
import { SectionLabel } from '../ui/SectionLabel';

interface NavProps {
  onNavigate: (path: string) => void;
}

/** Rich Patterned Hero Header used across every internal page */
function PatternedHero({
  eyebrow,
  title,
  accent,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle: string;
  image?: string;
}) {
  return (
    <section className="hero-teal-canvas relative pt-[148px] lg:pt-[162px] pb-20 lg:pb-24 text-white overflow-hidden">
      <AmbientAurora />
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10 grid lg:grid-cols-12 gap-10 items-center">
        <div className={`${image ? 'lg:col-span-7' : 'lg:col-span-9'} space-y-4`}>
          <SectionReveal immediate variant="left">
            <SectionLabel tone="dark">{eyebrow}</SectionLabel>
          </SectionReveal>
          <MaskedHeadline
            as="h1"
            immediate
            text={title}
            accent={accent}
            className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em]"
          />
          <SectionReveal immediate variant="blur" delay={0.14}>
            <p className="text-[17px] leading-[1.6] text-white/80 max-w-[52ch]">{subtitle}</p>
          </SectionReveal>
        </div>

        {image && (
          <div className="lg:col-span-5">
            <ClipReveal immediate delay={0.16} className="rounded-[24px] border border-white/15 shadow-2xl">
              <TiltFrame maxAngle={5}>
                <MotionImage src={image} alt={title} aspectClass="aspect-[16/10]" priority />
              </TiltFrame>
            </ClipReveal>
          </div>
        )}
      </div>

      <svg
        viewBox="0 0 1440 60"
        fill="none"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-10 sm:h-12 text-white"
        aria-hidden="true"
      >
        <path d="M0 60V24C400 70 1040 -14 1440 30V60H0Z" fill="currentColor" />
      </svg>
    </section>
  );
}

/* ------------------------------------------------------------
   ABOUT PAGE
------------------------------------------------------------ */
export function AboutPage({ onNavigate }: NavProps) {
  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="About Us"
        title="Grounded in Clermont."
        accent="Built for Home."
        subtitle="Screened, trained clinicians bringing compassionate care across Hernando, Lake, Sumter, and Citrus counties."
        image={IMAGES.careersCareTeam}
      />

      <section className="py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <ClipReveal direction="left" className="lg:col-span-6 rounded-[24px] shadow-lg">
            <TiltFrame maxAngle={4}>
              <MotionImage src={IMAGES.heroCareHome} alt="Caregiver smiling beside an older adult" aspectClass="aspect-[4/3]" imgClassName="object-top" />
            </TiltFrame>
          </ClipReveal>
          <SectionReveal variant="right" className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-[36px] font-extrabold text-[#0E1F1C] leading-tight">
              A trusted alternative to facility care
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#405551]">
              Every nurse, therapist, aide, and companion completes thorough background checks, licensing verification, and ongoing hands-on training.
            </p>
            <div className="flex flex-wrap gap-6 pt-3 border-t border-[#E4ECEA] font-mono text-[13px] text-[#17433B]">
              <span>{SITE_INFO.licenseAhca}</span>
              <span>·</span>
              <span>{SITE_INFO.medicareCcn}</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/enrollment')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#17433B] text-white text-[14px] font-bold hover:bg-[#2A6E61] transition-colors cursor-pointer"
            >
              <span>Set an Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </SectionReveal>
        </div>
      </section>

      <section className="section-pattern-mist py-20">
        <StaggerGroup className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-wrap justify-between gap-8" stagger={0.07}>
          {TEAM_DISCIPLINES.map((d) => (
            <StaggerItem key={d.id} className="space-y-1">
              <span className="font-mono text-[12px] font-bold text-[#E59B11]">{d.number}</span>
              <h3 className="font-display text-[20px] font-bold text-[#0E1F1C]">{d.role}</h3>
              <p className="text-[13px] text-[#5C726D]">{d.credentials}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   MISSION PAGE
------------------------------------------------------------ */
export function MissionPage({ onNavigate }: NavProps) {
  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="Mission Statement"
        title="Ethics, Dignity &"
        accent="Quality of Life."
        subtitle="The guiding promise behind every visit we make."
      />
      <section className="py-20 bg-white">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 lg:px-10 text-center space-y-10">
          <blockquote className="font-display text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold leading-[1.3] text-[#0E1F1C]">
            &ldquo;{SITE_INFO.fullMission}&rdquo;
          </blockquote>
          <div className="flex flex-wrap justify-center gap-6 pt-6 border-t border-[#E4ECEA]">
            {PHILOSOPHY_PILLARS.map((p) => (
              <span key={p.number} className="font-display text-[20px] font-bold text-[#2A6E61]">
                {p.title}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#17433B] text-white text-[14px] font-bold hover:bg-[#2A6E61] cursor-pointer"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   SERVICES DIRECTORY PAGE (ALL 8 WITH UNIQUE PHOTOGRAPHS)
------------------------------------------------------------ */
export function ServicesDirectoryPage({ onNavigate }: NavProps) {
  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="Care Directory"
        title="Home Health &"
        accent="Personal Care."
        subtitle="Eight dedicated programs tailored to comfort, recovery, and independence."
        image={IMAGES.heroAbilityMovement}
      />

      <section className="py-20 section-pattern-grid">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-20">
          {SERVICES.map((service, idx) => (
            <div
              key={service.slug}
              className="grid lg:grid-cols-12 gap-10 items-center"
            >
              <ClipReveal
                direction={idx % 2 === 1 ? 'right' : 'left'}
                className={`lg:col-span-6 rounded-[26px] shadow-lg ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <TiltFrame maxAngle={4}>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${service.slug}`);
                    }}
                    className="block rounded-[26px] overflow-hidden group"
                  >
                    <MotionImage
                      src={service.image}
                      alt={service.imageAlt}
                      aspectClass="aspect-[16/10]"
                      imgClassName="group-hover:scale-105"
                    />
                  </a>
                </TiltFrame>
              </ClipReveal>
              <SectionReveal
                variant={idx % 2 === 1 ? 'left' : 'right'}
                className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
              >
                <div className="flex items-center gap-3 text-[#2A6E61]">
                  <ServiceIconBySlug slug={service.slug} className="w-8 h-8" />
                  <span className="font-mono text-[13px] font-bold">
                    {service.number} · {service.categoryLabel}
                  </span>
                </div>
                <h2 className="font-display text-[34px] font-extrabold text-[#0E1F1C]">
                  {service.title}
                </h2>
                <p className="text-[16px] text-[#405551] max-w-[44ch]">{service.description}</p>
                <a
                  href={`/services/${service.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${service.slug}`);
                  }}
                  className="action-link text-[15px] text-[#17433B] pt-1"
                >
                  <span>View details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </SectionReveal>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   SERVICE DETAIL PAGE
------------------------------------------------------------ */
export function ServiceDetailPage({ slug, onNavigate }: { slug: string } & NavProps) {
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow={`${service.number} · ${service.categoryLabel}`}
        title={service.title}
        subtitle={service.description}
        image={service.image}
      />

      <section className="py-20 section-pattern-mist">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-8">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#17433B] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All services</span>
            </a>

            <div className="space-y-4">
              <h2 className="font-display text-[28px] font-bold text-[#0E1F1C]">What’s included</h2>
              <ul className="space-y-3">
                {service.focusPoints.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-[16px] text-[#0E1F1C]">
                    <span className="w-6 h-6 rounded-full bg-[#17433B] text-[#F5B841] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-[#CBDCD7]">
              <div>
                <h3 className="font-display text-[18px] font-bold text-[#0E1F1C] mb-1">Best for</h3>
                <p className="text-[14px] text-[#405551]">{service.whoItHelps}</p>
              </div>
              <div>
                <h3 className="font-display text-[18px] font-bold text-[#0E1F1C] mb-1">Getting started</h3>
                <p className="text-[14px] text-[#405551]">{service.howVisitsWork}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-[26px] p-8 sm:p-10 shadow-lg">
            <h3 className="font-display text-[26px] font-bold text-[#0E1F1C] mb-5">
              Request {service.shortTitle}
            </h3>
            <InquiryForm variant="enrollment" defaultService={service.title} />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <h2 className="font-display text-[28px] font-bold text-[#0E1F1C]">More care options</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {others.map((item) => (
              <a
                key={item.slug}
                href={`/services/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/services/${item.slug}`);
                }}
                className="group relative rounded-2xl overflow-hidden aspect-[16/10] block"
              >
                <img src={item.image} alt={item.imageAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2924]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="font-mono text-[11px] text-[#F5B841]">{item.number}</p>
                  <h3 className="font-display text-[22px] font-bold">{item.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   AHA CPR INFORMATION PAGE
------------------------------------------------------------ */
export function CprPage() {
  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="AHA Training Site"
        title="BLS & CPR"
        accent="Certification."
        subtitle="Hands-on classes at our Clermont office—or on-site at your facility."
        image={IMAGES.cprTraining}
      />

      <section className="py-20 section-pattern-mist">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="grid lg:grid-cols-3 gap-8">
            {CPR_COURSES.map((c) => (
              <div key={c.id} className="bg-white rounded-[24px] p-8 shadow-sm space-y-3 border border-[#DCEBE6]">
                <p className="font-mono text-[12px] font-bold text-[#D62828]">
                  {c.number} · {c.duration}
                </p>
                <h2 className="font-display text-[24px] font-bold text-[#0E1F1C]">{c.title}</h2>
                <p className="text-[15px] text-[#405551]">{c.description}</p>
                <p className="text-[13px] text-[#5C726D] pt-2 border-t border-[#E4ECEA]">{c.audience}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[28px] p-8 sm:p-12 grid lg:grid-cols-12 gap-10 items-start shadow-md">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-display text-[30px] font-bold text-[#0E1F1C]">Register for a class</h3>
              <p className="text-[15px] text-[#405551]">
                Need a class within 24 hours? Call{' '}
                <a href={SITE_INFO.phoneHref} className="font-mono font-bold text-[#17433B] underline">
                  {SITE_INFO.phone}
                </a>.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={REAL_LINKS.cprCalendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-link text-[14px] text-[#17433B]"
                >
                  <span>Official Course Calendar &amp; Register</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={REAL_LINKS.locationPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-link text-[14px] text-[#17433B]"
                >
                  <span>Directions to Clermont training site</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <InquiryForm variant="contact" defaultService="AHA CPR / BLS Classes" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   ENROLLMENT PAGE
------------------------------------------------------------ */
export function EnrollmentPage() {
  const [mode, setMode] = useState<'enrollment' | 'referral'>('enrollment');

  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="Enrollment & Referrals"
        title="Start Care in"
        accent="Four Easy Steps."
        subtitle="Request a family consultation or submit a physician referral."
      />

      <section className="py-16 section-pattern-mist">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ENROLLMENT_STEPS.map((s) => (
            <div key={s.number} className="space-y-2">
              <span className="font-mono text-[14px] font-bold text-[#E59B11]">{s.number}</span>
              <h2 className="font-display text-[22px] font-bold text-[#0E1F1C]">{s.title}</h2>
              <p className="text-[14px] text-[#405551]">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8 lg:px-10 space-y-7">
          <div className="inline-flex p-1.5 rounded-full bg-[#EEF5F3] gap-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'enrollment'}
              onClick={() => setMode('enrollment')}
              className={`px-5 py-2.5 rounded-full text-[13px] font-bold cursor-pointer ${
                mode === 'enrollment' ? 'bg-[#17433B] text-white' : 'text-[#405551]'
              }`}
            >
              Patient / Family
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'referral'}
              onClick={() => setMode('referral')}
              className={`px-5 py-2.5 rounded-full text-[13px] font-bold cursor-pointer ${
                mode === 'referral' ? 'bg-[#17433B] text-white' : 'text-[#405551]'
              }`}
            >
              Physician Referral
            </button>
          </div>
          <InquiryForm variant={mode} />
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   CAREERS PAGE (REAL LINKS, APPLICATIONS & 4-COUNTY POSITIONS)
------------------------------------------------------------ */
export function CareersPage() {
  const [track, setTrack] = useState<'home-health' | 'home-care'>('home-health');

  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="Careers"
        title="Please Select a"
        accent="Department to Apply."
        subtitle="Home Health clinical applications (PT, OT, ST & Skilled Nursing) and Open Home Care positions (CNAs & HHAs) across four Florida counties."
        image={IMAGES.companionHome}
      />

      <section className="py-16 lg:py-24 section-pattern-mist">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          {/* Department Selector Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap p-1.5 rounded-full bg-white border border-[#CBDCD7] gap-1" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={track === 'home-health'}
                onClick={() => setTrack('home-health')}
                className={`px-5 py-2.5 rounded-full text-[13px] font-bold cursor-pointer transition-all ${
                  track === 'home-health' ? 'bg-[#17433B] text-white' : 'text-[#405551] hover:text-[#0E1F1C]'
                }`}
              >
                Home Health (PT, OT, ST, &amp; Skilled Nursing)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={track === 'home-care'}
                onClick={() => setTrack('home-care')}
                className={`px-5 py-2.5 rounded-full text-[13px] font-bold cursor-pointer transition-all ${
                  track === 'home-care' ? 'bg-[#17433B] text-white' : 'text-[#405551] hover:text-[#0E1F1C]'
                }`}
              >
                Home Care (CNAs &amp; HHAs)
              </button>
            </div>

            <a
              href={REAL_LINKS.careers}
              target="_blank"
              rel="noopener noreferrer"
              className="action-link text-[13px] text-[#17433B]"
            >
              <span>Official Careers Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Real Contact & Hours Sidebar (Matching Screenshot!) */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-white border border-[#DCEBE6] rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-[20px] font-bold text-[#0E1F1C]">
                  Contact <span className="text-[#D62828]">Information</span>
                </h2>
                <div className="space-y-3 text-[14px] text-[#405551]">
                  <div>
                    <p className="font-semibold text-[#0E1F1C]">{SITE_INFO.addressLine1}</p>
                    <p>{SITE_INFO.addressLine2}</p>
                    <a
                      href={REAL_LINKS.locationPage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-bold text-[#D62828] hover:underline mt-1"
                    >
                      <span>View Map &amp; Directions</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="pt-2 border-t border-[#E4ECEA] space-y-1 font-mono text-[13px]">
                    <p>
                      Phone:{' '}
                      <a href={SITE_INFO.phoneHref} className="font-bold text-[#0E1F1C] hover:text-[#17433B]">
                        {SITE_INFO.phone}
                      </a>
                    </p>
                    <p>
                      After Hours:{' '}
                      <a href={SITE_INFO.afterHoursHref} className="font-bold text-[#0E1F1C] hover:text-[#17433B]">
                        {SITE_INFO.afterHoursPhone}
                      </a>
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#E4ECEA]">
                    <p className="text-[12px] text-[#5C726D]">Email:</p>
                    <a
                      href={SITE_INFO.emailHref}
                      className="font-semibold text-[#17433B] hover:underline break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Business Hours Card */}
              <div className="bg-[#FEF5E3] border border-[#F2DAA5] rounded-2xl p-5 flex items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-[#E59B11]/20 text-[#9A6305] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </span>
                <div className="text-[14px]">
                  <p className="font-bold text-[#9A6305]">Business Hours:</p>
                  <p className="font-semibold text-[#0E1F1C]">{SITE_INFO.hoursWeekday}</p>
                  <p className="text-[#405551]">{SITE_INFO.hoursWeekend}</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white border border-[#DCEBE6] text-[13px] font-bold text-[#17433B] hover:border-[#17433B] transition-colors"
                  >
                    <span>{soc.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            </aside>

            {/* Right Real Career Listings & Official Application Links */}
            <div className="lg:col-span-8">
              {track === 'home-health' ? (
                <div className="space-y-5">
                  <div className="space-y-2 pb-2">
                    <h2 className="font-display text-[30px] font-extrabold text-[#0E1F1C]">
                      Home Health Applications
                    </h2>
                    <p className="text-[15px] text-[#405551]">
                      Start with the General Application, then complete the skills self-assessment for your discipline below (official Cognito Forms portals).
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {HOME_HEALTH_APPLICATIONS.map((app) => (
                      <a
                        key={app.id}
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#DCEBE6] rounded-2xl p-6 hover:border-[#17433B] hover:shadow-md transition-all"
                      >
                        <div className="space-y-1">
                          <span className="font-mono text-[11px] font-bold text-[#2A6E61] uppercase">
                            {app.step}
                          </span>
                          <h3 className="font-display text-[20px] font-bold text-[#0E1F1C] group-hover:text-[#17433B]">
                            {app.title}
                          </h3>
                          <p className="text-[14px] text-[#405551]">{app.description}</p>
                        </div>
                        <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#17433B] text-white text-[13px] font-bold shrink-0 self-start sm:self-center group-hover:bg-[#2A6E61] transition-colors">
                          <span>Open Form</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-display text-[30px] font-extrabold text-[#0E1F1C]">
                      Open Home Care Positions (CNAs &amp; HHAs)
                    </h2>
                    <p className="text-[15px] text-[#405551]">
                      {HOME_CARE_COMPENSATION}
                    </p>
                  </div>

                  {/* 4 Real County Positions */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {HOME_CARE_POSITIONS.map((pos) => (
                      <div
                        key={pos.id}
                        className="bg-white border border-[#DCEBE6] rounded-2xl p-6 flex flex-col justify-between gap-5"
                      >
                        <div className="space-y-2">
                          <p className="font-mono text-[11px] font-bold text-[#E59B11] uppercase">
                            {pos.status}
                          </p>
                          <h3 className="font-display text-[21px] font-bold text-[#0E1F1C]">
                            {pos.title}
                          </h3>
                          <p className="text-[14px] text-[#405551]">
                            <strong className="text-[#0E1F1C]">Areas:</strong> {pos.cities}
                          </p>
                        </div>
                        <a
                          href={`${SITE_INFO.emailHref}?subject=${encodeURIComponent(`Application: ${pos.title}`)}`}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#17433B] text-white text-[13px] font-bold hover:bg-[#2A6E61] transition-colors"
                        >
                          <span>Apply via Email</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* Real Qualifications Checklist */}
                  <div className="bg-white border border-[#DCEBE6] rounded-2xl p-7 space-y-4">
                    <h3 className="font-display text-[22px] font-bold text-[#0E1F1C]">
                      Ideal Candidate Requirements
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-3 text-[14px] text-[#0E1F1C]">
                      {HOME_CARE_REQUIREMENTS.map((req) => (
                        <li key={req} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#2A6E61] mt-0.5 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 border-t border-[#E4ECEA] flex flex-wrap gap-5 text-[13px]">
                      <a
                        href={REAL_LINKS.openPositions}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link text-[#17433B]"
                      >
                        <span>View official open positions page</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   RESOURCES & SURVEY PAGE
------------------------------------------------------------ */
export function ResourcesPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="Resources"
        title="Helpful Links &"
        accent="Family Support."
        subtitle="Trusted health organizations, caregiver support, and forms for our team, all in one place."
        image={IMAGES.storyHealingHome}
      />

      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16 lg:space-y-20">
          {RESOURCE_GROUPS.map((group) => (
            <div key={group.id} className="grid lg:grid-cols-12 gap-6 lg:gap-12">
              <div className="lg:col-span-4">
                <SectionReveal variant="left">
                  <h2 className="font-display text-[30px] sm:text-[36px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0E1F1C] text-balance">
                    {group.title}
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.6] text-[#405551] max-w-[38ch]">{group.intro}</p>
                </SectionReveal>
              </div>
              <ul className="lg:col-span-8 border-t border-[#CBDCD7]">
                {EXTERNAL_RESOURCES.filter((res) => res.group === group.id).map((res) => (
                  <li key={res.url} className="border-b border-[#CBDCD7]">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-5 py-5 sm:px-4 rounded-lg hover:bg-[#EEF5F3] transition-colors"
                    >
                      <span className="min-w-0">
                        <span className="block font-display text-[20px] sm:text-[22px] font-bold text-[#0E1F1C] group-hover:text-[#2A6E61] transition-colors">
                          {res.name}
                        </span>
                        <span className="block mt-1 text-[16px] text-[#405551]">{res.description}</span>
                        <span className="block mt-1 text-[14px] font-semibold text-[#2A6E61]">
                          {new URL(res.url).hostname.replace(/^www\./, '')}
                        </span>
                      </span>
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#EEF5F3] text-[#17433B] shrink-0 group-hover:bg-[#17433B] group-hover:text-white transition-colors">
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20 lg:pb-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="hero-teal-canvas rounded-[28px] text-white p-8 sm:p-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <SectionLabel tone="dark">For Our Employees</SectionLabel>
              <h2 className="font-display text-[30px] sm:text-[36px] font-extrabold leading-[1.08]">Weekly forms</h2>
              <p className="text-[16px] leading-[1.6] text-white/80 max-w-[42ch]">
                Choose the form for the county you work in. You&rsquo;ll need your access code.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {EMPLOYEE_FORMS.map((form) => (
                <a
                  key={form.url}
                  href={form.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-6 text-[#0E1F1C] hover:bg-[#FDF0D0] transition-colors"
                >
                  <span>
                    <span className="block text-[14px] font-semibold text-[#2A6E61]">Employee Weekly Form</span>
                    <span className="block mt-1 font-display text-[20px] font-bold leading-snug">{form.counties}</span>
                  </span>
                  <ExternalLink className="w-5 h-5 text-[#2A6E61] shrink-0" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 section-pattern-mist">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-[760px] mx-auto bg-white rounded-[28px] p-8 sm:p-10 shadow-md space-y-5">
            <h2 className="font-display text-[28px] font-bold text-[#0E1F1C]">Client Satisfaction Survey</h2>
            {sent ? (
              <p className="text-[15px] font-semibold text-[#17433B]" role="status">
                Thank you for your feedback!
              </p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                <textarea required rows={3} placeholder="Share what went well or how we can improve..." className="w-full rounded-xl border border-[#CBDCD7] px-4 py-3 outline-none focus:border-[#17433B] resize-none" />
                <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#17433B] text-white text-[14px] font-bold hover:bg-[#2A6E61] cursor-pointer">
                  <span>Submit Feedback</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   TESTIMONIALS PAGE
------------------------------------------------------------ */
export function TestimonialsPage({ onNavigate }: NavProps) {
  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="Stories from Clients"
        title="Real Feedback"
        accent="Themes."
        subtitle="Verified impressions from patients and families—never fabricated reviews."
      />
      <section className="py-20 section-pattern-mist">
        <StaggerGroup className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12" stagger={0.1}>
          {FEEDBACK_THEMES.map((item) => (
            <StaggerItem key={item.id}>
              <blockquote className="space-y-3 border-b border-[#CBDCD7] pb-10">
                <p className="text-[13px] font-bold text-[#2A6E61]">{item.theme}</p>
                <p className="font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-bold text-[#0E1F1C]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="text-[13px] text-[#5C726D]">{item.source}</p>
              </blockquote>
            </StaggerItem>
          ))}
          <button
            type="button"
            onClick={() => onNavigate('/resources')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#17433B] text-white text-[14px] font-bold hover:bg-[#2A6E61] cursor-pointer"
          >
            <span>Share Your Experience</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </StaggerGroup>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------
   CONTACT PAGE
------------------------------------------------------------ */
export function ContactPage() {
  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="Contact Us"
        title="Speak With Our"
        accent="Clermont Team."
        subtitle="Call, email, or visit Monday through Friday, 9am – 5pm."
      />

      <section className="py-20 section-pattern-mist">
        <SectionReveal variant="scale" className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 rounded-[32px] overflow-hidden shadow-xl">
          <div className="lg:col-span-5 hero-teal-canvas relative overflow-hidden text-white p-10 text-[15px]">
            <AmbientAurora />
            <div className="relative z-10 space-y-6">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#F5B841] mt-0.5" />
                <div>
                  <a href={SITE_INFO.phoneHref} className="font-mono font-bold block">{SITE_INFO.phone}</a>
                  <p className="text-[13px] text-white/75 font-mono">After hours: {SITE_INFO.afterHoursPhone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#F5B841] mt-0.5 shrink-0" />
                <a href={SITE_INFO.emailHref} className="break-all">{SITE_INFO.email}</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F5B841] mt-0.5 shrink-0" />
                <a href={SITE_INFO.mapUrl} target="_blank" rel="noopener noreferrer">{SITE_INFO.fullAddress}</a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#F5B841] mt-0.5 shrink-0" />
                <p>{SITE_INFO.hoursWeekday} · {SITE_INFO.hoursWeekend}</p>
              </div>
              <div className="pt-4 border-t border-white/15 flex flex-wrap gap-3">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/12 text-[13px] font-semibold text-white hover:bg-[#E59B11] hover:text-[#0D2924] transition-colors"
                  >
                    <span>{soc.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 bg-white p-8 sm:p-12">
            <InquiryForm variant="contact" />
          </div>
        </div>
        </SectionReveal>
      </section>
    </div>
  );
}