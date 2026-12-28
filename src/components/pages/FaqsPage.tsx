'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Phone, Plus } from 'lucide-react';
import { CPR_CLASSES_ENABLED, IMAGES, SITE_INFO } from '../../data/siteData';
import { MotionImage } from '../ui/MotionImage';
import {
  AmbientAurora,
  ClipReveal,
  MagneticWrap,
  MaskedHeadline,
  SectionReveal,
  SpotlightCard,
  TiltFrame,
} from '../ui/SectionEffects';
import { SectionLabel } from '../ui/SectionLabel';

type FaqCategory = 'all' | 'home-health' | 'home-care' | 'cpr' | 'getting-started';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}

const ALL_FAQS: FaqItem[] = [
  {
    id: 'counties',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    question: 'Which counties does Ability Care Services serve?',
    answer:
      'We are headquartered in Clermont, FL and serve Hernando, Lake, Sumter, and Citrus counties.',
  },
  {
    id: 'medicare',
    category: 'home-health',
    categoryLabel: 'Home Health',
    question: 'Is Ability Care Services Medicare-certified and accredited?',
    answer:
      'Yes. We are a Medicare-certified home health provider, accredited by the Accreditation Commission for Health Care (ACHC) and licensed in Florida.',
  },
  {
    id: 'referral',
    category: 'home-health',
    categoryLabel: 'Home Health',
    question: 'Do I need a doctor’s referral for home health services?',
    answer:
      'Skilled nursing, physical therapy, occupational therapy, speech therapy, and home health aide services typically require a physician order. Non-medical companion, homemaker, and appointment support can be arranged directly.',
  },
  {
    id: 'screening',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    question: 'How are nurses, therapists, and caregivers screened?',
    answer:
      'Every professional undergoes extensive background checks, state requirement screening, training verification, and regular hands-on competency demonstrations.',
  },
  {
    id: 'services-difference',
    category: 'home-care',
    categoryLabel: 'Home Care',
    question: 'What is the difference between Home Health and Home Care?',
    answer:
      'Home Health delivers clinical, physician-ordered care such as nursing and PT/OT/ST. Home Care focuses on everyday support including companionship, light housekeeping, errands, and appointment accompaniment.',
  },
  {
    id: 'appointment-companion',
    category: 'home-care',
    categoryLabel: 'Home Care',
    question: 'Can a caregiver accompany my loved one to doctor visits?',
    answer:
      'Yes. Our Appointment Companion service provides steady accompaniment to scheduled medical visits, check-in help, and clear notes shared back with family.',
  },
  {
    id: 'after-hours',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    question: 'What if I have an urgent question outside office hours?',
    answer:
      `Our main office is open ${SITE_INFO.hoursWeekday} (${SITE_INFO.phone}). For urgent needs outside business hours, call the same number. Always dial 911 for medical emergencies.`,
  },
  {
    id: 'cpr-location',
    category: 'cpr',
    categoryLabel: 'CPR Classes',
    question: 'Where are AHA BLS & CPR classes held?',
    answer:
      'We hold classes at our Clermont training site (635 W. Highway 50, Suite E)—or our instructors can come directly to your facility or group.',
  },
  {
    id: 'cpr-blended',
    category: 'cpr',
    categoryLabel: 'CPR Classes',
    question: 'How does the Heartcode BLS blended option work?',
    answer:
      'Complete the self-paced online portion through the American Heart Association website, bring your completion certificate, and finish your 30–45 minute hands-on skills check with us.',
  },
  {
    id: 'cpr-24h',
    category: 'cpr',
    categoryLabel: 'CPR Classes',
    question: 'Can I book a CPR class starting within 24 hours?',
    answer:
      `For classes starting within 24 hours of a scheduled time, please call our office directly at ${SITE_INFO.phone} to check instructor availability.`,
  },
  {
    id: 'start-care',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    question: 'How quickly can services begin once I reach out?',
    answer:
      'Call 352-227-1411 or submit our enrollment form. Our coordinators review coverage, confirm any physician orders, and schedule an in-home assessment to get your care plan started.',
  },
];

const FAQS = ALL_FAQS.filter((f) => CPR_CLASSES_ENABLED || f.category !== 'cpr');

const CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'getting-started', label: 'Getting Started' },
  { id: 'home-health', label: 'Home Health' },
  { id: 'home-care', label: 'Home Care' },
  ...(CPR_CLASSES_ENABLED ? [{ id: 'cpr' as const, label: 'CPR Classes' }] : []),
];

export function FaqsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return FAQS;
    return FAQS.filter((f) => f.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-white">
      {/* Patterned Deep-Teal Hero */}
      <section className="hero-teal-canvas relative pt-[148px] lg:pt-[162px] pb-20 lg:pb-24 text-white overflow-hidden">
        <AmbientAurora />
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <SectionReveal immediate variant="left">
              <SectionLabel tone="dark">Frequently Asked Questions</SectionLabel>
            </SectionReveal>
            <MaskedHeadline
              as="h1"
              immediate
              text="Clear Answers"
              accent="About Care."
              className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em]"
            />
            <SectionReveal immediate variant="blur" delay={0.14}>
              <p className="text-[17px] leading-[1.6] text-white/80 max-w-[48ch]">
                {CPR_CLASSES_ENABLED
                  ? 'Quick answers on Medicare home health, companion visits, referrals, and AHA CPR classes.'
                  : 'Quick answers on Medicare home health, companion visits, and referrals.'}
              </p>
            </SectionReveal>
          </div>
          <div className="lg:col-span-5">
            <ClipReveal immediate delay={0.16} className="rounded-[24px] border border-white/15 shadow-2xl">
              <TiltFrame maxAngle={5}>
                <MotionImage
                  src={IMAGES.skilledNursing}
                  alt="Nurse answering questions warmly with a senior patient at home"
                  aspectClass="aspect-[16/10]"
                  priority
                />
              </TiltFrame>
            </ClipReveal>
          </div>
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

      {/* Interactive Accordion Section */}
      <section className="section-pattern-mist py-16 lg:py-24">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          {/* Category Filter Tabs */}
          <SectionReveal variant="rise">
            <div
              role="tablist"
              aria-label="Filter FAQs"
              className="flex flex-wrap gap-2 justify-center"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      const first =
                        cat.id === 'all' ? FAQS[0] : FAQS.find((f) => f.category === cat.id);
                      if (first) setOpenId(first.id);
                    }}
                    className={`relative px-5 py-2.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'bg-white text-[#405551] border border-[#CBDCD7] hover:border-[#2A6E61]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="faqActiveTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#17433B] shadow-sm -z-0"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </SectionReveal>

          {/* Accordion List */}
          <motion.div layout className="space-y-3">
            {filtered.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.24) }}
                >
                  <SpotlightCard
                    className={`rounded-2xl border transition-colors bg-white ${
                      isOpen ? 'border-[#17433B] shadow-md' : 'border-[#DCEBE6]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#2A6E61]">
                          {item.categoryLabel}
                        </span>
                        <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[#0E1F1C]">
                          {item.question}
                        </h2>
                      </div>
                      <span
                        className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                          isOpen ? 'bg-[#17433B] text-[#F5B841]' : 'bg-[#EEF5F3] text-[#17433B]'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 text-[15px] leading-[1.7] text-[#405551] border-t border-[#EEF5F3] pt-4">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Compact Still Have Questions CTA */}
      <section className="py-16 bg-white">
        <SectionReveal variant="scale" className="max-w-[1000px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="hero-teal-canvas relative overflow-hidden text-white rounded-[28px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <AmbientAurora />
            <div className="relative z-10 space-y-1.5">
              <h2 className="font-display text-[28px] sm:text-[32px] font-extrabold">
                Still have a question?
              </h2>
              <p className="text-[15px] text-white/80">
                Speak directly with our Clermont office team.
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap gap-3">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#17433B] font-mono text-[14px] font-bold hover:bg-[#EEF5F3]"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_INFO.phone}</span>
              </a>
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E59B11] text-[#0D2924] text-[14px] font-bold hover:bg-[#F5B841] cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </MagneticWrap>
            </div>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}