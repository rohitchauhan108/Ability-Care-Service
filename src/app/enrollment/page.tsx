import type { Metadata } from 'next';
import { EnrollmentView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Enrollment & Referrals — Set an Appointment',
  description:
    'Set an appointment or submit a client referral with Ability Care Services in Clermont, Florida.',
  alternates: { canonical: '/enrollment' },
};

export default function Page() {
  return <EnrollmentView />;
}
