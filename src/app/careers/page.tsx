import type { Metadata } from 'next';
import { CareersView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Careers — Home Health & Caregiver Jobs in Central Florida',
  description:
    'Apply for Home Health (PT, OT, ST, RN, LPN) or Home Care (CNA, HHA, Companion) opportunities across Lake, Sumter, Hernando, and Citrus counties.',
  alternates: { canonical: '/careers' },
};

export default function Page() {
  return <CareersView />;
}
