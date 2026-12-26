import type { Metadata } from 'next';
import { AboutView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'About Us — Clermont Home Health & Care Team',
  description:
    'Screened, background-checked nurses, therapists, aides, and companions serving Hernando, Lake, Sumter, and Citrus counties from Clermont, FL.',
  alternates: { canonical: '/about' },
};

export default function Page() {
  return <AboutView />;
}
