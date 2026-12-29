'use client';

import React from 'react';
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

      {/* Each question and its answer read as two sides of a conversation */}
      <section className="bg-white py-16 lg:py-24 overflow-x-clip">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
          <div className="space-y-12 lg:space-y-16">
            {FAQS.map((item) => (
              <div key={item.id} className="flex flex-col gap-3">
                <h2 className="self-start max-w-[92%] sm:max-w-[80%] rounded-[26px] rounded-bl-[4px] bg-[#F5B841] px-6 py-4 lg:px-8 lg:py-5 font-display text-[20px] lg:text-[24px] font-bold leading-[1.3] text-[#0D2924] text-balance">
                  {item.question}
                </h2>
                <SectionReveal variant="right" className="self-end max-w-[92%] sm:max-w-[80%]">
                  <p className="rounded-[26px] rounded-br-[4px] bg-[#17433B] px-6 py-5 lg:px-8 lg:py-6 text-[17px] lg:text-[19px] leading-[1.6] text-white">
                    <PhoneText text={item.answer} />
                  </p>
                </SectionReveal>
              </div>
            ))}
          </div>

          <p className="mt-16 lg:mt-20 text-center text-[17px] lg:text-[20px] leading-relaxed text-[#405551]">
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
