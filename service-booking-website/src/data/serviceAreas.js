/**
 * Configurable serviceable areas/towns and preferred appointment time slots.
 * Update these lists to match confirmed business operations before launch (PRD Section 6.1 & 18).
 */
export const OTHER_AREA_OPTION = 'Other locality';

export const serviceAreas = [
  'Ambasamudram',
  'Kallidaikurichi',
  'Vickramasingapuram',
  'Cheranmahadevi',
  'Papanasam',
];

export const timeSlots = [
  { value: 'Morning', label: 'Morning (9:00 AM – 12:00 PM)' },
  { value: 'Afternoon', label: 'Afternoon (12:00 PM – 4:00 PM)' },
  { value: 'Evening', label: 'Evening (4:00 PM – 7:00 PM)' },
];

export const serviceAreaNote =
  'Listed towns are starter service areas. Please confirm your final service coverage in src/data/serviceAreas.js before launch.';
