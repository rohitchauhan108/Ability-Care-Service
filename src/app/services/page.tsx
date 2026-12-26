import type { Metadata } from 'next';
import { ServicesDirectoryView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Home Health & Home Care Services',
  description:
    'Skilled nursing, physical, occupational & speech therapy, home health aides, companion care, homemaking, and appointment companions in Central Florida.',
  alternates: { canonical: '/services' },
};

export default function Page() {
  return <ServicesDirectoryView />;
}
