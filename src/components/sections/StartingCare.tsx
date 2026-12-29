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
import { ENROLLMENT_STEPS } from '../../data/siteData';
import { PhoneText } from '../ui/PhoneText';
import { MaskedHeadline } from '../ui/SectionEffects';

interface StartingCareProps {
  onNavigate: (path: string) => void;
}

/* Each step owns a quarter of the scene. Three treads climb to a landing at 75%. */
const COLUMN = 25;
const TREADS = 3;
const START_X = 9;
const END_X = 87; // centred in the doorway

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** How far the ramp over tread `i` has filled in. Each wedge is complete before the wheels reach it. */
const wedgeFill = (progress: number, i: number) => clamp01((progress - i * 0.2) / 0.17);

/** Horizontal position of the traveller, in % of the scene width. */
const travelX = (progress: number) => START_X + (END_X - START_X) * clamp01((progress - 0.14) / 0.76);

/** Surface under the traveller: height in tread units, plus the slope of the current wedge. */
function surfaceAt(progress: number) {
  const x = travelX(progress);
  const tread = Math.floor(x / COLUMN);
  if (tread >= TREADS) return { height: TREADS, slope: 0 };
  const slope = wedgeFill(progress, tread);
  return { height: tread + (x / COLUMN - tread) * slope, slope };
}

function RampWedge({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const d = useTransform(progress, (p) => {
    const left = index * COLUMN;
    const right = left + COLUMN;
    const base = TREADS - index;
    return `M${left} ${base}H${right}V${base - wedgeFill(p, index)}Z`;
  });
  return <motion.path d={d} fill="#2A6E61" />;
}

function PathLight({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const lit = useTransform(progress, (p) =>
    index === 0 ? clamp01((p - 0.04) / 0.06) : clamp01((travelX(p) - index * COLUMN + 3) / 3)
  );

  return (
    <div
      className="absolute flex flex-col items-center"
      style={{ left: `${index * COLUMN}%`, bottom: `calc(var(--rise) * ${index / TREADS})` }}
    >
      <span className="relative flex items-center justify-center w-7 h-7 lg:w-12 lg:h-12 rounded-full bg-white border-2 border-[#17433B] text-[#17433B] text-[14px] lg:text-[22px] font-extrabold leading-none">
        <motion.span
          className="absolute -inset-[2px] rounded-full bg-[#F5B841] border-2 border-[#17433B] shadow-[0_0_0_7px_rgba(245,184,65,0.28),0_0_36px_10px_rgba(245,184,65,0.45)]"
          style={{ opacity: lit }}
        />
        <span className="relative">{index + 1}</span>
      </span>
      <span className="w-[3px] h-6 lg:h-14 bg-[#17433B]" />
    </div>
  );
}

function House({ progress }: { progress: MotionValue<number> }) {
  const lights = useTransform(progress, [0.68, 0.84], [0, 1]);
  const doorLeaf = useTransform(progress, [0.68, 0.86], [1, 0.12]);

  return (
    <svg
      viewBox="0 0 260 230"
      className="absolute left-[80%] w-[25%] lg:w-[23%] h-auto"
      style={{ bottom: 'var(--rise)' }}
    >
      <rect x="196" y="22" width="24" height="60" fill="#17433B" />
      <path d="M20 104 130 20 240 104V230H20Z" fill="#FFFFFF" />
      <path
        d="M6 112 130 16 254 112"
        fill="none"
        stroke="#17433B"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Doorway: warm light inside, a leaf that swings back on its hinge */}
      <rect x="46" y="118" width="66" height="112" fill="#F5B841" />
      <motion.rect
        x="46"
        y="118"
        width="66"
        height="112"
        fill="#2A6E61"
        style={{ scaleX: doorLeaf, originX: 1 }}
      />
      <path d="M46 230V118H112V230" fill="none" stroke="#17433B" strokeWidth="5" />

      <rect x="146" y="126" width="68" height="54" fill="#DCEBE6" />
      <motion.rect x="146" y="126" width="68" height="54" fill="#F5B841" style={{ opacity: lights }} />
      <path d="M146 126H214V180H146ZM180 126V180" fill="none" stroke="#17433B" strokeWidth="5" />
      <path d="M140 183H220" stroke="#17433B" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

function Traveller({
  progress,
  width,
  rise,
}: {
  progress: MotionValue<number>;
  width: MotionValue<number>;
  rise: MotionValue<number>;
}) {
  const left = useTransform(progress, (p) => `${travelX(p)}%`);
  const y = useTransform(() => -surfaceAt(progress.get()).height * (rise.get() / TREADS));
  const rotate = useTransform(() => {
    const run = (width.get() * COLUMN) / 100;
    if (!run) return 0;
    const climb = (surfaceAt(progress.get()).slope * rise.get()) / TREADS;
    return (-Math.atan2(climb, run) * 180) / Math.PI;
  });
  const wheel = useTransform(() => {
    const distance = ((travelX(progress.get()) - START_X) / 100) * width.get();
    // The wheel is drawn at 28% of the figure's width; the figure is 46px or 100px wide.
    const radius = (width.get() >= 900 ? 100 : 46) * 0.28;
    return (distance / radius) * (180 / Math.PI);
  });

  return (
    <motion.div
      className="absolute bottom-0 w-[46px] lg:w-[100px] -ml-[23px] lg:-ml-[50px]"
      style={{ left, y, rotate, transformOrigin: '50% 100%' }}
    >
      <svg viewBox="0 0 100 108" fill="none" className="block w-full h-auto" strokeLinecap="round" strokeLinejoin="round">
        {/* Chair */}
        <path d="M20 36H29L34 68H66L74 94" stroke="#0D2924" strokeWidth="5" />
        <circle cx="76" cy="100" r="6" fill="#FFFFFF" stroke="#0D2924" strokeWidth="4" />
        {/* Person, in the logo's red */}
        <circle cx="47" cy="13" r="11" fill="#D62828" />
        <path d="M44 38 46 61H69L77 87H87" stroke="#D62828" strokeWidth="12" />
        {/* Wheel */}
        <motion.g style={{ rotate: wheel, transformBox: 'fill-box', transformOrigin: 'center' }}>
          <circle cx="41" cy="79" r="26" stroke="#0D2924" strokeWidth="5" />
          <path d="M41 53V105M18.5 66 63.5 92M18.5 92 63.5 66" stroke="#0D2924" strokeWidth="2" />
        </motion.g>
        <circle cx="41" cy="79" r="5" fill="#0D2924" />
        <path d="M46 37 61 51 57 62" stroke="#D62828" strokeWidth="8" />
      </svg>
    </motion.div>
  );
}

export function StartingCare({ onNavigate }: StartingCareProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const stairsRef = useRef<SVGSVGElement>(null);
  const reduceMotion = useReducedMotion();
  const width = useMotionValue(0);
  const rise = useMotionValue(0);

  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['end 100%', 'end 60%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 });
  // Reduced motion shows the finished ramp with every light on.
  // Set after mount so the first client render matches the server's.
  const settled = useMotionValue(0);
  const progress = useTransform(() => Math.max(smooth.get(), settled.get()));

  useEffect(() => {
    settled.set(reduceMotion ? 1 : 0);
  }, [reduceMotion, settled]);

  useEffect(() => {
    const stairs = stairsRef.current;
    if (!stairs) return;
    const observer = new ResizeObserver(() => {
      const box = stairs.getBoundingClientRect();
      width.set(box.width);
      rise.set(box.height);
    });
    observer.observe(stairs);
    return () => observer.disconnect();
  }, [width, rise]);

  return (
    <section
      id="steps"
      className="relative overflow-hidden bg-[#EEF5F3] pt-20 lg:pt-24 [--rise:66px] lg:[--rise:156px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="relative z-10 lg:max-w-[62%] space-y-5">
          <MaskedHeadline
            as="h2"
            text="Starting care is"
            accent="simple."
            accentClassName="text-[#2A6E61]"
            className="font-display text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.05] font-extrabold text-[#0E1F1C] tracking-[-0.03em]"
          />
          <p className="max-w-[44ch] text-[17px] lg:text-[19px] leading-relaxed text-[#405551]">
            Four steps from your first call to care at your own front door. We smooth the way.
          </p>
          <a
            href="/enrollment"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/enrollment');
            }}
            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-[14px] bg-[#17433B] text-white text-[16px] font-bold hover:bg-[#2A6E61] transition-colors"
          >
            Begin enrollment
          </a>
        </div>

        {/* Stairs that become a ramp. The numbered list below carries the same content as text. */}
        <div
          ref={sceneRef}
          aria-hidden="true"
          className="relative mt-8 lg:-mt-24 h-[calc(var(--rise)+110px)] lg:h-[calc(var(--rise)+270px)] pointer-events-none"
        >
          <House progress={progress} />
          <svg
            ref={stairsRef}
            viewBox="0 0 100 3"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 w-full h-[var(--rise)]"
          >
            <path d="M25 3V2H50V1H75V0H100V3Z" fill="#17433B" />
            {[0, 1, 2].map((i) => (
              <RampWedge key={i} index={i} progress={progress} />
            ))}
          </svg>
          <div className="absolute left-[calc(100%-1px)] bottom-0 w-[50vw] h-[var(--rise)] bg-[#17433B]" />
          {ENROLLMENT_STEPS.map((step, i) => (
            <PathLight key={step.number} index={i} progress={progress} />
          ))}
          <Traveller progress={progress} width={width} rise={rise} />
        </div>
      </div>

      <div className="relative -mt-px bg-[#17433B] text-white">
        <ol className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-14 lg:pb-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {ENROLLMENT_STEPS.map((step, i) => (
            <li
              key={step.number}
              className="relative flex gap-4 lg:block lg:pr-6 lg:not-first:pl-5 lg:top-[var(--lift)]"
              style={{ '--lift': `calc(var(--rise) * ${-i / TREADS})` } as React.CSSProperties}
            >
              <span
                aria-hidden="true"
                className="lg:hidden shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-[#F5B841] text-[#0D2924] text-[17px] font-extrabold"
              >
                {i + 1}
              </span>
              <div className="space-y-1.5">
                <h3 className="font-display text-[23px] lg:text-[26px] font-extrabold leading-tight">{step.title}</h3>
                <p className="text-[16px] lg:text-[17px] leading-relaxed text-white/85">
                  <PhoneText text={step.description} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
