/**
 * V4U Service Booking Backend — Configuration
 *
 * Store private credentials in Apps Script Project Settings → Script Properties:
 *   - SPREADSHEET_ID             (optional if script is container-bound to the Sheet)
 *   - COMPANY_NOTIFICATION_EMAIL (email address that receives new booking alerts)
 *   - WHATSAPP_PHONE_NUMBER_ID   (Meta WhatsApp Business Platform Phone Number ID)
 *   - WHATSAPP_ACCESS_TOKEN      (Meta Graph API permanent/system access token)
 *   - WHATSAPP_GRAPH_VERSION     (optional, e.g. 'v21.0')
 *   - WHATSAPP_TEMPLATE_NAME     (optional, default 'service_booking_confirmation')
 *   - WHATSAPP_TEMPLATE_LANG     (optional, default 'en')
 *   - WHATSAPP_DEFAULT_COUNTRY_CODE (optional, default '91')
 *
 * NEVER store access tokens or credentials in this file or in the Google Sheet.
 */

const CONFIG = {
  SHEET_NAME: 'Bookings',
  TIMEZONE: 'Asia/Kolkata',
  BOOKING_ID_PREFIX: 'SRV',
  DEFAULT_STATUS: 'New',

  // Column order A–P matching PRD Section 8.4
  HEADERS: [
    'Booking ID',
    'Submitted At',
    'Customer Name',
    'Mobile Number',
    'Service Category',
    'Specific Service',
    'Area / Town',
    'Complete Address',
    'Problem Description',
    'Preferred Date',
    'Preferred Time',
    'WhatsApp Consent',
    'Booking Status',
    'Internal Notes',
    'Company Notification Status',
    'WhatsApp Notification Status',
  ],

  // Allowed categories and specific services (keep synced with src/data/services.js)
  ALLOWED_SERVICES: {
    Plumbing: [
      'Tap repair',
      'Pipe leakage',
      'Washbasin repair',
      'Toilet repair',
      'Water tank work',
      'Drainage blockage',
    ],
    Electrical: [
      'Fan installation',
      'Switch/socket repair',
      'Wiring issue',
      'Light installation',
      'Power issue',
    ],
    'AC Service': [
      'General service',
      'Installation',
      'Uninstallation',
      'Gas-related inspection',
      'Cooling issue',
    ],
    'Two-Wheeler': [
      'General service',
      'Starting problem',
      'Brake issue',
      'Tyre/puncture',
      'Battery issue',
    ],
    'Four-Wheeler': [
      'General service',
      'Battery issue',
      'Brake inspection',
      'AC issue',
      'Starting problem',
    ],
    Carpentry: [
      'Door repair',
      'Furniture repair',
      'Shelf installation',
      'Lock/hinge work',
    ],
  },

  ALLOWED_TIME_SLOTS: ['', 'Morning', 'Afternoon', 'Evening'],

  LIMITS: {
    MAX_NAME_LENGTH: 80,
    MAX_AREA_LENGTH: 100,
    MAX_ADDRESS_LENGTH: 300,
    MAX_PROBLEM_LENGTH: 500,
    MAX_SPECIFIC_SERVICE_LENGTH: 120,
    MOBILE_REGEX: /^[6-9]\d{9}$/,
    DATE_REGEX: /^\d{4}-\d{2}-\d{2}$/,
    MAX_REQUESTS_PER_MOBILE: 5,
    RATE_LIMIT_WINDOW_SECONDS: 600,
  },

  // 1-indexed column positions matching HEADERS (A–P)
  COLS: {
    BOOKING_ID: 1,
    SUBMITTED_AT: 2,
    CUSTOMER_NAME: 3,
    MOBILE_NUMBER: 4,
    SERVICE_CATEGORY: 5,
    SPECIFIC_SERVICE: 6,
    AREA: 7,
    ADDRESS: 8,
    PROBLEM: 9,
    PREFERRED_DATE: 10,
    PREFERRED_TIME: 11,
    WHATSAPP_CONSENT: 12,
    BOOKING_STATUS: 13,
    INTERNAL_NOTES: 14,
    COMPANY_NOTIFICATION: 15,
    WHATSAPP_NOTIFICATION: 16,
  },
};

function getScriptProperty_(key, fallback) {
  const props = PropertiesService.getScriptProperties();
  const value = props.getProperty(key);
  return value ? value.trim() : fallback || '';
}
