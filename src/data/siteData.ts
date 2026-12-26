export type ServiceCategory = 'home-health' | 'home-care';

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  categoryLabel: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  focusPoints: string[];
  whoItHelps: string;
  howVisitsWork: string;
}

export interface FeedbackTheme {
  id: string;
  theme: string;
  quote: string;
  source: string;
}

export interface TeamDiscipline {
  id: string;
  number: string;
  role: string;
  credentials: string;
}

export interface CprCourse {
  id: string;
  number: string;
  title: string;
  duration: string;
  format: string;
  audience: string;
  description: string;
}

export interface ExternalResource {
  group: 'families' | 'organizations';
  name: string;
  url: string;
  description: string;
}

export const IMAGES = {
  logo: '/src/assets/images/ability_care_logo.png',
  heroAbilityMovement: '/src/assets/images/hero_ability_movement_1798265463809.jpg',
  heroCareHome: '/src/assets/images/hero_care_home_1798263604378.jpg',
  storyHealingHome: '/src/assets/images/story_healing_home_1798263604232.jpg',
  skilledNursing: '/src/assets/images/service_skilled_nursing_1798263604096.jpg',
  physicalTherapy: '/src/assets/images/service_physical_therapy_1798263605794.jpg',
  occupationalTherapy: '/src/assets/images/service_occupational_therapy_1798265462202.jpg',
  speechTherapy: '/src/assets/images/service_speech_therapy_1798265462306.jpg',
  companionHome: '/src/assets/images/service_companion_home_1798263605224.jpg',
  homemakerClean: '/src/assets/images/service_homemaker_clean_1798265461601.jpg',
  cprTraining: '/src/assets/images/service_cpr_training_1798265461776.jpg',
  careersCareTeam: '/src/assets/images/careers_care_team_1798263606216.jpg',
};

export const SITE_INFO = {
  name: 'Ability Care Services, Inc.',
  shortName: 'Ability Care Services',
  logo: IMAGES.logo,
  logoSlogan: 'Finding the "ability" in disability',
  phone: '352-227-1411',
  phoneHref: 'tel:+13522271411',
  afterHoursPhone: '407-729-8600',
  afterHoursHref: 'tel:+14077298600',
  email: 'administrator@abilitycareservices.com',
  emailHref: 'mailto:administrator@abilitycareservices.com',
  addressLine1: '635 W. Highway 50, Suite E',
  addressLine2: 'Clermont, FL 34711',
  fullAddress: '635 W. Highway 50, Suite E, Clermont, FL 34711',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=635+W+Highway+50+Suite+E+Clermont+FL+34711',
  hoursWeekday: 'Mon – Fri: 9am – 5pm',
  hoursWeekend: 'Sat & Sun: Closed',
  licenseAhca: 'AHCA #299994760',
  medicareCcn: 'Medicare CCN 687226',
  counties: ['Lake County', 'Sumter County', 'Hernando County', 'Citrus County'],
  missionStatement:
    'We strive to provide a comprehensive brand of care that radiates throughout the entire home, giving hope and touching the lives of those we serve—preserving dignity, independence, and quality of life.',
  fullMission:
    'We strive to provide a comprehensive brand of care that radiates throughout the entire home, giving hope and touching the lives of those we serve. It is our duty to deliver services that are in conformity with the law and the highest standard of ethics. We aim to preserve the dignity of our patients through exceptional care delivery that promotes independence and quality of life.',
};

export const REAL_LINKS = {
  officialSite: 'https://abilitycareservices.com/',
  aboutUs: 'https://abilitycareservices.com/home-health-care-about-us',
  services: 'https://abilitycareservices.com/home-health-care-services',
  careers: 'https://abilitycareservices.com/careers',
  homeHealthApplication: 'https://abilitycareservices.com/home-health-application',
  openPositions: 'https://abilitycareservices.com/open-positions',
  enrollment: 'https://abilitycareservices.com/home-health-care-enrollment',
  setAppointment: 'https://abilitycareservices.com/home-health-care-set-an-appointment',
  submitReferrals: 'https://abilitycareservices.com/home-health-care-submit-your-referrals',
  satisfactionSurvey: 'https://abilitycareservices.com/home-health-care-client-satisfaction-survey',
  resources: 'https://abilitycareservices.com/home-health-care-resources',
  cprInfo: 'https://abilitycareservices.com/cpr-information',
  cprCalendar: 'https://abilitycareservices.com/heartsaver-calendar',
  servicesMap: 'https://abilitycareservices.com/services-map',
  locationPage: 'https://abilitycareservices.com/home-health-care-our-location',
  contactUs: 'https://abilitycareservices.com/home-health-care-contact-us',
  ceuChoice: 'http://www.ceuchoice.com',
  weeklyForm: 'https://abilitycareservices.com/weekly-form',
  citrusWeeklyForm: 'https://abilitycareservices.com/citrus-weekly-form',
};

export const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    label: 'Find us on Facebook',
    url: 'https://www.facebook.com/',
  },
  {
    name: 'Twitter',
    label: 'Follow us on Twitter',
    url: 'https://twitter.com/',
  },
];

export interface CareerApplicationLink {
  id: string;
  step: string;
  title: string;
  description: string;
  url: string;
}

export const HOME_HEALTH_APPLICATIONS: CareerApplicationLink[] = [
  {
    id: 'general',
    step: 'Step 01',
    title: 'General Application (Home Health)',
    description: 'Complete the general application first for any career in our Home Health department.',
    url: 'https://www.cognitoforms.com/AbilityCareServicesInc/EmploymentApplicationHomeHealth',
  },
  {
    id: 'ot',
    step: 'Step 02',
    title: 'Occupational Therapy – Self-Assessment',
    description: 'Required skills checklist for Occupational Therapist (OT) applicants.',
    url: 'https://www.cognitoforms.com/AbilityCareServicesInc/SelfAssessmentSkillsChecklistOccupationalTherapy',
  },
  {
    id: 'pt',
    step: 'Step 03',
    title: 'Physical Therapy – Self-Assessment',
    description: 'Required skills checklist for Physical Therapist (PT) applicants.',
    url: 'https://www.cognitoforms.com/AbilityCareServicesInc/SelfAssessmentSkillsChecklistPhysicalTherapy',
  },
  {
    id: 'st',
    step: 'Step 04',
    title: 'Speech-Language Pathologist – Self-Assessment',
    description: 'Required skills checklist for Speech-Language Pathologist (SLP) applicants.',
    url: 'https://www.cognitoforms.com/AbilityCareServicesInc/SelfAssessmentSkillsChecklistSpeechLanguagePathologist',
  },
  {
    id: 'nursing',
    step: 'Step 05',
    title: 'Skilled Nursing (RN / LPN) – Self-Assessment',
    description: 'Required skills checklist for Registered Nurse and LPN applicants.',
    url: 'https://www.cognitoforms.com/AbilityCareServicesInc/selfassessmentskillschecklistskillednursingrnlpn',
  },
];

export interface HomeCareOpenPosition {
  id: string;
  county: string;
  title: string;
  cities: string;
  status: string;
}

export const HOME_CARE_POSITIONS: HomeCareOpenPosition[] = [
  {
    id: 'hernando',
    county: 'Hernando County',
    title: 'Caregiver – Hernando County',
    cities: 'Brooksville, Spring Hill, Weeki Wachee, and Ridge Manor',
    status: 'Immediate Start',
  },
  {
    id: 'lake',
    county: 'Lake County',
    title: 'Caregiver – Lake County',
    cities: 'Clermont, Lady Lake, Leesburg, and Mount Dora / Eustis',
    status: 'Immediate Start',
  },
  {
    id: 'citrus',
    county: 'Citrus County',
    title: 'Caregiver – Citrus County',
    cities: 'Inverness, Hernando, Floral City, and Homosassa',
    status: 'Immediate Start',
  },
  {
    id: 'sumter',
    county: 'Sumter County',
    title: 'Caregiver – Sumter County',
    cities: 'The Villages, Bushnell, Lady Lake, and Wildwood',
    status: 'Immediate Start',
  },
];

export const HOME_CARE_REQUIREMENTS = [
  'Proof of residency documents (Driver’s License & Social Security card)',
  'Active CPR certification card',
  'Proof of previous CNA or HHA training',
  'Eligible Level II background check',
  'Availability for at least 20 hours per week',
  'Ability to travel / drive reliably',
  'Ability to lift at least 50 lbs',
];

export const HOME_CARE_COMPENSATION =
  'All positions are contractor (1099) status, paid bi-weekly via direct deposit. Contract pay rate is negotiable, dependent upon experience.';

export const SERVICES: ServiceItem[] = [
  {
    id: 'skilled-nursing',
    slug: 'skilled-nursing',
    number: '01',
    title: 'Skilled Nursing',
    shortTitle: 'Nursing',
    category: 'home-health',
    categoryLabel: 'Home Health',
    summary: 'RN & LPN clinical care, wound management, and medication oversight at home.',
    description:
      'Licensed nurses coordinate with your physician to manage recovery, wound care, and medication plans in the calm of home.',
    image: IMAGES.skilledNursing,
    imageAlt: 'Registered nurse speaking attentively with an older adult at home',
    focusPoints: [
      'Health evaluations & ongoing monitoring',
      'Wound care & post-surgical checks',
      'Medication education & support',
      'Physician-ordered care coordination',
    ],
    whoItHelps: 'Patients recovering from surgery, hospitalization, or complex medical conditions.',
    howVisitsWork: 'Starts with a physician referral and an individualized in-home nurse evaluation.',
  },
  {
    id: 'physical-therapy',
    slug: 'physical-therapy',
    number: '02',
    title: 'Physical Therapy',
    shortTitle: 'Physical Therapy',
    category: 'home-health',
    categoryLabel: 'Home Health',
    summary: 'One-on-one strength, balance, and mobility training inside your real home.',
    description:
      'Targeted rehabilitation that helps restore safe walking, joint strength, and confidence after surgery, injury, or a fall.',
    image: IMAGES.physicalTherapy,
    imageAlt: 'Physical therapist guiding an older woman through mobility exercises at home',
    focusPoints: [
      'Post-surgical & joint recovery',
      'Balance & fall-risk reduction',
      'Strength & range-of-motion training',
      'Clear daily home exercise guides',
    ],
    whoItHelps: 'Older adults rebuilding strength or recovering from orthopedic procedures.',
    howVisitsWork: 'Practiced directly in the hallways, stairs, and rooms you navigate every day.',
  },
  {
    id: 'occupational-therapy',
    slug: 'occupational-therapy',
    number: '03',
    title: 'Occupational Therapy',
    shortTitle: 'Occupational',
    category: 'home-health',
    categoryLabel: 'Home Health',
    summary: 'Practical coaching that restores independence in dressing, cooking, and daily routines.',
    description:
      'Adaptive techniques and gentle home adjustments so everyday self-care and household activities feel safe and achievable.',
    image: IMAGES.occupationalTherapy,
    imageAlt: 'Occupational therapist smiling with an older woman pouring tea in a sunlit kitchen',
    focusPoints: [
      'Dressing, bathing & self-care skills',
      'Kitchen & home safety adaptations',
      'Energy conservation strategies',
      'Adaptive equipment guidance',
    ],
    whoItHelps: 'Individuals regaining confidence with everyday tasks after illness or surgery.',
    howVisitsWork: 'Centered on the specific routines that matter most inside your kitchen and bath.',
  },
  {
    id: 'speech-therapy',
    slug: 'speech-therapy',
    number: '04',
    title: 'Speech Therapy',
    shortTitle: 'Speech Therapy',
    category: 'home-health',
    categoryLabel: 'Home Health',
    summary: 'Support for clear speech, memory, communication, and safe swallowing.',
    description:
      'Compassionate speech-language therapy helping adults express themselves clearly, sharpen memory, and dine comfortably.',
    image: IMAGES.speechTherapy,
    imageAlt: 'Speech therapist working warmly with a senior gentleman at a sunlit dining table',
    focusPoints: [
      'Speech clarity & voice strength',
      'Cognitive & memory exercises',
      'Safe-swallowing assessments',
      'Family communication coaching',
    ],
    whoItHelps: 'Adults navigating speech, cognitive, or swallowing changes after stroke or illness.',
    howVisitsWork: 'Calm, unhurried one-on-one sessions inside a quiet home setting.',
  },
  {
    id: 'home-health-aide',
    slug: 'home-health-aide',
    number: '05',
    title: 'Home Health Aide',
    shortTitle: 'Health Aide',
    category: 'home-health',
    categoryLabel: 'Home Health',
    summary: 'Dignified hands-on help with bathing, grooming, hygiene, and safe transfers.',
    description:
      'Supervised CNAs and HHAs deliver gentle personal care that protects comfort, privacy, and day-to-day safety.',
    image: IMAGES.storyHealingHome,
    imageAlt: 'Caregiver offering warm hands-on reassurance to an older adult at home',
    focusPoints: [
      'Bathing, grooming & dressing',
      'Safe transfers & mobility help',
      'Meal setup & hydration prompts',
      'Updates to supervising nurse',
    ],
    whoItHelps: 'Home health patients needing steady, respectful personal care assistance.',
    howVisitsWork: 'Coordinated alongside nursing or therapy visits to reinforce recovery.',
  },
  {
    id: 'companion-services',
    slug: 'companion-services',
    number: '06',
    title: 'Companion Services',
    shortTitle: 'Companionship',
    category: 'home-care',
    categoryLabel: 'Home Care',
    summary: 'Warm conversation, walks, and steady presence reducing isolation and fall risk.',
    description:
      'Dependable companionship that brings daily joy, safety oversight, and peace of mind for families.',
    image: IMAGES.companionHome,
    imageAlt: 'Companion walking joyfully along a garden path with an older gentleman',
    focusPoints: [
      'Conversation, games & reading',
      'Attentive fall-risk supervision',
      'Gentle walks & fresh air',
      'Trusted family respite relief',
    ],
    whoItHelps: 'Seniors living alone or families wanting reliable daytime companionship.',
    howVisitsWork: 'No medical referral needed—matched directly to preferred routines.',
  },
  {
    id: 'homemaker-services',
    slug: 'homemaker-services',
    number: '07',
    title: 'Homemaker Services',
    shortTitle: 'Homemaking',
    category: 'home-care',
    categoryLabel: 'Home Care',
    summary: 'Light housekeeping, laundry, groceries, and errands for a calm, safe home.',
    description:
      'Everyday home upkeep and errands handled thoughtfully so loved ones can focus on rest and wellbeing.',
    image: IMAGES.homemakerClean,
    imageAlt: 'Homemaker arranging fresh folded linens in a bright airy home while senior relaxes',
    focusPoints: [
      'Light cleaning & tidy walkways',
      'Laundry & fresh linen changes',
      'Grocery & pharmacy errands',
      'Simple meal preparation',
    ],
    whoItHelps: 'Older adults for whom chores, lifting, or shopping have become tiring.',
    howVisitsWork: 'Flexible weekly or multi-day visits shaped around household priorities.',
  },
  {
    id: 'appointment-companion',
    slug: 'appointment-companion',
    number: '08',
    title: 'Appointment Companion',
    shortTitle: 'Appointments',
    category: 'home-care',
    categoryLabel: 'Home Care',
    summary: 'Steady accompaniment to doctor visits so follow-up notes are never missed.',
    description:
      'Reliable escorting, check-in help, and clear visit summaries shared with family members.',
    image: IMAGES.heroAbilityMovement,
    imageAlt: 'Caregiver walking joyfully with a smiling older woman using a walker outdoors',
    focusPoints: [
      'Punctual visit accompaniment',
      'Clinic check-in & mobility aid',
      'Note-taking for family updates',
      'Calm support in busy offices',
    ],
    whoItHelps: 'Individuals who no longer drive or need an extra steady hand at appointments.',
    howVisitsWork: 'Share your visit schedule ahead of time; we confirm arrival clearly.',
  },
];

export const CPR_COURSES: CprCourse[] = [
  {
    id: 'bls-provider',
    number: '01',
    title: 'AHA BLS Provider Course',
    duration: 'Instructor-Led',
    format: 'Our Site or On-Site',
    audience: 'Nurses, CNAs, therapists, dental staff, students & medical personnel',
    description:
      'Hands-on CPR, AED operation, and choking relief for healthcare professionals.',
  },
  {
    id: 'heartcode-skills',
    number: '02',
    title: 'Heartcode BLS Skills Session',
    duration: '1 Hour',
    format: 'Practical Check',
    audience: 'Students completing the AHA Heartcode BLS online course',
    description:
      'Demonstrate practical CPR skills in person after completing your online portion.',
  },
  {
    id: 'blended-learning',
    number: '03',
    title: 'Blended Online + Skills Check',
    duration: '30–45 Min Check',
    format: 'Self-Paced + In-Person',
    audience: 'Learners seeking flexible study at home plus quick skills check',
    description:
      'Complete AHA coursework online at your pace, then bring your certificate for check-off.',
  },
];

export const EXTERNAL_RESOURCES: ExternalResource[] = [
  {
    group: 'families',
    name: "Alzheimer's Association",
    url: 'https://www.alz.org/',
    description: 'Dementia care guidance and caregiver support.',
  },
  {
    group: 'families',
    name: 'Medicare.gov',
    url: 'https://www.medicare.gov/',
    description: 'Official home health coverage information.',
  },
  {
    group: 'families',
    name: 'Caregiving.com',
    url: 'https://www.caregiving.com/',
    description: 'Practical support for family caregivers.',
  },
  {
    group: 'organizations',
    name: 'National Institutes of Health',
    url: 'https://www.nih.gov/health-information',
    description: 'Evidence-based health information.',
  },
  {
    group: 'organizations',
    name: 'American Public Health Association',
    url: 'https://www.apha.org/',
    description: 'Public health news, topics, and advocacy.',
  },
  {
    group: 'organizations',
    name: 'Home Care Association of America',
    url: 'https://www.hcaoa.org/',
    description: 'National home care standards and education.',
  },
  {
    group: 'organizations',
    name: 'Pleural Mesothelioma',
    url: 'https://www.pleuralmesothelioma.com/cancer/',
    description: 'Information about pleural mesothelioma cancer.',
  },
];

export const RESOURCE_GROUPS: { id: ExternalResource['group']; title: string; intro: string }[] = [
  {
    id: 'families',
    title: 'For families & caregivers',
    intro: 'Coverage details and day-to-day support for the people you care for.',
  },
  {
    id: 'organizations',
    title: 'Health organizations',
    intro: 'Health information and national organizations worth knowing.',
  },
];

export const EMPLOYEE_FORMS = [
  { counties: 'Hernando, Lake & Sumter', url: REAL_LINKS.weeklyForm },
  { counties: 'Citrus', url: REAL_LINKS.citrusWeeklyForm },
];

export const PHILOSOPHY_PILLARS = [
  { number: '01', title: 'Dignity' },
  { number: '02', title: 'Independence' },
  { number: '03', title: 'Comfort' },
  { number: '04', title: 'Compassion' },
  { number: '05', title: 'Quality of Life' },
];

export const TEAM_DISCIPLINES: TeamDiscipline[] = [
  { id: 'nursing', number: '01', role: 'Registered Nurses & LPNs', credentials: 'Skilled Clinical Care' },
  { id: 'therapy', number: '02', role: 'PT, OT & Speech Therapists', credentials: 'Rehabilitation' },
  { id: 'aides', number: '03', role: 'Home Health Aides & CNAs', credentials: 'Personal Support' },
  { id: 'companions', number: '04', role: 'Companions & Homemakers', credentials: 'Daily Living' },
  { id: 'coordination', number: '05', role: 'Care Coordinators', credentials: 'Intake & Scheduling' },
];

export const FEEDBACK_THEMES: FeedbackTheme[] = [
  {
    id: 'post-surgical-pt',
    theme: 'Post-Surgical Therapy',
    quote:
      'Therapists texted ahead of visits, left clear instructions for off days, and worked thoughtfully around recovery schedules.',
    source: 'Verified Public Feedback Theme · Clermont, FL',
  },
  {
    id: 'compassion',
    theme: 'Kind & Professional Staff',
    quote:
      'Families consistently highlight the warmth, respect, and attentiveness of visiting nurses and therapists at home.',
    source: 'Verified Public Feedback Theme · Lake County',
  },
  {
    id: 'office-support',
    theme: 'Clear Coordination',
    quote:
      'Helpful office staff kept families informed on insurance coverage and assisted with necessary home medical equipment.',
    source: 'Verified Public Feedback Theme · Care Coordination',
  },
];

export const ENROLLMENT_STEPS = [
  { number: '01', title: 'Call or Refer', description: 'Reach us at 352-227-1411 or online.' },
  { number: '02', title: 'Verify Coverage', description: 'Review Medicare or care options.' },
  { number: '03', title: 'Home Visit', description: 'Build your personalized care plan.' },
  { number: '04', title: 'Begin Care', description: 'Start consistent scheduled visits.' },
];

export const GALLERY_STRIP = [
  { src: IMAGES.heroAbilityMovement, alt: 'Physical therapist walking joyfully with a smiling senior outdoors' },
  { src: IMAGES.occupationalTherapy, alt: 'Occupational therapist helping an older woman pour tea' },
  { src: IMAGES.speechTherapy, alt: 'Speech therapist working with a senior gentleman' },
  { src: IMAGES.homemakerClean, alt: 'Homemaker folding fresh linens in a sunlit home' },
  { src: IMAGES.cprTraining, alt: 'Certified instructor leading hands-on AHA CPR class' },
  { src: IMAGES.careersCareTeam, alt: 'Ability Care multidisciplinary team collaborating' },
];
