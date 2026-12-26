'use client';

import React, { useState } from 'react';
import { AbilityCareMark } from '../icons/CareIcons';

interface MotionImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
  caption?: string;
}

export function MotionImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  caption,
}: MotionImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#E4ECEA] ${aspectClass} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F2F6F5] to-[#DCE8E4] text-[#1D4E45]"
        >
          <AbilityCareMark className="w-11 h-11 mb-3 opacity-80" />
          <span className="font-semibold text-[18px] leading-snug text-[#102026]">
            {caption ?? alt}
          </span>
        </div>
      )}
    </figure>
  );
}