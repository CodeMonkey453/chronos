import {
  BookOpen,
  Compass,
  Crown,
  Feather,
  Globe,
  Landmark,
  Scroll,
  Shield,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ProfileIconId } from '../../types/index.ts';

export interface ProfileIconOption {
  id: ProfileIconId;
  label: string;
  icon: LucideIcon;
}

export const PROFILE_ICON_OPTIONS: readonly ProfileIconOption[] = [
  { id: 'landmark', label: 'Bauwerk', icon: Landmark },
  { id: 'scroll', label: 'Schriftrolle', icon: Scroll },
  { id: 'compass', label: 'Kompass', icon: Compass },
  { id: 'book-open', label: 'Buch', icon: BookOpen },
  { id: 'crown', label: 'Krone', icon: Crown },
  { id: 'shield', label: 'Schild', icon: Shield },
  { id: 'feather', label: 'Feder', icon: Feather },
  { id: 'globe', label: 'Globus', icon: Globe },
];

const PROFILE_ICON_MAP: Record<ProfileIconId, LucideIcon> = {
  landmark: Landmark,
  scroll: Scroll,
  compass: Compass,
  'book-open': BookOpen,
  crown: Crown,
  shield: Shield,
  feather: Feather,
  globe: Globe,
};

export function getProfileIcon(iconId: ProfileIconId): LucideIcon {
  return PROFILE_ICON_MAP[iconId] ?? Compass;
}
