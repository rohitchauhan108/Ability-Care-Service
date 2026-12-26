import type { Metadata } from 'next';
import { TestimonialsView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Stories from Clients — Verified Care Feedback',
  description:
    'Verified impressions and feedback themes from patients and families served by Ability Care Services in Central Florida.',
  alternates: { canonical: '/testimonials' },
};

export default function Page() {
  return <TestimonialsView />;
}
