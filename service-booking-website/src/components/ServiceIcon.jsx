import {
  Bike,
  Car,
  Droplets,
  Hammer,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Droplets,
  Zap,
  Wind,
  Bike,
  Car,
  Hammer,
};

export default function ServiceIcon({ name, size = 24, ...props }) {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon size={size} aria-hidden="true" {...props} />;
}
