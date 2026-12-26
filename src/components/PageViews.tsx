'use client';

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { HomePage } from './sections/HomePage';
import {
  AboutPage,
  CareersPage,
  ContactPage,
  CprPage,
  EnrollmentPage,
  MissionPage,
  ResourcesPage,
  ServiceDetailPage,
  ServicesDirectoryPage,
  TestimonialsPage,
} from './pages/InternalPages';
import { FaqsPage } from './pages/FaqsPage';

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
  return <ResourcesPage />;
}

export function TestimonialsView() {
  const onNavigate = useNavigate();
  return <TestimonialsPage onNavigate={onNavigate} />;
}

export function ContactView() {
  return <ContactPage />;
}
