import type { EpochId } from './domain.ts';
import type { UserProgress } from './learning.ts';

export type AiProvider = 'openrouter' | 'gemini';

export type ProfileIconId =
  | 'landmark'
  | 'scroll'
  | 'compass'
  | 'book-open'
  | 'crown'
  | 'shield'
  | 'feather'
  | 'globe';

export interface ProfilePreferences {
  hapticsEnabled: boolean;
  dailyGoalXp: number;
  audioPlaybackRate: number;
}

/**
 * Lokales Lernprofil. Enthält ausdrücklich keine API-Keys.
 */
export interface UserProfile {
  id: string;
  name: string;
  isGuest: boolean;
  iconId: ProfileIconId;
  interests: EpochId[];
  onboardingCompleted: boolean;
  createdAt: string;
  preferences: ProfilePreferences;
  progress: UserProgress;
}

export interface OpenRouterConfig {
  apiKey: string;
  modelId: string;
}

export interface GeminiConfig {
  apiKey: string;
  modelId: string;
}

/**
 * Globale KI-Einstellungen, strikt getrennt vom Profil-Speicher und Profil-Export.
 */
export interface AiSettings {
  activeProvider: AiProvider;
  openrouter: OpenRouterConfig;
  gemini: GeminiConfig;
}

export interface ProfileExportPayload {
  schemaVersion: 1;
  exportedAt: string;
  profile: UserProfile;
}
