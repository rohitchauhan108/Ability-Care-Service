import type { Metadata } from 'next';
import { MissionView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Mission Statement — Ethics, Dignity & Quality of Life',
  description:
    'Read the official mission statement and core care values guiding Ability Care Services, Inc. across Central Florida.',
  alternates: { canonical: '/mission' },
};

export default function Page() {
  return <MissionView />;
}
