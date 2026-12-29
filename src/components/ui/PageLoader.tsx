'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SITE_INFO } from '../../data/siteData';

/**
 * First-visit loader: a line in the logo's colours draws a house, the windows light up,
 * then the front door opens and widens until the page fills the screen.
 *
 * The whole sequence is CSS (see "Page loader" in globals.css), so it starts before
 * hydration and always clears itself. React only removes the finished overlay.
 * Positions are measured from the centre of the screen because the door is a real hole
 * cut into this overlay with clip-path.
 */
export function PageLoader() {
  const [visible, setVisible] = useState(true);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Resolves at once if the sequence ended before hydration, or never ran (reduced motion).
    let active = true;
    const running = ref.current?.getAnimations() ?? [];
    Promise.allSettled(running.map((a) => a.finished)).then(() => {
      if (active) setVisible(false);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading Ability Care Services"
      className="page-loader fixed inset-0 z-[100] overflow-hidden bg-[#EEF5F3] select-none"
    >
      {/* Ground, running in from the left and out to the right */}
      <span className="loader-ground-in absolute left-0 right-[calc(50%+96px)] top-[calc(50%+56px)] h-2 bg-[#D62828]" />
      <span className="loader-ground-out absolute right-0 left-[calc(50%+96px)] top-[calc(50%+56px)] h-2 bg-[#2A6E61]" />

      <svg
        viewBox="0 0 260 234"
        fill="none"
        aria-hidden="true"
        className="absolute left-[calc(50%-130px)] top-[calc(50%-170px)] w-[260px] h-[234px]"
      >
        <defs>
          <linearGradient id="loader-line" gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="230" y2="0">
            <stop offset="0" stopColor="#D62828" />
            <stop offset="0.5" stopColor="#F5B841" />
            <stop offset="1" stopColor="#2A6E61" />
          </linearGradient>
        </defs>
        <path className="loader-walls" d="M30 230V104L130 22 230 104V230Z" fill="#FFFFFF" />
        <path
          className="loader-outline"
          pathLength={1}
          d="M30 230V104L130 22 176 60V34H200V79.4L230 104V230"
          stroke="url(#loader-line)"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {[52, 174].map((x) => (
          <g key={x} className="loader-walls">
            <rect x={x} y="134" width="34" height="38" rx="3" fill="#CBDCD7" />
            <rect className="loader-light" x={x} y="134" width="34" height="38" rx="3" fill="#F5B841" />
            <path d={`M${x + 17} 134V172M${x} 153H${x + 34}`} stroke="#FFFFFF" strokeWidth="3" />
          </g>
        ))}
        {/* Door leaf, hinged on the left */}
        <g className="loader-walls">
          <g className="loader-door">
            <rect x="102" y="126" width="56" height="104" fill="#17433B" />
            <circle cx="149" cy="180" r="3.5" fill="#F5B841" />
          </g>
        </g>
      </svg>

      {/* Offset balances the empty space on the right of the logo file */}
      <img
        src={SITE_INFO.logo}
        alt=""
        className="loader-logo absolute left-[calc(50%+22px)] sm:left-[calc(50%+25px)] top-[calc(50%+104px)] -translate-x-1/2 h-14 sm:h-16 w-auto max-w-[80vw] object-contain"
      />
    </div>
  );
}
