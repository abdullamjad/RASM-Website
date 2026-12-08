export interface BrandConfig {
  name: string;
  urduName: string;
  tagline: string;
  footerTagline: string;
  city: string;
  /**
   * Business WhatsApp number in international format without '+' or spaces (e.g., '923001234567').
   * Leave empty until verified business contact details are supplied.
   */
  whatsappNumber: string;
  /**
   * Official Instagram profile URL (e.g., 'https://instagram.com/rasm.lahore').
   * Leave empty until official social handle is supplied.
   */
  instagramUrl: string;
  /**
   * Optional backend endpoint for inquiry delivery (e.g., '/api/inquiries').
   * Leave empty when operating with WhatsApp & copy-to-clipboard workflow.
   */
  inquiryEndpoint: string;
}

export const BRAND_CONFIG: BrandConfig = {
  name: 'RASM',
  urduName: 'رسم',
  tagline: 'Small gatherings. Big memories.',
  footerTagline: 'Celebrations, thoughtfully crafted.',
  city: 'Lahore, Pakistan',
  whatsappNumber: '',
  instagramUrl: '',
  inquiryEndpoint: '',
};

export const BRAND_IMAGES = {
  heroCourtyard: '/src/assets/images/hero_courtyard_celebration_1796743385030.jpg',
  tableDetails: '/src/assets/images/editorial_table_details_1796743385081.jpg',
  dholkiNight: '/src/assets/images/service_dholki_night_1796743385776.jpg',
  bespokeSalon: '/src/assets/images/service_bespoke_celebration_1796743385388.jpg',
  spaceBefore: '/src/assets/images/space_before_courtyard_1796743385905.jpg',
  spaceAfter: '/src/assets/images/space_after_courtyard_1796743386146.jpg',
} as const;
