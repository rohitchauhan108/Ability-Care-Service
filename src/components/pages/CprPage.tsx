'use client';

import React from 'react';
import { CalendarDays, ChevronDown, Download, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CPR_CLASSES_ENABLED, IMAGES, REAL_LINKS, SITE_INFO } from '../../data/siteData';
import { SectionReveal } from '../ui/SectionEffects';
import { PatternedHero } from './InternalPages';

/* Wording on this page is carried over from https://abilitycareservices.com/cpr-information */

const LIABILITY_PDF = '/documents/cpr-liability-statement.pdf';

const COURSES: {
  title: string;
  description: string;
  idealFor?: string;
  length?: string;
  notes?: string[];
}[] = [
  {
    title: 'BLS Provider',
    description:
      'Designed to provide a wide variety of healthcare professionals the ability to recognize several life-threatening emergencies, provide CPR, use an AED, and relieve choking in a safe, timely and effective manner. The course is intended for certified or non-certified, licensed or non-licensed healthcare professionals.',
    idealFor:
      'Physicians, nurses, nursing assistants, therapists, dental professionals, healthcare students, and any medical or healthcare personnel providing patient care.',
    length: '3-4 hours',
  },
  {
    title: 'Hands-On Skills Session',
    description:
      'The hands-on skills session must be completed following successful submission of the Heartcode BLS online blended training portion. Hands-on sessions will be 1 hour in length and will require the student to demonstrate practical CPR skills for the instructor. Upon registering, you will be contacted by the instructor to schedule a hands-on skills session.',
  },
  {
    title: 'Blended Learning',
    description:
      'Designed to provide the student with the flexibility of combining both online and in-classroom learning. With this format, the student completes the didactic portion from home (via the American Heart Association website) and schedules an in-person skills check with the training site.',
    idealFor:
      'Students who have consistent access to the internet, comfortability with online and self-paced learning, and time to practice at home.',
    length: 'Online portion is self-paced; skills check is 30-45 minutes',
    notes: [
      'Ability Care is not responsible for AHA pricing associated with online learning.',
      'Students must bring certificate of completion for online learning to skills check.',
    ],
  },
];

const PRICES = [
  { type: 'BLS Provider', price: '$55.00', length: '3-4 Hours' },
  { type: 'Skills Check Only', price: '$30.00', length: '30-45 Minutes' },
];

const POLICIES: { title: string; body: string; options?: string[] }[] = [
  {
    title: 'Late to Class',
    body: 'Class will begin promptly as scheduled; Introductions will comprise the first 5 mins of class; Students arriving more than 5 mins late will be refused entry and have to reschedule; A $15 transfer fee will apply.',
  },
  {
    title: 'Class Reschedule',
    body: 'Students may submit a one-time request to reschedule a course via e-mail to the training site. A $15 transfer fee will apply to rescheduled courses. Students will be placed in the soonest upcoming course (or as requested), provided there is space available. Students requesting a reschedule are not guaranteed placement into any particular upcoming course. All rescheduled courses must be completed within 30 days of the original request.',
  },
  {
    title: 'Refunds',
    body: 'Unfortunately, we do not offer refunds. All funds paid for classes must be applied towards upcoming classes. All funds must be utilized within 30 days of initial registration.',
  },
  {
    title: 'CPR Card',
    body: 'All students will receive e-cards to reflect completion of courses. E-cards will be sent to the e-mail that the student provided at time of registration. Students will receive e-cards as soon as possible following course completion, but no later than 72 business hours after course completion. Students who provide a non-functional e-mail address or require a replacement E-card after initial issue will be subject to a replacement fee.',
  },
  {
    title: 'Cell Phones',
    body: 'Cell phone use is not permitted during class instruction. Students who require repeated reminders of the cell phone policy may face removal; Refunds will not be issued.',
  },
  {
    title: 'Remediation/Passing the Class',
    body: 'Students will receive necessary remediation during course instruction to ensure that all skills are performed competently. Students may attempt both the written exam and skills test (for adult, child, and/or infant) a maximum of 2 times for one class session. Should a student not successfully complete either the written or skills tests (for adult, child, and/or infant) after 2 attempts, the student will not complete the course and will be required to attend a future session. The student will be required to repeat the process of registration and payment for all future courses. Remediation will not be provided after the session has expired.',
  },
  {
    title: 'Food & Drink',
    body: 'There is no outside food or drink permitted at the training site during sessions.',
  },
  {
    title: 'Course Registrations',
    body: 'All course registrations and payments must be finalized no later than 5 pm the day prior to the scheduled session to guarantee your seat in class. Payments may be made by invoice (to be sent to you by staff), Paypal via the website, or credit/debit at the site location.',
  },
  {
    title: 'Identification',
    body: 'Upon arrival for the course, all students must present a valid state or government identification card. Student registration names must match that of their provided identification. Should a student not present valid identification, they will be instructed to register for a future course. A $15 transfer fee will apply.',
  },
  {
    title: 'Medical/Personal Liability',
    body: 'Courses may include physical strain, possibility of cross-infection, and emotional stress. If your physician has recommended that you avoid strenuous activity or limit your activity in any way, you may wish to consult with them prior to taking the course. The provision of CPR may be physically demanding. This is true for both practicing on the manikin and performing CPR for a cardiac arrest victim. You may be required to both kneel and rise repeatedly, as well as spend extended time in a kneeling position during this course. Ability Care Services, INC. will assume no liability for injuries, illness, etc. that result from course attendance.',
  },
  {
    title: 'Course Manual',
    body: 'Students are required to have access to the corresponding manual for the course that they are attending. Students attending classes will be provided with the appropriate BLS Provider Manual for use during class only, at no additional charge. Students may also purchase the appropriate course manuals on their own prior to the course. All students must have access to a course manual, no exceptions.',
  },
  {
    title: 'Visitor Policy',
    body: 'We don’t permit the presence of children, pets, or visitors during sessions. We request that only the individual who has a confirmed registration appear at the training site on the day of class.',
  },
  {
    title: 'Course Participant Requirement',
    body: 'As per AHA standards, we are encouraged to have at least 3 students confirmed for a class to occur. In the event that you register for a course and there are less than 3 confirmed participants, we reserve the right to offer you the following options at least 2 days prior to the scheduled session:',
    options: [
      'Reschedule your session for an upcoming date. The session should be rescheduled for a session to occur within 30 days of the original class date. There will be no transfer fee associated with this arrangement.',
      'Complete the AHA online blended program. You will have to register and complete the online didactic portion of the course and bring your completion certificate to the training site to complete the hands-on skills session. The skills session is not limited to scheduled course days and can be completed on any day as arranged with training site personnel. Please anticipate that the skills session will be 30-45 mins in length. There will be no additional fee associated with this arrangement should it be due to course participant requirements.',
    ],
  },
];

const H2 =
  'font-display text-[30px] sm:text-[38px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0E1F1C]';
const WRAP = 'max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10';

export function CprPage() {
  return (
    <div className="bg-white">
      <PatternedHero
        eyebrow="CPR Information"
        title="CPR & BLS"
        accent="Classes."
        subtitle={
          CPR_CLASSES_ENABLED
            ? 'Ability Care Services is proud to offer the following classes at our training site or we can come to you!'
            : 'Course descriptions, prices, and class policies.'
        }
        image={IMAGES.cprTraining}
      />

      {!CPR_CLASSES_ENABLED && (
        <div className={`${WRAP} pt-8 lg:pt-12`}>
          <p className="rounded-[18px] border border-[#EBC777] bg-[#FDF0D0] px-6 py-5 text-[17px] leading-[1.55] text-[#0E1F1C]">
            <strong>Classes are currently paused.</strong> The details below are for reference. For
            questions, call{' '}
            <a href={SITE_INFO.phoneHref} className="font-bold text-[#17433B] underline underline-offset-4">
              {SITE_INFO.phone}
            </a>
            .
          </p>
        </div>
      )}

      {/* Course descriptions */}
      <section className="py-16 lg:py-24">
        <div className={WRAP}>
          <SectionReveal variant="rise">
            <h2 className={H2}>Course descriptions</h2>
          </SectionReveal>
          <div className="mt-10 border-t border-[#CBDCD7]">
            {COURSES.map((course) => (
              <article
                key={course.title}
                className="grid lg:grid-cols-12 gap-4 lg:gap-12 py-9 border-b border-[#CBDCD7]"
              >
                <h3 className="lg:col-span-4 font-display text-[25px] font-bold text-[#17433B]">
                  {course.title}
                </h3>
                <div className="lg:col-span-8 space-y-4 text-[16px] leading-[1.65] text-[#405551] max-w-[72ch]">
                  <p>{course.description}</p>
                  {course.idealFor && (
                    <p>
                      <strong className="text-[#0E1F1C]">Ideal for:</strong> {course.idealFor}
                    </p>
                  )}
                  {course.length && (
                    <p>
                      <strong className="text-[#0E1F1C]">Course length:</strong> {course.length}
                    </p>
                  )}
                  {course.notes && (
                    <ul className="list-disc pl-5 space-y-1 text-[15px]">
                      {course.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Prices + registration */}
      <section className="section-pattern-mist py-16 lg:py-24">
        <div className={`${WRAP} grid lg:grid-cols-2 gap-10 lg:gap-14`}>
          <div>
            <h2 className={H2}>Prices and course length</h2>
            <div className="mt-7 rounded-[20px] bg-white border border-[#DCEBE6] overflow-hidden">
              <table className="w-full text-left text-[15px] sm:text-[16px]">
                <thead className="bg-[#17433B] text-white">
                  <tr>
                    <th scope="col" className="px-4 sm:px-6 py-4 font-bold">Course type</th>
                    <th scope="col" className="px-4 sm:px-6 py-4 font-bold">Price</th>
                    <th scope="col" className="px-4 sm:px-6 py-4 font-bold">Course length</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICES.map((row) => (
                    <tr key={row.type} className="border-t border-[#DCEBE6] text-[#405551]">
                      <th scope="row" className="px-4 sm:px-6 py-4 font-bold text-[#0E1F1C]">{row.type}</th>
                      <td className="px-4 sm:px-6 py-4 font-bold text-[#17433B] tabular-nums">{row.price}</td>
                      <td className="px-4 sm:px-6 py-4">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-[16px] leading-[1.6] text-[#405551]">
              For minors (under 18) wishing to take courses, please see our liability statement.
            </p>
            <a
              href={LIABILITY_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="action-link mt-2 text-[16px] text-[#17433B] underline underline-offset-4"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>CPR liability statement (PDF)</span>
            </a>
          </div>

          <div className="hero-teal-canvas rounded-[24px] text-white p-7 sm:p-10 self-start">
            <h2 className="font-display text-[28px] sm:text-[32px] font-extrabold leading-tight">
              {CPR_CLASSES_ENABLED ? 'Register for a class' : 'Registration is paused'}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-white/85">
              {CPR_CLASSES_ENABLED
                ? `For classes starting within 24 hours of scheduled date/time, please contact the agency office at ${SITE_INFO.phone} to inquire about availability.`
                : 'We are not taking class registrations right now. Please call our office with any questions.'}
            </p>
            <div className="mt-7 flex flex-col items-start gap-3">
              {CPR_CLASSES_ENABLED && (
                <a
                  href={REAL_LINKS.cprCalendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-light inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#E59B11] text-[#0D2924] text-[16px] font-bold hover:bg-[#F5B841] transition-colors"
                >
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  <span>Course calendar &amp; registration</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={SITE_INFO.phoneHref}
                className="focus-light inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-white/30 text-[16px] font-bold hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {SITE_INFO.phone}</span>
              </a>
              <a
                href={SITE_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-light mt-3 inline-flex items-center gap-2.5 text-[16px] font-semibold underline underline-offset-4"
              >
                <MapPin className="w-4 h-4 text-[#F5B841]" aria-hidden="true" />
                <span>Maps and directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-16 lg:py-24">
        <div className={`${WRAP} grid lg:grid-cols-12 gap-8 lg:gap-12`}>
          <div className="lg:col-span-4">
            <h2 className={H2}>CPR class policies</h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#405551]">
              Please read these before you register.
            </p>
          </div>
          <div className="lg:col-span-8 border-t border-[#CBDCD7]">
            {POLICIES.map((policy) => (
              <details key={policy.title} className="group border-b border-[#CBDCD7]">
                <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-[20px] font-bold text-[#0E1F1C]">{policy.title}</h3>
                  <ChevronDown
                    className="w-5 h-5 shrink-0 text-[#2A6E61] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-6 space-y-3 text-[16px] leading-[1.65] text-[#405551] max-w-[72ch]">
                  <p>{policy.body}</p>
                  {policy.options && (
                    <ol className="list-decimal pl-5 space-y-3">
                      {policy.options.map((option) => (
                        <li key={option}>{option}</li>
                      ))}
                    </ol>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
