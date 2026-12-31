/**
 * Configurable service categories and specific services (PRD Section 4).
 * Keep these IDs and names synchronized with Config.gs in service-booking-backend/.
 */
export const OTHER_SERVICE_OPTION = 'Other';

export const serviceCategories = [
  {
    id: 'plumbing',
    slug: 'plumber-ambai',
    name: 'Plumbing',
    shortName: 'Plumbing',
    icon: 'Droplets',
    accent: '#0F6B7A',
    tint: '#E6F3F5',
    description:
      'Leak fixes, fixture repairs, drainage clearing, and water tank work for homes and small offices.',
    services: [
      'Tap repair',
      'Pipe leakage',
      'Washbasin repair',
      'Toilet repair',
      'Water tank work',
      'Drainage blockage',
    ],
  },
  {
    id: 'electrical',
    slug: 'electrician-ambai',
    name: 'Electrical',
    shortName: 'Electrical',
    icon: 'Zap',
    accent: '#B86A14',
    tint: '#FDF3E6',
    description:
      'Safe installation and troubleshooting for switches, wiring, fans, lighting, and household power issues.',
    services: [
      'Fan installation',
      'Switch/socket repair',
      'Wiring issue',
      'Light installation',
      'Power issue',
    ],
  },
  {
    id: 'ac-service',
    slug: 'ac-service-ambai',
    name: 'AC Service',
    shortName: 'AC Service',
    icon: 'Wind',
    accent: '#1D5E96',
    tint: '#EAF2FA',
    description:
      'Routine cleaning, new unit installation, shifting, gas inspection, and cooling diagnostics.',
    services: [
      'General service',
      'Installation',
      'Uninstallation',
      'Gas-related inspection',
      'Cooling issue',
    ],
  },
  {
    id: 'two-wheeler',
    slug: 'two-wheeler-repair-ambai',
    name: 'Two-Wheeler',
    shortName: 'Two-Wheeler',
    icon: 'Bike',
    accent: '#3F6212',
    tint: '#EFF5E6',
    description:
      'Convenient maintenance and breakdown support for bikes and scooters right at your location.',
    services: [
      'General service',
      'Starting problem',
      'Brake issue',
      'Tyre/puncture',
      'Battery issue',
    ],
  },
  {
    id: 'four-wheeler',
    slug: 'four-wheeler-service-ambai',
    name: 'Four-Wheeler',
    shortName: 'Four-Wheeler',
    icon: 'Car',
    accent: '#4B4F8A',
    tint: '#ECECF6',
    description:
      'Essential car servicing, battery support, brake checks, AC troubleshooting, and starting help.',
    services: [
      'General service',
      'Battery issue',
      'Brake inspection',
      'AC issue',
      'Starting problem',
    ],
  },
  {
    id: 'carpentry',
    slug: 'carpenter-ambai',
    name: 'Carpentry',
    shortName: 'Carpentry',
    icon: 'Hammer',
    accent: '#8A4A2E',
    tint: '#F7ECE6',
    description:
      'Door alignment, furniture fixes, wall-mounted shelving, and reliable lock or hinge replacements.',
    services: [
      'Door repair',
      'Furniture repair',
      'Shelf installation',
      'Lock/hinge work',
    ],
  },
];

export function getCategoryById(id) {
  return serviceCategories.find((category) => category.id === id) || null;
}

export function getCategoryBySlug(slug) {
  return serviceCategories.find((category) => category.slug === slug) || null;
}

export function getCategoryByName(name) {
  return serviceCategories.find((category) => category.name === name) || null;
}
