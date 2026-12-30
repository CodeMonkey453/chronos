import {
  Clock,
  Compass,
  Globe,
  Landmark,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  description: string;
  icon: LucideIcon;
  end?: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    to: '/',
    label: 'Start',
    description: 'Überblick & Tagesziel',
    icon: Compass,
    end: true,
  },
  {
    to: '/timeline',
    label: 'Timeline',
    description: 'Alle 6 Epochen',
    icon: Clock,
  },
  {
    to: '/voelker',
    label: 'Völker',
    description: 'Kulturen & Suche',
    icon: Globe,
  },
  {
    to: '/museum',
    label: 'Museum',
    description: 'Artefakte & Challenge',
    icon: Landmark,
  },
  {
    to: '/ki',
    label: 'KI',
    description: 'Begleiter & Zeitzeugen',
    icon: Sparkles,
  },
  {
    to: '/profil',
    label: 'Profil',
    description: 'Konto & KI-Keys',
    icon: User,
  },
];
