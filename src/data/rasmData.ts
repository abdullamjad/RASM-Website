import { BRAND_IMAGES } from '../config/brand';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  inquiryValue: string;
  description: string;
  settingNote: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  gridSpan: string;
  aspectClass: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  detail: string;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Our Process', href: '#process' },
  { label: 'About', href: '#about' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'birthdays',
    index: '01',
    title: 'Birthday Celebrations',
    inquiryValue: 'Birthday Celebration',
    description: 'Personalized themes and thoughtfully styled celebrations for every age.',
    settingNote: 'Rooftops · Homes · Private Gardens',
    image: BRAND_IMAGES.bespokeSalon,
    imageAlt: 'Intimate twilight birthday dinner table on a Lahore rooftop terrace with warm candles and florals',
    objectPosition: 'object-center',
    gridSpan: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10] lg:aspect-[16/10]',
  },
  {
    id: 'bridal-showers',
    index: '02',
    title: 'Bridal Showers',
    inquiryValue: 'Bridal Shower',
    description: 'Elegant, intimate settings for celebrating new beginnings.',
    settingNote: 'Candlelit Tables · Bespoke Florals',
    image: BRAND_IMAGES.tableDetails,
    imageAlt: 'Candlelit bridal shower tablescape with deep burgundy roses, white jasmine, and brass candlesticks',
    objectPosition: 'object-[50%_38%]',
    gridSpan: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3] lg:aspect-auto lg:h-full',
  },
  {
    id: 'dholki-nights',
    index: '03',
    title: 'Dholki Nights',
    inquiryValue: 'Dholki Night',
    description: 'Vibrant colors, traditional details and unforgettable evenings.',
    settingNote: 'Home Majlis · Marigold & Velvet',
    image: BRAND_IMAGES.dholkiNight,
    imageAlt: 'Intimate home dholki gathering with handcrafted dholak drum, velvet cushions, and brass trays of marigolds',
    objectPosition: 'object-center',
    gridSpan: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3] lg:aspect-[4/4]',
  },
  {
    id: 'office-launches',
    index: '04',
    title: 'Office Launches',
    inquiryValue: 'Office Launch',
    description: 'Sophisticated experiences for new ventures and professional milestones.',
    settingNote: 'Studio Courtyards · Branded Evenings',
    image: BRAND_IMAGES.bespokeSalon,
    imageAlt: 'Intimate evening terrace gathering with warm ambient string lighting and modern lounge seating for an office milestone',
    objectPosition: 'object-[18%_35%]',
    gridSpan: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10] lg:aspect-auto lg:h-full',
  },
  {
    id: 'private-gatherings',
    index: '05',
    title: 'Private Gatherings',
    inquiryValue: 'Private Dinner',
    description: 'Beautifully curated dinners, anniversaries and meaningful get-togethers.',
    settingNote: 'At-Home Dining · Taper Candles',
    image: BRAND_IMAGES.tableDetails,
    imageAlt: 'Close-up of raw champagne silk runner, menu card, motia jasmine, and brass tableware for a private dinner',
    objectPosition: 'object-[50%_78%]',
    gridSpan: 'lg:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'bespoke-events',
    index: '06',
    title: 'Bespoke Events',
    inquiryValue: 'Bespoke Event',
    description: 'Custom-designed celebrations shaped around your vision, space and occasion.',
    settingNote: 'Residential Courtyards · Custom Concepts',
    image: BRAND_IMAGES.heroCourtyard,
    imageAlt: 'Transformed Lahore residential courtyard at night with draped silk, lanterns, and intimate floor seating',
    objectPosition: 'object-[72%_50%]',
    gridSpan: 'lg:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell us your vision',
    description: 'Share your occasion, preferred date, location and ideas.',
  },
  {
    number: '02',
    title: 'We design your experience',
    description: 'We develop a personalized concept that suits your space, style and budget.',
  },
  {
    number: '03',
    title: 'We bring it to life',
    description: 'Our team coordinates the styling, arrangements and event setup.',
  },
  {
    number: '04',
    title: 'You make memories',
    description: 'Enjoy the celebration while we take care of the agreed details.',
  },
];

export const WHY_RASM_PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: 'Personalized event concepts',
    detail: 'Every gathering begins with a clean slate tailored to your story, guests, and setting.',
  },
  {
    index: '02',
    title: 'Thoughtful attention to detail',
    detail: 'From candle height and floral scent to linen texture, every touch is deliberate.',
  },
  {
    index: '03',
    title: 'Creative use of intimate spaces',
    detail: 'We reimagine drawing rooms, rooftops, offices, and home courtyards with architectural grace.',
  },
  {
    index: '04',
    title: 'Transparent communication',
    detail: 'Clear planning milestones, honest guidance, and alignment from first conversation to setup.',
  },
  {
    index: '05',
    title: 'Stress-free event coordination',
    detail: 'We manage styling, florals, lighting, and venue readiness so you can host effortlessly.',
  },
  {
    index: '06',
    title: 'Contemporary styling with cultural authenticity',
    detail: 'Refined modern restraint grounded in warmth, hospitality, and Pakistani heritage.',
  },
];

export const EVENT_TYPE_OPTIONS = [
  'Birthday Celebration',
  'Bridal Shower',
  'Dholki Night',
  'Office Launch',
  'Corporate Celebration',
  'Private Dinner',
  'Intimate Gathering',
  'Bespoke Event',
] as const;

export const BUDGET_OPTIONS = [
  'Under PKR 25,000',
  'PKR 25,000–50,000',
  'PKR 50,000–100,000',
  'PKR 100,000–200,000',
  'Above PKR 200,000',
  'Not decided yet',
] as const;
