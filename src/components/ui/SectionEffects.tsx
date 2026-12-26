'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import TiltImport from 'react-parallax-tilt';

const Tilt: typeof TiltImport =
  typeof TiltImport === 'function' ||
  (typeof TiltImport === 'object' && TiltImport !== null && '$$typeof' in TiltImport)
    ? TiltImport
    : (TiltImport as unknown as { default: typeof TiltImport }).default;

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * MaskedHeadline
 * Reveals each word smoothly sliding out of an overflow mask on entrance.
 * Uses GPU-only transforms and preserves crisp typography/balance.
 */
interface MaskedHeadlineProps {
  text: string;
  accent?: string;
  accentClassName?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function MaskedHeadline({
  text,
  accent,
  accentClassName = 'text-[#F5B841]',
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: MaskedHeadlineProps) {
  const Tag = as;
  const words = text.split(' ');
  const accentWords = accent ? accent.split(' ') : [];

  const viewportProp = immediate
    ? { animate: 'visible' as const }
    : {
        whileInView: 'visible' as const,
        viewport: { once: true, amount: 0.3 },
      };

  return (
    <Tag className={className}>
      <motion.span
        initial="hidden"
        {...viewportProp}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.055,
              delayChildren: delay,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, idx) => (
          <span key={`w-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em] -mb-[0.06em]">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '108%', opacity: 0.01 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.72, ease: EDITORIAL_EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
        {accentWords.map((word, idx) => (
          <span
            key={`a-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em] -mb-[0.06em]"
          >
            <motion.span
              className={`inline-block ${accentClassName}`}
              variants={{
                hidden: { y: '108%', opacity: 0.01 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.78, ease: EDITORIAL_EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/**
 * SectionReveal
 * Varied tasteful scroll-triggered entrance choreography.
 */
type RevealVariant = 'rise' | 'left' | 'right' | 'scale' | 'blur';

interface SectionRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

const REVEAL_INITIAL: Record<RevealVariant, Record<string, number | string>> = {
  rise: { opacity: 0, y: 30 },
  left: { opacity: 0, x: -34 },
  right: { opacity: 0, x: 34 },
  scale: { opacity: 0, scale: 0.94, y: 16 },
  blur: { opacity: 0, y: 18, filter: 'blur(8px)' },
};

const REVEAL_VISIBLE: Record<RevealVariant, Record<string, number | string>> = {
  rise: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1, y: 0 },
  blur: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

export function SectionReveal({
  children,
  variant = 'rise',
  delay = 0,
  duration = 0.72,
  className = '',
  immediate = false,
}: SectionRevealProps) {
  const trigger = immediate
    ? { animate: REVEAL_VISIBLE[variant] }
    : {
        whileInView: REVEAL_VISIBLE[variant],
        viewport: { once: true, amount: 'some' as const },
      };

  return (
    <motion.div
      initial={REVEAL_INITIAL[variant]}
      {...trigger}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerGroup / StaggerItem
 * Coordinated sequential reveals for grids, strips, and lists.
 */
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.08,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.65, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * ClipReveal
 * Curtain-like editorial clip-path reveal with a subtle scale settle for photography.
 */
export function ClipReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  delay?: number;
  immediate?: boolean;
}) {
  const hiddenOffset =
    direction === 'left'
      ? { opacity: 0, x: -28, scale: 1.03 }
      : direction === 'right'
        ? { opacity: 0, x: 28, scale: 1.03 }
        : { opacity: 0, y: 26, scale: 1.03 };

  const visibleState = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  const trigger = immediate
    ? { animate: visibleState }
    : {
        whileInView: visibleState,
        viewport: { once: true, amount: 'some' as const },
      };

  return (
    <motion.div
      initial={hiddenOffset}
      {...trigger}
      transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * TiltFrame
 * Silky subtle 3D parallax hover depth powered by react-parallax-tilt.
 */
export function TiltFrame({
  children,
  className = '',
  maxAngle = 6,
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  maxAngle?: number;
  glare?: boolean;
}) {
  return (
    <Tilt
      tiltMaxAngleX={maxAngle}
      tiltMaxAngleY={maxAngle}
      perspective={1100}
      scale={1.015}
      transitionSpeed={900}
      glareEnable={glare}
      glareMaxOpacity={0.14}
      glareColor="#ffffff"
      glarePosition="all"
      glareBorderRadius="24px"
      className={className}
    >
      {children}
    </Tilt>
  );
}

/**
 * MagneticWrap
 * Tactile cursor-following magnetic pull for primary call-to-action buttons.
 */
export function MagneticWrap({
  children,
  strength = 0.22,
  className = '',
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.45 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * SpotlightCard
 * Subtle cursor-tracking ambient radial highlight over cards and panels.
 */
export function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(42, 110, 97, 0.14)',
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * AmbientAurora
 * Gentle GPU-animated teal & amber light orbs inside deep-teal hero sections.
 */
export function AmbientAurora() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="aurora-orb aurora-orb-1" />
      <div className="aurora-orb aurora-orb-2" />
      <div className="aurora-orb aurora-orb-3" />
    </div>
  );
}

/**
 * AnimatedConnectorPath
 * Draws a sleek horizontal dashed/curved path connecting the 4 enrollment steps on scroll.
 */
export function AnimatedConnectorPath() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 55%'],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      ref={ref}
      className="hidden lg:block absolute top-7 left-10 right-10 h-6 pointer-events-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 40"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        <path
          d="M0 20 C 160 2, 320 38, 500 20 C 680 2, 840 38, 1000 20"
          stroke="#CBDCD7"
          strokeWidth="2.5"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
        <motion.path
          d="M0 20 C 160 2, 320 38, 500 20 C 680 2, 840 38, 1000 20"
          stroke="url(#abilityStepGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <defs>
          <linearGradient id="abilityStepGrad" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D62828" />
            <stop offset="45%" stopColor="#E59B11" />
            <stop offset="100%" stopColor="#17433B" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * ScrollChapterRail
 * Subtle desktop right-side chapter progress indicator with jump links.
 */
interface Chapter {
  id: string;
  label: string;
}

export function ScrollChapterRail({ chapters }: { chapters: Chapter[] }) {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });
  const pct = useTransform(scrollYProgress, (v) => Math.round(v * 100));
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? '');
  const [progressText, setProgressText] = useState(0);

  React.useEffect(() => {
    const unsub = pct.on('change', (latest) => setProgressText(latest));
    const onScroll = () => {
      let current = chapters[0]?.id ?? '';
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = ch.id;
          }
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      unsub();
      window.removeEventListener('scroll', onScroll);
    };
  }, [chapters, pct]);

  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="Page sections"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      <div className="relative flex flex-col items-end gap-2 pr-3.5">
        <div className="absolute right-0 top-1 bottom-1 w-[2px] rounded-full bg-[#CBDCD7]/70 overflow-hidden">
          <motion.div
            style={{ scaleY, transformOrigin: '50% 0%' }}
            className="w-full h-full bg-gradient-to-b from-[#D62828] via-[#E59B11] to-[#17433B]"
          />
        </div>
        {chapters.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jump(ch.id)}
              className="group flex items-center gap-2 text-right cursor-pointer"
              aria-label={`Jump to ${ch.label}`}
            >
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0D2924] text-[#F5B841] opacity-100 translate-x-0 shadow-sm'
                    : 'bg-white/90 text-[#17433B] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 shadow-sm border border-[#DCEBE6]'
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`w-2 h-2 rounded-full transition-transform ${
                  isActive ? 'bg-[#E59B11] scale-125' : 'bg-[#7A9C95] group-hover:bg-[#17433B]'
                }`}
              />
            </button>
          );
        })}
      </div>
      <span className="font-mono text-[10px] font-bold text-[#405551] bg-white/85 backdrop-blur-sm px-1.5 py-0.5 rounded border border-[#DCEBE6] tabular-nums">
        {String(progressText).padStart(2, '0')}%
      </span>
    </aside>
  );
}