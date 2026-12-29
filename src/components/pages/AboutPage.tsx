'use client';

import React, { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { IMAGES, TEAM_DISCIPLINES } from '../../data/siteData';
import { MaskedHeadline, SectionReveal } from '../ui/SectionEffects';
import { PatternedHero } from './InternalPages';

interface NavProps {
  onNavigate: (path: string) => void;
}

const HEADLINE =
  'font-display text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em]';

/* ------------------------------------------------------------
   THREE CHECKS, THREE LOCKS, ONE FRONT DOOR
------------------------------------------------------------ */
const CHECKS = [
  {
    title: 'Background checks',
    text: 'Every professional completes extensive background checks and state requirement screening.',
  },
  {
    title: 'Licensing verification',
    text: 'Licenses and training are verified for the role each person fills.',
  },
  {
    title: 'Hands-on training',
    text: 'Skills are demonstrated in person, and training is ongoing.',
  },
];

/** 0 to 1 as lock `i` turns. All three have turned by 0.6, then the door opens. */
const useLock = (progress: MotionValue<number>, i: number) =>
  useTransform(progress, [0.06 + i * 0.18, 0.2 + i * 0.18], [0, 1]);

function Deadbolt({ index, progress, className = '' }: { index: number; progress: MotionValue<number>; className?: string }) {
  const turned = useLock(progress, index);
  const rotate = useTransform(turned, [0, 1], [0, 90]);
  const backgroundColor = useTransform(turned, [0.3, 1], ['#FFFFFF', '#F5B841']);

  return (
    <motion.span
      aria-hidden="true"
      className={`flex items-center justify-center rounded-full border-[3px] border-[#0D2924] ${className}`}
      style={{ backgroundColor }}
    >
      <motion.span className="block w-[58%] h-[20%] rounded-full bg-[#0D2924]" style={{ rotate }} />
    </motion.span>
  );
}

function FrontDoor({ progress }: { progress: MotionValue<number> }) {
  const rotateY = useTransform(progress, [0.62, 1], [0, 79]);
  const shade = useTransform(progress, [0.62, 1], [0, 0.45]);
  const photoScale = useTransform(progress, [0.62, 1], [1.12, 1]);

  return (
    <div className="relative w-full max-w-[460px] mx-auto">
      <div className="relative bg-[#17433B] p-3 sm:p-4 pb-0 sm:pb-0 rounded-t-[10px]">
        <div className="relative aspect-[3/4] overflow-hidden bg-[#0D2924]">
          <motion.img
            src={IMAGES.heroCareHome}
            alt="Caregiver holding hands with a smiling older woman on her sofa"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ scale: photoScale }}
          />
          {/* The leaf swings inward on its left hinge */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[#2A6E61] [backface-visibility:hidden]"
            style={{ rotateY, transformPerspective: 1300, transformOrigin: '0% 50%' }}
          >
            <div className="absolute left-[11%] right-[25%] top-[7%] h-[38%] border-[3px] border-[#17433B]/60 bg-[#256358]" />
            <div className="absolute left-[11%] right-[25%] top-[52%] h-[40%] border-[3px] border-[#17433B]/60 bg-[#256358]" />
            <div className="absolute right-[6%] top-[23%] flex flex-col gap-4 sm:gap-5">
              {CHECKS.map((check, i) => (
                <Deadbolt key={check.title} index={i} progress={progress} className="w-11 h-11 sm:w-14 sm:h-14" />
              ))}
            </div>
            <div className="absolute right-[7.5%] top-[70%] sm:top-[64%] w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#E59B11] border-[3px] border-[#0D2924]" />
            <motion.div className="absolute inset-0 bg-[#0D2924]" style={{ opacity: shade }} />
          </motion.div>
        </div>
      </div>
      <div className="h-5 -mx-3 sm:-mx-6 bg-[#0D2924] rounded-[4px]" />
    </div>
  );
}

function CheckRow({ index, progress }: { index: number; progress: MotionValue<number> }) {
  return (
    <li className="flex items-start gap-5 py-6 border-t border-[#CBDCD7]">
      <Deadbolt index={index} progress={progress} className="w-12 h-12 shrink-0" />
      <div className="space-y-1">
        <h3 className="font-display text-[22px] font-extrabold leading-tight text-[#0E1F1C]">{CHECKS[index].title}</h3>
        <p className="text-[16px] leading-relaxed text-[#405551] max-w-[48ch]">{CHECKS[index].text}</p>
      </div>
    </li>
  );
}

function ThreeChecks({ onNavigate }: NavProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['center 80%', 'center 45%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 });
  // Set after mount so the first client render matches the server's.
  const settled = useMotionValue(0);
  const progress = useTransform(() => Math.max(smooth.get(), settled.get()));

  useEffect(() => {
    settled.set(reduceMotion ? 1 : 0);
  }, [reduceMotion, settled]);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        <div ref={sceneRef} className="lg:col-span-5 px-3 sm:px-6 lg:px-0">
          <FrontDoor progress={progress} />
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-5">
            <MaskedHeadline as="h2" text="A trusted alternative to facility care" className={`${HEADLINE} text-[#0E1F1C]`} />
            <p className="text-[18px] leading-[1.65] text-[#405551] max-w-[52ch]">
              You are opening your front door to someone new. Every nurse, therapist, aide, and companion passes these
              three checks first.
            </p>
          </div>
          <ol className="border-b border-[#CBDCD7]">
            {CHECKS.map((check, i) => (
              <CheckRow key={check.title} index={i} progress={progress} />
            ))}
          </ol>
          <a
            href="/enrollment"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/enrollment');
            }}
            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-[14px] bg-[#17433B] text-white text-[16px] font-bold hover:bg-[#2A6E61] transition-colors"
          >
            Set an appointment
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------
   ID BADGES ON A COAT RAIL
------------------------------------------------------------ */
interface BadgeInfo {
  image: string;
  /** Source size, then the crop around the team member: x, y, width (the crop is 1:1.1). */
  size: [number, number];
  crop: [number, number, number];
  /** Lanyard colour: teal for home health, gold for home care, red for the office. */
  strap: string;
  link: { label: string; path: string };
}

const BADGES: Record<string, BadgeInfo> = {
  nursing: {
    image: IMAGES.skilledNursing,
    size: [1376, 768],
    crop: [420, 130, 300],
    strap: '#2A6E61',
    link: { label: 'Skilled nursing', path: '/services/skilled-nursing' },
  },
  therapy: {
    image: IMAGES.physicalTherapy,
    size: [1376, 768],
    crop: [760, 100, 300],
    strap: '#2A6E61',
    link: { label: 'Therapy services', path: '/services' },
  },
  aides: {
    image: IMAGES.heroAbilityMovement,
    size: [1376, 768],
    crop: [560, 130, 290],
    strap: '#2A6E61',
    link: { label: 'Home health aides', path: '/services/home-health-aide' },
  },
  companions: {
    image: IMAGES.companionHome,
    size: [1376, 768],
    crop: [700, 145, 290],
    strap: '#E59B11',
    link: { label: 'Companion services', path: '/services/companion-services' },
  },
  coordination: {
    image: IMAGES.careersCareTeam,
    size: [1200, 896],
    crop: [130, 205, 350],
    strap: '#D62828',
    link: { label: 'Contact the office', path: '/contact' },
  },
};

const swing = {
  hidden: (i: number) => ({ rotate: i % 2 ? -9 : 9 }),
  settled: (i: number) => ({
    rotate: 0,
    transition: { type: 'spring' as const, stiffness: 38, damping: 3.2, delay: i * 0.07 },
  }),
  nudge: {
    rotate: [0, -4, 3, -1.5, 0],
    transition: { duration: 1.3, ease: 'easeInOut' as const },
  },
};

function Badge({ index, onNavigate }: { index: number } & NavProps) {
  const team = TEAM_DISCIPLINES[index];
  const { image, size, crop, strap, link } = BADGES[team.id];
  const [x, y, width] = crop;
  const height = width * 1.1;

  return (
    <li className="relative shrink-0 snap-center w-[232px] lg:w-auto lg:flex-1 lg:min-w-0">
      <motion.a
        href={link.path}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(link.path);
        }}
        custom={index}
        variants={swing}
        initial="hidden"
        whileInView="settled"
        whileHover="nudge"
        viewport={{ once: true, amount: 0.3 }}
        className="group block rounded-[18px]"
        style={{ transformOrigin: '50% 0%' }}
      >
        {/* Lanyard: loops over the peg and meets at the clip */}
        <svg viewBox="0 0 80 116" className="block w-20 h-[116px] mx-auto -mb-5 relative z-10" fill="none" aria-hidden="true">
          <path d="M34 4 40 88 46 4" stroke={strap} strokeWidth="9" strokeLinejoin="round" />
          <rect x="33" y="80" width="14" height="24" rx="4" fill="#0D2924" />
        </svg>
        <div className="bg-white rounded-[18px] px-4 pb-5 pt-3 shadow-[0_18px_40px_-22px_rgba(13,41,36,0.5)]">
          <span className="block w-12 h-2.5 mx-auto rounded-full bg-[#CBDCD7]" aria-hidden="true" />
          <div className="relative mt-4 aspect-[1/1.1] rounded-[8px] overflow-hidden bg-[#DCEBE6]">
            <img
              src={image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute max-w-none"
              style={{
                width: `${(size[0] / width) * 100}%`,
                height: `${(size[1] / height) * 100}%`,
                left: `${(-x / width) * 100}%`,
                top: `${(-y / height) * 100}%`,
              }}
            />
          </div>
          <div className="pt-4 space-y-1.5 lg:min-h-[7.6rem]">
            <h3 className="font-display text-[19px] font-extrabold leading-[1.2] text-[#0E1F1C]">{team.role}</h3>
            <p className="text-[15px] leading-snug text-[#405551]">{team.credentials}</p>
          </div>
          <span className="inline-block mt-3 text-[15px] font-bold text-[#17433B] underline decoration-2 decoration-[#F5B841] underline-offset-[5px] group-hover:decoration-[#17433B]">
            {link.label}
          </span>
        </div>
      </motion.a>
      <span
        aria-hidden="true"
        className="absolute z-20 left-1/2 -translate-x-1/2 -top-3 w-6 h-6 rounded-full bg-[#F5B841] border-[3px] border-[#0D2924]"
      />
    </li>
  );
}

function TeamBadges({ onNavigate }: NavProps) {
  return (
    <section className="bg-[#EEF5F3] pt-20 lg:pt-28 pb-16 lg:pb-24 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-5 lg:items-end">
        <MaskedHeadline as="h2" text="Know who is at the door" className={`${HEADLINE} lg:col-span-7 text-[#0E1F1C]`} />
        <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#405551] max-w-[46ch]">
          Our team covers five roles. Pick a badge to see how that role can help at home.
        </p>
      </div>

      <div className="relative mt-14 lg:mt-16">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-7 bg-[#17433B]" />
        <ul
          tabIndex={0}
          aria-label="Our five team roles"
          className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-3.5 pb-12 flex gap-5 xl:gap-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory"
        >
          {TEAM_DISCIPLINES.map((team, i) => (
            <Badge key={team.id} index={i} onNavigate={onNavigate} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------
   MISSION: ONE PHOTOGRAPH, ONE SENTENCE
------------------------------------------------------------ */
function MissionBand({ onNavigate }: NavProps) {
  return (
    <section className="bg-[#17433B] text-white grid lg:grid-cols-2">
      <img
        src={IMAGES.storyHealingHome}
        alt="Caregiver resting her hands on an older woman's hands over a cup of tea"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto lg:min-h-[620px]"
      />
      <SectionReveal className="self-center px-5 sm:px-8 lg:px-16 xl:px-20 py-16 lg:py-20 lg:max-w-[700px] space-y-8">
        <h2 className="font-display text-[20px] font-bold text-[#F5B841]">Our mission</h2>
        <p className="font-display text-[clamp(1.6rem,2.7vw,2.5rem)] font-bold leading-[1.28] tracking-[-0.01em] text-balance">
          We aim to preserve the dignity of our patients through exceptional care delivery that promotes independence
          and quality of life.
        </p>
        <a
          href="/mission"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/mission');
          }}
          className="focus-light inline-flex items-center justify-center min-h-[52px] px-7 rounded-[14px] bg-[#F5B841] text-[#0D2924] text-[16px] font-bold hover:bg-white transition-colors"
        >
          Read our full mission
        </a>
      </SectionReveal>
    </section>
  );
}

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
      <ThreeChecks onNavigate={onNavigate} />
      <TeamBadges onNavigate={onNavigate} />
      <MissionBand onNavigate={onNavigate} />
    </div>
  );
}
