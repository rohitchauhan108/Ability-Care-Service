import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Geometric brand emblem derived from shelter (roof/home),
 * human care (organic leaf/embrace), and forward ability.
 */
export function AbilityCareMark({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.5 19.5L20 7.5L33.5 19.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 18V30.5C11 31.6046 11.8954 32.5 13 32.5H27C28.1046 32.5 29 31.6046 29 30.5V18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 27.5C20 27.5 15 23.6 15 19.8C15 17.6 16.7 16 18.4 16C19.3 16 20 16.6 20 17.3C20 16.6 20.7 16 21.6 16C23.3 16 25 17.6 25 19.8C25 23.6 20 27.5 20 27.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Unified custom service illustration system (consistent 1.4 stroke weight) */
export function SkilledNursingIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="15.5" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.35" />
      <path d="M20 12.5V27.5M12.5 20H27.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M20 7.5C23.5 7.5 26.5 9.1 28.6 11.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PhysicalTherapyIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="9.5" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M11 19C14.5 16.5 17.5 16 20 16C22.5 16 25.5 16.5 29 19"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20 16V24.5M20 24.5L14.5 32.5M20 24.5L25.5 32.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 32.5H31"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.35"
      />
    </svg>
  );
}

export function OccupationalTherapyIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.5 21.5C12.5 16.5 15.8 13.5 20 13.5C24.2 13.5 27.5 16.5 27.5 21.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8.5 23.5C10.8 28 15 31 20 31C25 31 29.2 28 31.5 23.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20 8V13.5M14.5 22H25.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="20" cy="22" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function SpeechTherapyIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.5 18.5C10.5 13 15 9 20.5 9C26 9 30.5 13 30.5 18.5C30.5 24 26 28 20.5 28H14L9.5 31.5L10.8 25.5C10.6 23.3 10.5 20.8 10.5 18.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 18.5V18.6M20.5 15.8V21.2M25 17.2V19.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HomeHealthAideIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 26.5C11 22.8 14.2 21 20 21C25.8 21 29 22.8 29 26.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8.5 29.5H31.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.4"
      />
      <path
        d="M20 17.5C20 17.5 15.5 14.1 15.5 10.8C15.5 9 16.9 7.8 18.5 7.8C19.3 7.8 20 8.3 20 8.9C20 8.3 20.7 7.8 21.5 7.8C23.1 7.8 24.5 9 24.5 10.8C24.5 14.1 20 17.5 20 17.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CompanionIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="15.5" cy="14" r="3.8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="25.5" cy="15.5" r="3.1" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8.5 29C8.5 24.8 11.6 22 15.5 22C19.4 22 22.5 24.8 22.5 29"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M23.5 23.2C27.5 23.2 31 25.5 31 29"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HomemakerIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.5 19.5L20 9L32.5 19.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 18V30.5H28.5V18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 30.5V23.5C16.5 22.4 17.4 21.5 18.5 21.5H21.5C22.6 21.5 23.5 22.4 23.5 23.5V30.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AppointmentIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="8.5"
        y="11"
        width="23"
        height="20.5"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M8.5 17H31.5" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.4" />
      <path d="M14.5 7.5V12.5M25.5 7.5V12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M16 24L18.8 26.8L24.5 21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServiceIconBySlug({ slug, className = 'w-9 h-9' }: { slug: string; className?: string }) {
  switch (slug) {
    case 'skilled-nursing':
      return <SkilledNursingIcon className={className} />;
    case 'physical-therapy':
      return <PhysicalTherapyIcon className={className} />;
    case 'occupational-therapy':
      return <OccupationalTherapyIcon className={className} />;
    case 'speech-therapy':
      return <SpeechTherapyIcon className={className} />;
    case 'home-health-aide':
      return <HomeHealthAideIcon className={className} />;
    case 'companion-services':
      return <CompanionIcon className={className} />;
    case 'homemaker-services':
      return <HomemakerIcon className={className} />;
    case 'appointment-companion':
      return <AppointmentIcon className={className} />;
    default:
      return <AbilityCareMark className={className} />;
  }
}

/** Organic botanical leaf line-art accent for subtle editorial compositions */
export function BotanicalAccent({ className = 'w-28 h-28' }: IconProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 98C36 74 58 46 98 22"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M44 72C32 62 29 48 38 36C48 44 51 58 44 72Z"
        stroke="currentColor"
        strokeWidth="1.0"
      />
      <path
        d="M66 49C56 38 56 26 67 16C75 26 76 39 66 49Z"
        stroke="currentColor"
        strokeWidth="1.0"
      />
      <path
        d="M52 63C66 60 80 65 89 77C75 81 61 76 52 63Z"
        stroke="currentColor"
        strokeWidth="1.0"
      />
      <path
        d="M74 42C86 40 97 44 105 53C93 56 82 52 74 42Z"
        stroke="currentColor"
        strokeWidth="1.0"
      />
    </svg>
  );
}
