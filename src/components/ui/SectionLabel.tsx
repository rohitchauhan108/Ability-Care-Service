import React from 'react';

interface SectionLabelProps {
  children: React.ReactNode;
  /** `light` for white/mist sections, `dark` for deep-teal sections. */
  tone?: 'light' | 'dark';
  /** Replaces the default gold marker. */
  icon?: React.ReactNode;
}

const TONES = {
  light: 'bg-[#FDF0D0] border-[#EBC777] text-[#17433B]',
  dark: 'bg-[#F5B841]/15 border-[#F5B841]/45 text-[#FFD37A]',
};

/**
 * SectionLabel
 * Highlighted label shown above a section or page headline.
 */
export function SectionLabel({ children, tone = 'light', icon }: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-lg border px-3.5 py-2 text-[15px] sm:text-[16px] font-bold leading-tight tracking-[0.02em] ${TONES[tone]}`}
    >
      {icon ?? <span className="w-1 h-4 rounded-full bg-[#E59B11] shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
