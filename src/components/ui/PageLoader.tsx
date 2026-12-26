'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_INFO } from '../../data/siteData';

/**
 * Refined, lightweight branded preloader showcasing the official Ability Care logo
 * and its signature red → gold → teal progression bar.
 */
export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const frame = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(frame);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Ability Care Services"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center p-6 select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6 w-full max-w-[320px]"
          >
            <img
              src={SITE_INFO.logo}
              alt="Ability Care Services"
              className="h-14 sm:h-16 w-auto object-contain"
            />

            <div className="w-full space-y-2.5">
              <div className="w-full h-1.5 rounded-full bg-[#EEF5F3] overflow-hidden">
                <div
                  className="h-full logo-accent-bar rounded-full transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[12px] font-medium text-[#5C726D]">
                <span>Finding the &ldquo;ability&rdquo; in disability</span>
                <span className="font-mono text-[#17433B]">{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}