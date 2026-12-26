import type { Metadata } from 'next';
import { ContactView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Contact Us — Clermont Office & After-Hours Line',
  description:
    'Call 352-227-1411, after-hours 407-729-8600, or visit 635 W. Highway 50, Suite E, Clermont, FL 34711. Open Mon–Fri, 9am–5pm.',
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return <ContactView />;
}
