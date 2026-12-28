import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ClientShell } from '../components/ClientShell';
import { CPR_CLASSES_ENABLED, SITE_INFO } from '../data/siteData';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://abilitycareservices.com';

export const viewport: Viewport = {
  themeColor: '#17433B',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: CPR_CLASSES_ENABLED
      ? 'Ability Care Services — Home Health, Companionship & CPR in Clermont, FL'
      : 'Ability Care Services — Home Health & Companionship in Clermont, FL',
    template: '%s | Ability Care Services',
  },
  description:
    CPR_CLASSES_ENABLED
      ? 'Medicare-certified home health, personal care, and AHA BLS CPR training in Clermont, FL serving Lake, Sumter, Hernando, and Citrus counties.'
      : 'Medicare-certified home health, personal care, and companion care in Clermont, FL serving Lake, Sumter, Hernando, and Citrus counties.',
  keywords: [
    'home health care Clermont FL',
    'Ability Care Services',
    'Medicare certified home health Florida',
    'skilled nursing Lake County FL',
    'physical therapy at home Clermont',
    'companion care Sumter Hernando Citrus',
    ...(CPR_CLASSES_ENABLED ? ['AHA BLS CPR classes Clermont FL'] : []),
  ],
  authors: [{ name: SITE_INFO.name }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: SITE_INFO.name,
    title: 'Ability Care Services — Finding the Ability in Every Day',
    description:
      CPR_CLASSES_ENABLED
        ? 'Skilled nursing, physical, occupational & speech therapy, aides, companion care, and CPR classes across Central Florida.'
        : 'Skilled nursing, physical, occupational & speech therapy, aides, and companion care across Central Florida.',
    images: [
      {
        url: '/src/assets/images/hero_ability_movement_1798265463809.jpg',
        width: 1200,
        height: 675,
        alt: 'Ability Care Services therapist walking alongside an older adult at home',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: CPR_CLASSES_ENABLED
      ? 'Ability Care Services — Home Health, Companionship & CPR in Clermont, FL'
      : 'Ability Care Services — Home Health & Companionship in Clermont, FL',
    description:
      CPR_CLASSES_ENABLED
        ? 'Medicare-certified home health, personal care, and AHA BLS CPR training across Lake, Sumter, Hernando, and Citrus counties.'
        : 'Medicare-certified home health, personal care, and companion care across Lake, Sumter, Hernando, and Citrus counties.',
    images: ['/src/assets/images/hero_ability_movement_1798265463809.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
};

const medicalBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: SITE_INFO.name,
  slogan: SITE_INFO.logoSlogan,
  url: siteUrl,
  telephone: '+1-352-227-1411',
  faxNumber: '+1-352-988-6464',
  email: SITE_INFO.email,
  logo: `${siteUrl}${SITE_INFO.logo}`,
  image: `${siteUrl}/src/assets/images/hero_ability_movement_1798265463809.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '635 W. Highway 50, Suite E',
    addressLocality: 'Clermont',
    addressRegion: 'FL',
    postalCode: '34711',
    addressCountry: 'US',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Lake County, FL' },
    { '@type': 'AdministrativeArea', name: 'Sumter County, FL' },
    { '@type': 'AdministrativeArea', name: 'Hernando County, FL' },
    { '@type': 'AdministrativeArea', name: 'Citrus County, FL' },
  ],
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'accreditation',
    recognizedBy: { '@type': 'Organization', name: 'Accreditation Commission for Health Care (ACHC)' },
  },
  medicalSpecialty: [
    'Nursing',
    'PhysicalTherapy',
    'OccupationalTherapy',
    'SpeechPathology',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-white text-[#0E1F1C] antialiased selection:bg-[#2A6E61] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalBusinessJsonLd) }}
        />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
