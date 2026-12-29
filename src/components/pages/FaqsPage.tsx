'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { CPR_CLASSES_ENABLED, IMAGES, SITE_INFO } from '../../data/siteData';
import { MotionImage } from '../ui/MotionImage';
import { PhoneText } from '../ui/PhoneText';
import {
  AmbientAurora,
  ClipReveal,
  MaskedHeadline,
  SectionReveal,
  TiltFrame,
} from '../ui/SectionEffects';
import { SectionLabel } from '../ui/SectionLabel';

type FaqCategory = 'home-health' | 'home-care' | 'cpr' | 'getting-started';

interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

const ALL_FAQS: FaqItem[] = [
  {
    id: 'counties',
    category: 'getting-started',
    question: 'Which counties does Ability Care Services serve?',
    answer:
      'We are headquartered in Clermont, FL and serve Hernando, Lake, Sumter, and Citrus counties.',
  },
  {
    id: 'medicare',
    category: 'home-health',
    question: 'Is Ability Care Services licensed in Florida?',
    answer:
      'Yes. Ability Care Services is licensed in Florida.',
  },
  {
    id: 'referral',
    category: 'home-health',
    question: 'Do I need a doctor’s referral for home health services?',
    answer:
      'Skilled nursing, physical therapy, occupational therapy, speech therapy, and home health aide services typically require a physician order. Non-medical companion, homemaker, and appointment support can be arranged directly.',
  },
  {
    id: 'screening',
    category: 'getting-started',
    question: 'How are nurses, therapists, and caregivers screened?',
    answer:
      'Every professional undergoes extensive background checks, state requirement screening, training verification, and regular hands-on competency demonstrations.',
  },
  {
    id: 'services-difference',
    category: 'home-care',
    question: 'What is the difference between Home Health and Home Care?',
    answer:
      'Home Health delivers clinical, physician-ordered care such as nursing and PT/OT/ST. Home Care focuses on everyday support including companionship, light housekeeping, errands, and appointment accompaniment.',
  },
  {
    id: 'appointment-companion',
    category: 'home-care',
    question: 'Can a caregiver accompany my loved one to doctor visits?',
    answer:
      'Yes. Our Appointment Companion service provides steady accompaniment to scheduled medical visits, check-in help, and clear notes shared back with family.',
  },
  {
    id: 'after-hours',
    category: 'getting-started',
    question: 'What if I have an urgent question outside office hours?',
    answer:
      `Our main office is open ${SITE_INFO.hoursWeekday} (${SITE_INFO.phone}). For urgent needs outside business hours, call the same number. Always dial 911 for medical emergencies.`,
  },
  {
    id: 'cpr-location',
    category: 'cpr',
    question: 'Where are AHA BLS & CPR classes held?',
    answer:
      'We hold classes at our Clermont training site (635 W. Highway 50, Suite E)—or our instructors can come directly to your facility or group.',
  },
  {
    id: 'cpr-blended',
    category: 'cpr',
    question: 'How does the Heartcode BLS blended option work?',
    answer:
      'Complete the self-paced online portion through the American Heart Association website, bring your completion certificate, and finish your 30–45 minute hands-on skills check with us.',
  },
  {
    id: 'cpr-24h',
    category: 'cpr',
    question: 'Can I book a CPR class starting within 24 hours?',
    answer:
      `For classes starting within 24 hours of a scheduled time, please call our office directly at ${SITE_INFO.phone} to check instructor availability.`,
  },
  {
    id: 'start-care',
    category: 'getting-started',
    question: 'How quickly can services begin once I reach out?',
    answer:
      'Call 352-227-1411 or submit our enrollment form. Our coordinators review coverage, confirm any physician orders, and schedule an in-home assessment to get your care plan started.',
  },
];

const CATEGORY_ORDER: FaqCategory[] = ['getting-started', 'home-health', 'home-care', 'cpr'];

const FAQS = CATEGORY_ORDER.filter((c) => CPR_CLASSES_ENABLED || c !== 'cpr').flatMap((c) =>
  ALL_FAQS.filter((f) => f.category === c)
);

export function FaqsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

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
              className="font-display text-title-page font-extrabold leading-[1.03] tracking-[-0.03em]"
            />
            <SectionReveal immediate variant="blur" delay={0.14}>
              <p className="text-[16px] leading-[1.6] text-white/80 max-w-[48ch]">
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

      {/* One answer open at a time; the open row turns into a speech bubble */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
          <div className="space-y-4">
            {FAQS.map((item) => {
              const isOpen = item.id === openId;
              return (
                <div
                  key={item.id}
                  className={`rounded-[26px] rounded-bl-[4px] transition-colors duration-300 ${
                    isOpen ? 'bg-[#17433B]' : 'bg-[#EEF5F3] hover:bg-[#DDEBE7]'
                  }`}
                >
                  <h2>
                    <button
                      type="button"
                      id={`faq-q-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className={`w-full flex items-center justify-between gap-5 px-6 py-5 lg:px-8 lg:py-6 text-left cursor-pointer rounded-[26px] rounded-bl-[4px] font-display text-title-medium font-bold leading-[1.3] transition-colors duration-300 ${
                        isOpen ? 'focus-light text-white' : 'text-[#0E1F1C]'
                      }`}
                    >
                      {item.question}
                      <span
                        aria-hidden="true"
                        className={`shrink-0 flex items-center justify-center w-11 h-11 rounded-full transition duration-300 ${
                          isOpen ? 'rotate-45 bg-[#F5B841] text-[#0D2924]' : 'bg-white text-[#17433B]'
                        }`}
                      >
                        <Plus className="w-6 h-6" strokeWidth={2.5} />
                      </span>
                    </button>
                  </h2>
                  <div
                    id={`faq-a-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-q-${item.id}`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-7 lg:px-8 lg:pb-8 lg:pr-28 text-[16px] leading-[1.6] text-white">
                        <PhoneText text={item.answer} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-16 lg:mt-20 text-center text-[16px] leading-relaxed text-[#405551]">
            Have a different question?{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="font-bold text-[#17433B] underline decoration-2 decoration-[#F5B841] underline-offset-[5px] hover:decoration-[#17433B]"
            >
              Send it to our Clermont office
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
