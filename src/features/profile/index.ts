export {
  PROFILE_ICON_OPTIONS,
  getProfileIcon,
} from './profileIcons.ts';
export type { ProfileIconOption } from './profileIcons.ts';

export {
  DAILY_GOAL_XP_OPTIONS,
  DEFAULT_DAILY_GOAL_XP,
  createLocalProfile,
  deleteProfile,
  ensureInitialGuestProfile,
  getActiveProfile,
  importProfileJsonIntoState,
  switchActiveProfile,
  updateActiveProfile,
  updateProfileProgress,
} from './profileService.ts';
export type {
  CreateProfileInput,
  ImportProfileResult,
  UpdateProfilePatch,
} from './profileService.ts';

export { OnboardingView } from './OnboardingView.tsx';
export type { OnboardingViewProps } from './OnboardingView.tsx';

export { ImageCreditsSection } from './ImageCreditsSection.tsx';
export type {
  ImageCreditItem,
  ImageCreditsSectionProps,
} from './ImageCreditsSection.tsx';

export { ProfileView } from './ProfileView.tsx';
export type { ProfileViewProps } from './ProfileView.tsx';
