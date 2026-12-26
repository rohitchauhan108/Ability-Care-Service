'use client';

import React from 'react';
import { CalendarCheck, Phone } from 'lucide-react';
import { SITE_INFO } from '../../data/siteData';

interface FloatingActionsProps {
  onNavigate: (path: string) => void;
}

/**
 * Clean bottom-right floating action stack:
 * - Appointment / Enrollment quick button
 * - Call office quick button
 */
export function FloatingActions({ onNavigate }: FloatingActionsProps) {
  return (
    <div
      className="fixed bottom-5 right-5 z-[54] flex flex-col items-end gap-2.5"
      aria-label="Quick contact actions"
    >
      {/* Book Appointment Quick Button */}
      <button
        type="button"
        onClick={() => onNavigate('/enrollment')}
        aria-label="Set an Appointment"
        className="group inline-flex items-center gap-2 h-12 px-3.5 rounded-full bg-[#E59B11] text-[#0D2924] border-2 border-white shadow-[0_12px_30px_-10px_rgba(13,41,36,0.45)] hover:bg-[#F5B841] transition-all cursor-pointer"
      >
        <CalendarCheck className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline max-w-0 overflow-hidden group-hover:max-w-[140px] whitespace-nowrap text-[13px] font-bold transition-all duration-300">
          Appointment
        </span>
      </button>

      {/* Direct Call Quick Button */}
      <a
        href={SITE_INFO.phoneHref}
        aria-label={`Call Ability Care Services at ${SITE_INFO.phone}`}
        className="group inline-flex items-center gap-2 h-12 px-3.5 rounded-full bg-[#17433B] text-white border-2 border-white shadow-[0_12px_30px_-10px_rgba(13,41,36,0.5)] hover:bg-[#2A6E61] transition-all"
      >
        <Phone className="w-5 h-5 shrink-0 text-[#F5B841]" />
        <span className="hidden sm:inline max-w-0 overflow-hidden group-hover:max-w-[140px] whitespace-nowrap font-mono text-[13px] font-bold transition-all duration-300">
          {SITE_INFO.phone}
        </span>
      </a>
    </div>
  );
}