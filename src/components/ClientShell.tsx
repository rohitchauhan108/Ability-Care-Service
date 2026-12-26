'use client';

import React, { useCallback, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { PageLoader } from './ui/PageLoader';
import { AccessibilityWidget } from './ui/AccessibilityWidget';
import { FloatingActions } from './ui/FloatingActions';
import { refreshScrollTriggers, useLenisScrollTrigger } from './ui/EditorialMotion';

export function ClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const lenisRef = useLenisScrollTrigger();

  const navigate = useCallback(
    (rawPath: string) => {
      const normalized = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
      if (normalized !== pathname) {
        router.push(normalized);
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: false });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pathname, router, lenisRef]
  );

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    refreshScrollTriggers();
  }, [pathname, lenisRef]);

  return (
    <MotionConfig reducedMotion="user">
      <PageLoader />
      <div className="min-h-screen flex flex-col bg-white text-[#102026]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-5 focus:py-3 focus:rounded-lg focus:bg-[#17433B] focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar currentPath={pathname} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer onNavigate={navigate} />

        {/* Visually Impaired Accessibility Icon (Bottom-Left, Alt + A) */}
        <AccessibilityWidget />

        {/* Quick Floating Actions (Bottom-Right: Appointment, Call) */}
        <FloatingActions onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
