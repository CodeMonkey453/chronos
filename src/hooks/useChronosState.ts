import { useCallback, useEffect, useRef, useState } from 'react';
import {
  applyDailyChallengeResult,
  applyLessonResult,
  applyPathBossMixResult,
  applyPathDilemmaCompletion,
  applyReviewResult,
} from '../features/learning/index.ts';
import {
  createLocalProfile,
  deleteProfile,
  ensureInitialGuestProfile,
  getActiveProfile,
  importProfileJsonIntoState,
  switchActiveProfile,
  updateActiveProfile,
  updateProfileProgress,
  type CreateProfileInput,
  type UpdateProfilePatch,
} from '../features/profile/index.ts';
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_OPENROUTER_MODEL,
  clearAiSecrets,
  loadAiSettings,
  loadAppState,
  saveAiProvider,
  saveAppState,
  saveGeminiConfig,
  saveOpenRouterConfig,
} from '../storage/index.ts';
import type {
  AiProvider,
  AiSettings,
  DailyChallengeResult,
  GeminiConfig,
  LessonResult,
  OpenRouterConfig,
  PathBossMixResult,
  PersistedAppState,
  ReviewResult,
  StorageWriteResult,
  UserProfile,
} from '../types/index.ts';

type StorageErrorReason = Extract<StorageWriteResult, { ok: false }>['reason'];

function getStorageErrorMessage(reason: StorageErrorReason): string {
  switch (reason) {
    case 'quota_exceeded':
      return 'Der lokale Gerätespeicher ist voll. Änderungen konnten nicht gespeichert werden. Bitte exportiere dein Profil als Sicherung oder gib Speicherplatz frei.';
    case 'storage_unavailable':
      return 'Der lokale Speicher ist in diesem Browser nicht verfügbar. Dein Fortschritt gilt nur für diese Sitzung.';
    case 'unknown':
      return 'Dein Fortschritt konnte vorübergehend nicht lokal gespeichert werden.';
  }
}

interface InitialChronosLoad {
  state: PersistedAppState;
  needsPersist: boolean;
}

function loadInitialState(): InitialChronosLoad {
  const loaded = loadAppState();
  const ensured = ensureInitialGuestProfile(loaded);
  return {
    state: ensured,
    needsPersist: ensured !== loaded,
  };
}

export interface UseChronosStateResult {
  state: PersistedAppState;
  activeProfile: UserProfile;
  aiSettings: AiSettings;
  storageErrorMessage: string | null;
  dismissStorageError: () => void;
  continueAsGuest: () => void;
  completePersonalOnboarding: (input: CreateProfileInput) => void;
  completeLesson: (profileId: string, result: LessonResult) => void;
  completeReview: (profileId: string, result: ReviewResult) => void;
  completeDailyChallenge: (
    profileId: string,
    result: DailyChallengeResult,
  ) => void;
  completePathDilemma: (profileId: string, dilemmaId: string) => void;
  completePathBossMix: (profileId: string, result: PathBossMixResult) => void;
  switchProfile: (profileId: string) => void;
  createProfile: (input: CreateProfileInput) => void;
  updateProfile: (patch: UpdateProfilePatch) => void;
  deleteProfileById: (profileId: string) => void;
  importProfileJson: (
    rawJson: string,
  ) => { ok: true; profileName: string } | { ok: false; error: string };
  setAiProvider: (provider: AiProvider) => void;
  updateOpenRouterConfig: (config: OpenRouterConfig) => void;
  updateGeminiConfig: (config: GeminiConfig) => void;
  clearStoredAiSecrets: () => void;
}

/**
 * Verwaltet den gesamten lokal persistierten Chronos-App-State (Profile,
 * Onboarding, Lektions- und Wiederholungsfortschritt) inklusive nicht
 * blockierender Fehlerbehandlung bei Speicherproblemen.
 */
export function useChronosState(): UseChronosStateResult {
  const [initial] = useState<InitialChronosLoad>(loadInitialState);
  const [state, setState] = useState<PersistedAppState>(initial.state);
  const [aiSettings, setAiSettings] = useState<AiSettings>(() =>
    loadAiSettings(),
  );
  const [storageErrorMessage, setStorageErrorMessage] = useState<string | null>(
    null,
  );
  const stateRef = useRef<PersistedAppState>(initial.state);
  const aiSettingsRef = useRef<AiSettings>(aiSettings);

  useEffect(() => {
    aiSettingsRef.current = aiSettings;
  }, [aiSettings]);

  const handleStorageWrite = useCallback((writeResult: StorageWriteResult) => {
    if (!writeResult.ok) {
      setStorageErrorMessage(getStorageErrorMessage(writeResult.reason));
    } else {
      setStorageErrorMessage(null);
    }
  }, []);

  const persistState = useCallback(
    (nextState: PersistedAppState) => {
      handleStorageWrite(saveAppState(nextState));
    },
    [handleStorageWrite],
  );

  useEffect(() => {
    if (!initial.needsPersist) {
      return;
    }
    persistState(stateRef.current);
  }, [initial.needsPersist, persistState]);

  const commitState = useCallback(
    (updater: (current: PersistedAppState) => PersistedAppState) => {
      const nextState = ensureInitialGuestProfile(updater(stateRef.current));
      stateRef.current = nextState;
      setState(nextState);
      persistState(nextState);
    },
    [persistState],
  );

  const dismissStorageError = useCallback(() => {
    setStorageErrorMessage(null);
  }, []);

  const continueAsGuest = useCallback(() => {
    commitState((prev) =>
      updateActiveProfile(prev, { onboardingCompleted: true }),
    );
  }, [commitState]);

  const completePersonalOnboarding = useCallback(
    (input: CreateProfileInput) => {
      commitState((prev) => {
        const cleanedProfiles = prev.profiles.filter(
          (profile) => !(profile.isGuest && !profile.onboardingCompleted),
        );
        const baseState: PersistedAppState = {
          ...prev,
          activeProfileId: cleanedProfiles.some(
            (profile) => profile.id === prev.activeProfileId,
          )
            ? prev.activeProfileId
            : (cleanedProfiles[0]?.id ?? null),
          profiles: cleanedProfiles,
        };
        return createLocalProfile(baseState, {
          ...input,
          onboardingCompleted: true,
        }).state;
      });
    },
    [commitState],
  );

  const completeLesson = useCallback(
    (profileId: string, result: LessonResult) => {
      commitState((prev) => {
        const target = prev.profiles.find((profile) => profile.id === profileId);
        if (!target) {
          return prev;
        }
        const nextProgress = applyLessonResult(target.progress, result);
        return updateProfileProgress(prev, profileId, nextProgress);
      });
    },
    [commitState],
  );

  const completeReview = useCallback(
    (profileId: string, result: ReviewResult) => {
      commitState((prev) => {
        const target = prev.profiles.find((profile) => profile.id === profileId);
        if (!target) {
          return prev;
        }
        const nextProgress = applyReviewResult(target.progress, result);
        return updateProfileProgress(prev, profileId, nextProgress);
      });
    },
    [commitState],
  );

  const completeDailyChallenge = useCallback(
    (profileId: string, result: DailyChallengeResult) => {
      commitState((prev) => {
        const target = prev.profiles.find((profile) => profile.id === profileId);
        if (!target) {
          return prev;
        }
        const nextProgress = applyDailyChallengeResult(target.progress, result);
        return updateProfileProgress(prev, profileId, nextProgress);
      });
    },
    [commitState],
  );

  const completePathDilemma = useCallback(
    (profileId: string, dilemmaId: string) => {
      commitState((prev) => {
        const target = prev.profiles.find((profile) => profile.id === profileId);
        if (!target) {
          return prev;
        }
        const nextProgress = applyPathDilemmaCompletion(
          target.progress,
          dilemmaId,
        );
        return updateProfileProgress(prev, profileId, nextProgress);
      });
    },
    [commitState],
  );

  const completePathBossMix = useCallback(
    (profileId: string, result: PathBossMixResult) => {
      commitState((prev) => {
        const target = prev.profiles.find((profile) => profile.id === profileId);
        if (!target) {
          return prev;
        }
        const nextProgress = applyPathBossMixResult(target.progress, result);
        return updateProfileProgress(prev, profileId, nextProgress);
      });
    },
    [commitState],
  );

  const switchProfile = useCallback(
    (profileId: string) => {
      commitState((prev) => switchActiveProfile(prev, profileId));
    },
    [commitState],
  );

  const createProfile = useCallback(
    (input: CreateProfileInput) => {
      commitState(
        (prev) =>
          createLocalProfile(prev, {
            ...input,
            onboardingCompleted: true,
          }).state,
      );
    },
    [commitState],
  );

  const updateProfile = useCallback(
    (patch: UpdateProfilePatch) => {
      commitState((prev) => updateActiveProfile(prev, patch));
    },
    [commitState],
  );

  const deleteProfileById = useCallback(
    (profileId: string) => {
      commitState((prev) => deleteProfile(prev, profileId));
    },
    [commitState],
  );

  const importProfileJson = useCallback(
    (
      rawJson: string,
    ): { ok: true; profileName: string } | { ok: false; error: string } => {
      const importResult = importProfileJsonIntoState(
        stateRef.current,
        rawJson,
      );
      if (!importResult.ok) {
        return { ok: false, error: importResult.error };
      }

      const nextState = ensureInitialGuestProfile(importResult.state);
      stateRef.current = nextState;
      setState(nextState);
      persistState(nextState);

      return {
        ok: true,
        profileName: importResult.importedProfile.name,
      };
    },
    [persistState],
  );

  const setAiProvider = useCallback(
    (provider: AiProvider) => {
      const next: AiSettings = {
        ...aiSettingsRef.current,
        activeProvider: provider,
      };
      aiSettingsRef.current = next;
      setAiSettings(next);
      handleStorageWrite(saveAiProvider(provider));
    },
    [handleStorageWrite],
  );

  const updateOpenRouterConfig = useCallback(
    (config: OpenRouterConfig) => {
      const normalized: OpenRouterConfig = {
        apiKey: config.apiKey.trim(),
        modelId: config.modelId.trim() || DEFAULT_OPENROUTER_MODEL,
      };
      const current = aiSettingsRef.current;
      const hasGeminiKey = current.gemini.apiKey.trim().length > 0;
      let nextProvider: AiProvider = current.activeProvider;
      if (normalized.apiKey.length > 0 && !hasGeminiKey) {
        nextProvider = 'openrouter';
      } else if (
        normalized.apiKey.length === 0 &&
        current.activeProvider === 'openrouter' &&
        hasGeminiKey
      ) {
        nextProvider = 'gemini';
      }
      const next: AiSettings = {
        ...current,
        activeProvider: nextProvider,
        openrouter: normalized,
      };
      aiSettingsRef.current = next;
      setAiSettings(next);
      handleStorageWrite(saveOpenRouterConfig(normalized));
      if (
        nextProvider !== current.activeProvider ||
        (normalized.apiKey.length > 0 && nextProvider === 'openrouter')
      ) {
        handleStorageWrite(saveAiProvider(nextProvider));
      }
    },
    [handleStorageWrite],
  );

  const updateGeminiConfig = useCallback(
    (config: GeminiConfig) => {
      const normalized: GeminiConfig = {
        apiKey: config.apiKey.trim(),
        modelId: config.modelId.trim() || DEFAULT_GEMINI_MODEL,
      };
      const current = aiSettingsRef.current;
      const hasOpenRouterKey = current.openrouter.apiKey.trim().length > 0;
      let nextProvider: AiProvider = current.activeProvider;
      if (normalized.apiKey.length > 0 && !hasOpenRouterKey) {
        nextProvider = 'gemini';
      } else if (
        normalized.apiKey.length === 0 &&
        current.activeProvider === 'gemini' &&
        hasOpenRouterKey
      ) {
        nextProvider = 'openrouter';
      }
      const next: AiSettings = {
        ...current,
        activeProvider: nextProvider,
        gemini: normalized,
      };
      aiSettingsRef.current = next;
      setAiSettings(next);
      handleStorageWrite(saveGeminiConfig(normalized));
      if (
        nextProvider !== current.activeProvider ||
        (normalized.apiKey.length > 0 && nextProvider === 'gemini')
      ) {
        handleStorageWrite(saveAiProvider(nextProvider));
      }
    },
    [handleStorageWrite],
  );

  const clearStoredAiSecrets = useCallback(() => {
    const next: AiSettings = {
      activeProvider: aiSettingsRef.current.activeProvider,
      openrouter: {
        apiKey: '',
        modelId: DEFAULT_OPENROUTER_MODEL,
      },
      gemini: {
        apiKey: '',
        modelId: DEFAULT_GEMINI_MODEL,
      },
    };
    aiSettingsRef.current = next;
    setAiSettings(next);
    handleStorageWrite(clearAiSecrets());
  }, [handleStorageWrite]);

  const activeProfile = getActiveProfile(state) ?? state.profiles[0];

  return {
    state,
    activeProfile,
    aiSettings,
    storageErrorMessage,
    dismissStorageError,
    continueAsGuest,
    completePersonalOnboarding,
    completeLesson,
    completeReview,
    completeDailyChallenge,
    completePathDilemma,
    completePathBossMix,
    switchProfile,
    createProfile,
    updateProfile,
    deleteProfileById,
    importProfileJson,
    setAiProvider,
    updateOpenRouterConfig,
    updateGeminiConfig,
    clearStoredAiSecrets,
  };
}
