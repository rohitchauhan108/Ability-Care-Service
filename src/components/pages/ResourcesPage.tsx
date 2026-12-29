'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight, Check, ExternalLink, Phone, X } from 'lucide-react';
import {
  ENROLLMENT_STEPS,
  EXTERNAL_RESOURCES,
  IMAGES,
  SERVICES,
  SITE_INFO,
  type ServiceCategory,
} from '../../data/siteData';
import { SectionReveal } from '../ui/SectionEffects';
import { PatternedHero } from './InternalPages';

const CARE_TYPES: {
  id: ServiceCategory;
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
}[] = [
  {
    id: 'home-health',
    title: 'Home health',
    summary: 'Medical care at home, ordered by a doctor.',
    facts: [
      { label: 'Best for', value: 'Recovering from surgery, illness, or a hospital stay' },
      { label: 'Doctor’s order', value: 'Typically required' },
      { label: 'Medicare', value: 'Covers eligible patients' },
    ],
  },
  {
    id: 'home-care',
    title: 'Home care',
    summary: 'Everyday help and company, with no medical treatment.',
    facts: [
      { label: 'Best for', value: 'Help with chores, errands, appointments, or loneliness' },
      { label: 'Doctor’s order', value: 'Not needed. You can arrange it directly' },
      { label: 'Medicare', value: 'Generally not covered. Call us about cost' },
    ],
  },
];

// Source: https://www.medicare.gov/coverage/home-health-services
const MEDICARE_COVERED = [
  'Part-time skilled nursing care',
  'Physical, occupational, and speech therapy',
  'Part-time home health aide care, while you also receive nursing or therapy',
  'Medical social services',
];

const MEDICARE_NOT_COVERED = [
  '24-hour care at home',
  'Home meal delivery',
  'Shopping and cleaning unrelated to your care plan',
];

const MEDICARE_ELIGIBILITY = [
  'Leaving home is difficult and takes a lot of effort, which Medicare calls being “homebound.”',
  'You need part-time skilled care, such as nursing or therapy.',
  'A doctor or other provider sees you in person and orders the care.',
];

const SIGNS_TO_CALL = [
  'A recent fall, or a new fear of falling',
  'Coming home from the hospital or surgery',
  'Missed medicines or confusion about doses',
  'Trouble bathing, dressing, or cooking safely',
  'Missed doctor visits or no safe way to get there',
  'A family caregiver who is worn out',
];

const FIRST_CALL_CHECKLIST = [
  'Your loved one’s city and county',
  'Medicare or insurance card',
  'Doctor’s name and phone number',
  'Recent hospital stays or surgeries',
  'The daily tasks that are hardest right now',
];

const H2 =
  'font-display text-title-section font-extrabold leading-[1.08] tracking-[-0.02em]';
const WRAP = 'max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10';

export function ResourcesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const nav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="Family Guide"
        title="Finding Care"
        accent="for Someone You Love."
        subtitle="Which kind of care fits, what Medicare pays for, and what to do first."
        image={IMAGES.storyHealingHome}
      />

      {/* Home health vs. home care */}
      <section className="py-16 lg:py-24">
        <div className={`${WRAP} space-y-10`}>
          <SectionReveal variant="rise">
            <h2 className={`${H2} text-[#0E1F1C]`}>Which kind of care do you need?</h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#405551] max-w-[58ch]">
              The names sound alike, but they work differently. Some families use both.
            </p>
          </SectionReveal>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {CARE_TYPES.map((type) => (
              <article
                key={type.id}
                className="rounded-[24px] border border-[#CBDCD7] bg-white p-7 sm:p-9 flex flex-col"
              >
                <h3 className="font-display text-title-medium font-bold text-[#17433B]">{type.title}</h3>
                <p className="mt-1.5 text-[16px] text-[#405551]">{type.summary}</p>
                <dl className="mt-6 border-t border-[#DCEBE6]">
                  {type.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid sm:grid-cols-[130px_1fr] gap-x-4 gap-y-0.5 py-3.5 border-b border-[#DCEBE6]"
                    >
                      <dt className="text-[16px] font-bold text-[#2A6E61]">{fact.label}</dt>
                      <dd className="text-[16px] text-[#0E1F1C]">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-[16px] font-bold text-[#0E1F1C]">Our services</p>
                <ul className="mt-2 flex flex-wrap gap-x-5">
                  {SERVICES.filter((s) => s.category === type.id).map((s) => (
                    <li key={s.slug}>
                      <a
                        href={`/services/${s.slug}`}
                        onClick={nav(`/services/${s.slug}`)}
                        className="inline-block py-1.5 text-[16px] font-semibold text-[#17433B] underline underline-offset-4 decoration-[#A9C4BD] hover:decoration-[#17433B]"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Medicare */}
      <section className="section-pattern-mist py-16 lg:py-24">
        <div className={`${WRAP} grid lg:grid-cols-12 gap-10 lg:gap-14`}>
          <SectionReveal variant="left" className="lg:col-span-5">
            <h2 className={`${H2} text-[#0E1F1C]`}>What Medicare pays for</h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#405551]">
              If you qualify, you pay nothing for covered home health services. Medical equipment, such
              as a walker, is billed separately.
            </p>
            <h3 className="mt-8 font-display text-title-card font-bold text-[#0E1F1C]">
              You may qualify if all three are true
            </h3>
            <ol className="mt-4 space-y-4">
              {MEDICARE_ELIGIBILITY.map((item, i) => (
                <li key={item} className="flex gap-3.5 text-[16px] leading-[1.55] text-[#0E1F1C]">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[#17433B] text-white text-[14px] font-bold inline-flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </SectionReveal>

          <div className="lg:col-span-7 rounded-[24px] bg-white border border-[#DCEBE6] shadow-sm p-7 sm:p-10 self-start">
            <h3 className="font-display text-title-card font-bold text-[#17433B]">Covered</h3>
            <ul className="mt-4 space-y-3">
              {MEDICARE_COVERED.map((item) => (
                <li key={item} className="flex gap-3 text-[16px] leading-[1.5] text-[#0E1F1C]">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-[#2A6E61]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 pt-8 border-t border-[#DCEBE6] font-display text-title-card font-bold text-[#0E1F1C]">
              Not covered
            </h3>
            <ul className="mt-4 space-y-3">
              {MEDICARE_NOT_COVERED.map((item) => (
                <li key={item} className="flex gap-3 text-[16px] leading-[1.5] text-[#405551]">
                  <X className="w-5 h-5 mt-0.5 shrink-0 text-[#D62828]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[16px] leading-[1.6] text-[#405551]">
              This is a general summary. If you have a Medicare Advantage plan, check with your plan
              too. We review your coverage with you before care begins.
            </p>
          </div>
        </div>
      </section>

      {/* When to call */}
      <section className="py-16 lg:py-24">
        <div className={`${WRAP} grid lg:grid-cols-12 gap-8 lg:gap-14`}>
          <SectionReveal variant="left" className="lg:col-span-4">
            <h2 className={`${H2} text-[#0E1F1C]`}>Signs it&rsquo;s time to ask for help</h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#405551]">
              One of these is reason enough to call. For a medical emergency, always dial 911.
            </p>
          </SectionReveal>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 border-t border-[#CBDCD7] self-start">
            {SIGNS_TO_CALL.map((sign) => (
              <li
                key={sign}
                className="py-5 border-b border-[#CBDCD7] font-display text-[16px] font-bold leading-snug text-[#0E1F1C]"
              >
                {sign}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How to start */}
      <section className="pb-16 lg:pb-24">
        <div className={WRAP}>
          <div className="hero-teal-canvas rounded-[28px] text-white p-7 sm:p-12 grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7">
              <h2 className={H2}>How to start care</h2>
              <ol className="mt-7 space-y-6">
                {ENROLLMENT_STEPS.map((step, i) => (
                  <li key={step.number} className="flex gap-4">
                    <span className="shrink-0 w-9 h-9 rounded-full bg-[#F5B841] text-[#0D2924] font-bold inline-flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-title-card font-bold">{step.title}</h3>
                      <p className="mt-0.5 text-[16px] text-white/85">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="focus-light inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#E59B11] text-[#0D2924] text-[16px] font-bold hover:bg-[#F5B841] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {SITE_INFO.phone}</span>
                </a>
                <a
                  href="/enrollment"
                  onClick={nav('/enrollment')}
                  className="focus-light inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/30 text-[16px] font-bold hover:bg-white/10 transition-colors"
                >
                  <span>Enrollment details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[22px] bg-white text-[#0E1F1C] p-7 sm:p-8 self-start">
              <h3 className="font-display text-title-card font-bold">Handy to have when you call</h3>
              <ul className="mt-5 space-y-3.5">
                {FIRST_CALL_CHECKLIST.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-[1.5]">
                    <Check className="w-5 h-5 mt-0.5 shrink-0 text-[#2A6E61]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 pt-5 border-t border-[#DCEBE6] text-[16px] text-[#405551]">
                Missing something? Call anyway and we&rsquo;ll help you work it out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted links */}
      <section className="pb-20 lg:pb-28">
        <div className={WRAP}>
          <h2 className="font-display text-title-feature font-bold text-[#0E1F1C]">Learn more from trusted sources</h2>
          <ul className="mt-6 grid md:grid-cols-3 gap-x-10 gap-y-6">
            {EXTERNAL_RESOURCES.map((res) => (
              <li key={res.url} className="border-t border-[#CBDCD7] pt-5">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[16px] font-bold text-[#17433B] underline underline-offset-4 decoration-[#A9C4BD] hover:decoration-[#17433B]"
                >
                  <span>{res.name}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <p className="mt-1.5 text-[16px] text-[#405551]">{res.description}</p>
              </li>
            ))}
          </ul>
          <a
            href="/faqs"
            onClick={nav('/faqs')}
            className="action-link mt-10 text-[16px] text-[#17433B]"
          >
            <span>Read our frequently asked questions</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
