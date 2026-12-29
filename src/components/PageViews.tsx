'use client';

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { HomePage } from './sections/HomePage';
import {
  CareersPage,
  ContactPage,
  EnrollmentPage,
  MissionPage,
  ServicesDirectoryPage,
  TestimonialsPage,
} from './pages/InternalPages';
import { AboutPage } from './pages/AboutPage';
import { CprPage } from './pages/CprPage';
import { FaqsPage } from './pages/FaqsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';

function useNavigate() {
  const router = useRouter();
  return useCallback(
    (path: string) => {
      const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
      router.push(normalized);
    },
    [router]
  );
}

export function HomeView() {
  const onNavigate = useNavigate();
  return <HomePage onNavigate={onNavigate} />;
}

export function AboutView() {
  const onNavigate = useNavigate();
  return <AboutPage onNavigate={onNavigate} />;
}

export function MissionView() {
  const onNavigate = useNavigate();
  return <MissionPage onNavigate={onNavigate} />;
}

export function ServicesDirectoryView() {
  const onNavigate = useNavigate();
  return <ServicesDirectoryPage onNavigate={onNavigate} />;
}

export function ServiceDetailView({ slug }: { slug: string }) {
  const onNavigate = useNavigate();
  return <ServiceDetailPage slug={slug} onNavigate={onNavigate} />;
}

export function CprView() {
  return <CprPage />;
}

export function FaqsView() {
  const onNavigate = useNavigate();
  return <FaqsPage onNavigate={onNavigate} />;
}

export function EnrollmentView() {
  return <EnrollmentPage />;
}

export function CareersView() {
  return <CareersPage />;
}

export function ResourcesView() {
  const onNavigate = useNavigate();
  return <ResourcesPage onNavigate={onNavigate} />;
}

export function TestimonialsView() {
  return <TestimonialsPage />;
}

export function ContactView() {
  return <ContactPage />;
}
