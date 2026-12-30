import {
  createDefaultProfile,
  parseProfileExportJson,
} from '../../storage/index.ts';
import {
  STORAGE_SCHEMA_VERSION,
  type EpochId,
  type PersistedAppState,
  type ProfileIconId,
  type ProfilePreferences,
  type UserProfile,
  type UserProgress,
} from '../../types/index.ts';
import { createId } from '../../utils/id.ts';

export const DAILY_GOAL_XP_OPTIONS = [
  { value: 30, label: '30 XP', description: 'Ruhig' },
  { value: 50, label: '50 XP', description: 'Ausgewogen' },
  { value: 80, label: '80 XP', description: 'Intensiv' },
] as const;

export const DEFAULT_DAILY_GOAL_XP = 50;

export interface CreateProfileInput {
  name: string;
  iconId: ProfileIconId;
  interests: EpochId[];
  dailyGoalXp?: number;
  onboardingCompleted?: boolean;
}

export interface UpdateProfilePatch {
  name?: string;
  iconId?: ProfileIconId;
  interests?: EpochId[];
  onboardingCompleted?: boolean;
  isGuest?: boolean;
  preferences?: Partial<ProfilePreferences>;
}

export type ImportProfileResult =
  | { ok: true; state: PersistedAppState; importedProfile: UserProfile }
  | { ok: false; error: string };

function normalizeDailyGoalXp(value: number | undefined, fallback: number): number {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return Math.round(value);
  }
  return fallback;
}

function normalizeAudioPlaybackRate(
  value: number | undefined,
  fallback: number,
): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.min(1.75, Math.max(0.75, value));
  }
  return fallback;
}

function dedupeInterests(interests: readonly EpochId[]): EpochId[] {
  return [...new Set(interests)];
}

/**
 * Stellt sicher, dass stets mindestens ein Profil vorhanden ist und
 * `activeProfileId` auf ein existierendes Profil verweist.
 */
export function ensureInitialGuestProfile(
  state: PersistedAppState,
): PersistedAppState {
  if (state.profiles.length === 0) {
    const guestProfile = createDefaultProfile({
      name: 'Gast',
      isGuest: true,
      onboardingCompleted: false,
    });
    return {
      schemaVersion: STORAGE_SCHEMA_VERSION,
      activeProfileId: guestProfile.id,
      profiles: [guestProfile],
    };
  }

  const hasValidActive =
    state.activeProfileId !== null &&
    state.profiles.some((profile) => profile.id === state.activeProfileId);

  if (hasValidActive) {
    return state;
  }

  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: state.profiles[0].id,
    profiles: state.profiles,
  };
}

export function getActiveProfile(state: PersistedAppState): UserProfile | null {
  if (state.activeProfileId === null) {
    return null;
  }
  return (
    state.profiles.find((profile) => profile.id === state.activeProfileId) ??
    null
  );
}

/**
 * Legt ein neues lokales Lernprofil (ohne Passwort) an und aktiviert es.
 */
export function createLocalProfile(
  state: PersistedAppState,
  input: CreateProfileInput,
): { state: PersistedAppState; profile: UserProfile } {
  const trimmedName = input.name.trim();
  const safeName = trimmedName.length > 0 ? trimmedName : 'Lernprofil';
  const dailyGoalXp = normalizeDailyGoalXp(
    input.dailyGoalXp,
    DEFAULT_DAILY_GOAL_XP,
  );

  const profile = createDefaultProfile({
    id: createId('prof'),
    name: safeName,
    isGuest: false,
    iconId: input.iconId,
    interests: dedupeInterests(input.interests),
    onboardingCompleted: input.onboardingCompleted ?? true,
    dailyGoalXp,
  });

  const nextState: PersistedAppState = {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: profile.id,
    profiles: [...state.profiles, profile],
  };

  return { state: nextState, profile };
}

export function switchActiveProfile(
  state: PersistedAppState,
  profileId: string,
): PersistedAppState {
  if (state.activeProfileId === profileId) {
    return state;
  }
  const exists = state.profiles.some((profile) => profile.id === profileId);
  if (!exists) {
    return state;
  }
  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: profileId,
    profiles: state.profiles,
  };
}

/**
 * Aktualisiert das aktive Profil und synchronisiert `preferences.dailyGoalXp`
 * bei Änderungen automatisch mit `progress.dailyGoalXp`.
 */
export function updateActiveProfile(
  state: PersistedAppState,
  patch: UpdateProfilePatch,
): PersistedAppState {
  const activeProfile = getActiveProfile(state);
  if (!activeProfile) {
    return state;
  }

  const trimmedName =
    patch.name !== undefined ? patch.name.trim() : undefined;
  const nextName =
    trimmedName !== undefined && trimmedName.length > 0
      ? trimmedName
      : activeProfile.name;

  const hasDailyGoalPatch = patch.preferences?.dailyGoalXp !== undefined;
  const nextDailyGoalXp = hasDailyGoalPatch
    ? normalizeDailyGoalXp(
        patch.preferences?.dailyGoalXp,
        activeProfile.preferences.dailyGoalXp,
      )
    : activeProfile.preferences.dailyGoalXp;

  const nextPreferences: ProfilePreferences = {
    hapticsEnabled:
      patch.preferences?.hapticsEnabled ??
      activeProfile.preferences.hapticsEnabled,
    dailyGoalXp: nextDailyGoalXp,
    audioPlaybackRate: normalizeAudioPlaybackRate(
      patch.preferences?.audioPlaybackRate,
      activeProfile.preferences.audioPlaybackRate,
    ),
  };

  const nextProgress: UserProgress = hasDailyGoalPatch
    ? {
        ...activeProfile.progress,
        dailyGoalXp: nextDailyGoalXp,
      }
    : activeProfile.progress;

  const updatedProfile: UserProfile = {
    ...activeProfile,
    name: nextName,
    iconId: patch.iconId ?? activeProfile.iconId,
    interests:
      patch.interests !== undefined
        ? dedupeInterests(patch.interests)
        : activeProfile.interests,
    onboardingCompleted:
      patch.onboardingCompleted ?? activeProfile.onboardingCompleted,
    isGuest: patch.isGuest ?? activeProfile.isGuest,
    preferences: nextPreferences,
    progress: nextProgress,
  };

  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: state.activeProfileId,
    profiles: state.profiles.map((profile) =>
      profile.id === activeProfile.id ? updatedProfile : profile,
    ),
  };
}

export function updateProfileProgress(
  state: PersistedAppState,
  profileId: string,
  progress: UserProgress,
): PersistedAppState {
  const exists = state.profiles.some((profile) => profile.id === profileId);
  if (!exists) {
    return state;
  }

  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: state.activeProfileId,
    profiles: state.profiles.map((profile) =>
      profile.id === profileId
        ? {
            ...profile,
            progress: { ...progress },
          }
        : profile,
    ),
  };
}

/**
 * Entfernt ein Profil. Wird das letzte Profil entfernt, entsteht automatisch
 * ein neues Gastkonto.
 */
export function deleteProfile(
  state: PersistedAppState,
  profileId: string,
): PersistedAppState {
  const remainingProfiles = state.profiles.filter(
    (profile) => profile.id !== profileId,
  );

  if (remainingProfiles.length === state.profiles.length) {
    return state;
  }

  if (remainingProfiles.length === 0) {
    const fallbackGuest = createDefaultProfile({
      name: 'Gast',
      isGuest: true,
      onboardingCompleted: false,
    });
    return {
      schemaVersion: STORAGE_SCHEMA_VERSION,
      activeProfileId: fallbackGuest.id,
      profiles: [fallbackGuest],
    };
  }

  const nextActiveId =
    state.activeProfileId === profileId ||
    !remainingProfiles.some((profile) => profile.id === state.activeProfileId)
      ? remainingProfiles[0].id
      : state.activeProfileId;

  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: nextActiveId,
    profiles: remainingProfiles,
  };
}

/**
 * Importiert ein Profil-JSON über den Allowlist-Parser aus `src/storage/`.
 * Bestehende Profile werden nie überschrieben; bei ID-Kollision entsteht eine
 * neue ID via `createId('prof')`. API-Keys bleiben vollständig unberührt.
 */
export function importProfileJsonIntoState(
  state: PersistedAppState,
  rawJson: string,
): ImportProfileResult {
  const parsed = parseProfileExportJson(rawJson);
  if (!parsed.ok) {
    return parsed;
  }

  const sourceProfile = parsed.payload.profile;
  const idAlreadyExists = state.profiles.some(
    (profile) => profile.id === sourceProfile.id,
  );

  const importedProfile: UserProfile = idAlreadyExists
    ? {
        ...sourceProfile,
        id: createId('prof'),
      }
    : sourceProfile;

  return {
    ok: true,
    importedProfile,
    state: {
      schemaVersion: STORAGE_SCHEMA_VERSION,
      activeProfileId: importedProfile.id,
      profiles: [...state.profiles, importedProfile],
    },
  };
}
