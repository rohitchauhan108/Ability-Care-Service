import React from 'react';
import { SITE_INFO } from '../../data/siteData';

/** Renders copy on a dark surface, turning the office number inside it into a tap-to-call link. */
export function PhoneText({ text }: { text: string }) {
  const [before, after] = text.split(SITE_INFO.phone);
  if (after === undefined) return <>{text}</>;
  return (
    <>
      {before}
      <a
        href={SITE_INFO.phoneHref}
        className="focus-light font-bold text-[#F5B841] underline decoration-2 underline-offset-4 hover:text-white transition-colors whitespace-nowrap"
      >
        {SITE_INFO.phone}
      </a>
      {after}
    </>
  );
}
