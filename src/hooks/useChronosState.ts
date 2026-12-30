import { useCallback, useEffect, useRef, useState } from 'react';
import {
  applyLessonResult,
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
import { loadAppState, saveAppState } from '../storage/index.ts';
import type {
  LessonResult,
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
  storageErrorMessage: string | null;
  dismissStorageError: () => void;
  continueAsGuest: () => void;
  completePersonalOnboarding: (input: CreateProfileInput) => void;
  completeLesson: (profileId: string, result: LessonResult) => void;
  completeReview: (profileId: string, result: ReviewResult) => void;
  switchProfile: (profileId: string) => void;
  createProfile: (input: CreateProfileInput) => void;
  updateProfile: (patch: UpdateProfilePatch) => void;
  deleteProfileById: (profileId: string) => void;
  importProfileJson: (
    rawJson: string,
  ) => { ok: true; profileName: string } | { ok: false; error: string };
}

/**
 * Verwaltet den gesamten lokal persistierten Chronos-App-State (Profile,
 * Onboarding, Lektions- und Wiederholungsfortschritt) inklusive nicht
 * blockierender Fehlerbehandlung bei Speicherproblemen.
 */
export function useChronosState(): UseChronosStateResult {
  const [initial] = useState<InitialChronosLoad>(loadInitialState);
  const [state, setState] = useState<PersistedAppState>(initial.state);
  const [storageErrorMessage, setStorageErrorMessage] = useState<string | null>(
    null,
  );
  const stateRef = useRef<PersistedAppState>(initial.state);

  const persistState = useCallback((nextState: PersistedAppState) => {
    const writeResult = saveAppState(nextState);
    if (!writeResult.ok) {
      setStorageErrorMessage(getStorageErrorMessage(writeResult.reason));
    } else {
      setStorageErrorMessage(null);
    }
  }, []);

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

  const activeProfile = getActiveProfile(state) ?? state.profiles[0];

  return {
    state,
    activeProfile,
    storageErrorMessage,
    dismissStorageError,
    continueAsGuest,
    completePersonalOnboarding,
    completeLesson,
    completeReview,
    switchProfile,
    createProfile,
    updateProfile,
    deleteProfileById,
    importProfileJson,
  };
}
