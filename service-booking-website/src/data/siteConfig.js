/**
 * Central site & business configuration.
 * Update these values before launch (PRD Section 5.4 & Section 18).
 *
 * NOTE: Do NOT invent contact details here. Leave unconfirmed contact fields
 * as empty strings so the UI clearly marks them as pending confirmation rather
 * than displaying fake phone numbers, emails, or addresses.
 */
export const siteConfig = {
  brandName: 'V4U',
  tagline: 'We are here for you',
  heroHeadline: "Ambasamudram & Nearby People, Don't Worry! We're Here for You.",
  heroSubheadline:
    'Whatever home or vehicle repair you need — plumbing, electrical, AC, bike, car, or carpentry — book in under a minute. Our team confirms your request and sends a trusted local technician.',
  primaryCta: 'Book a Service',

  // Business contact info — populate with confirmed details before launch
  contact: {
    phoneDisplay: '+91 8778288426', // e.g. '+91 98765 43210'
    phoneHref: '+918778288426', // e.g. '+919876543210'
    whatsappNumber: '918778288426', // digits with country code, e.g. '919876543210'
    email: 'muppidathi00@gmail.com', // e.g. 'support@example.com'
    address: 'Main Road, Ambasamudram, Tamil Nadu', // e.g. 'Main Road, Ambasamudram, Tamil Nadu'
    businessHours: 'Mon–Sun, 9:00 AM – 9:00 PM', // e.g. 'Mon–Sat, 9:00 AM – 7:00 PM'
  },

  // Canonical live site URL (loaded from Vite env; no trailing slash)
  siteUrl:
    import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, '') ||
    'https://v4u-ambai.web.app',

  // Google Apps Script Web App endpoint (loaded from Vite env)
  bookingApiUrl: import.meta.env.VITE_APPS_SCRIPT_URL?.trim() || '',

  // Validation rules matching the backend (Validation.gs)
  validation: {
    mobileCountryLabel: '10-digit Indian mobile number',
    mobileRegex: /^[6-9]\d{9}$/,
    maxNameLength: 80,
    maxAddressLength: 300,
    maxProblemLength: 500,
    maxCustomServiceLength: 100,
    maxAreaLength: 100,
  },

  // Exact consent wording recommended in PRD Section 9.4
  whatsappConsentText:
    'I agree to receive WhatsApp messages about this service request.',
  whatsappConsentRequired: false, // Set to true if WhatsApp updates are mandatory
};
