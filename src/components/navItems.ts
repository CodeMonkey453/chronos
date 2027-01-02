import {
  Clock,
  Compass,
  Globe,
  Home,
  Landmark,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  shortLabel?: string;
  icon: LucideIcon;
  end?: boolean;
  matchPrefix?: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    to: '/pfade',
    label: 'Kurse',
    icon: Compass,
    matchPrefix: '/pfad',
  },
  {
    to: '/',
    label: 'Start',
    icon: Home,
    end: true,
  },
  {
    to: '/timeline',
    label: 'Zeitachse',
    shortLabel: 'Epochen',
    icon: Clock,
  },
  {
    to: '/museum',
    label: 'Museum',
    icon: Landmark,
  },
  {
    to: '/voelker',
    label: 'Völker',
    icon: Globe,
  },
  {
    to: '/ki',
    label: 'KI',
    icon: Sparkles,
  },
  {
    to: '/profil',
    label: 'Profil',
    icon: User,
  },
];
