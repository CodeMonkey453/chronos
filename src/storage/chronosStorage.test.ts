import { describe, expect, it } from 'vitest';
import { STORAGE_SCHEMA_VERSION } from '../types/index.ts';
import {
  CHRONOS_STORAGE_KEYS,
  clearAiSecrets,
  createDefaultProfile,
  exportProfileToJson,
  loadAiSettings,
  loadAppState,
  parseProfileExportJson,
  saveAiProvider,
  saveAppState,
  saveGeminiConfig,
  saveOpenRouterConfig,
} from './chronosStorage.ts';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

describe('chronosStorage', () => {
  it('speichert und lädt App-Zustand mit schemaVersion 1', () => {
    const storage = createMemoryStorage();
    const profile = createDefaultProfile({
      id: 'prof_1',
      name: 'Anna',
      isGuest: false,
      interests: ['antike', 'mittelalter'],
      onboardingCompleted: true,
    });

    const saveResult = saveAppState(
      {
        schemaVersion: STORAGE_SCHEMA_VERSION,
        activeProfileId: profile.id,
        profiles: [profile],
      },
      storage,
    );

    expect(saveResult).toEqual({ ok: true });

    const loaded = loadAppState(storage);
    expect(loaded.schemaVersion).toBe(1);
    expect(loaded.activeProfileId).toBe('prof_1');
    expect(loaded.profiles).toHaveLength(1);
    expect(loaded.profiles[0]?.name).toBe('Anna');
    expect(loaded.profiles[0]?.interests).toEqual(['antike', 'mittelalter']);
  });

  it('fällt bei korruptem JSON oder falscher schemaVersion sicher zurück', () => {
    const storage = createMemoryStorage();
    storage.setItem(CHRONOS_STORAGE_KEYS.APP_STATE, '{broken json');
    expect(loadAppState(storage)).toEqual({
      schemaVersion: 1,
      activeProfileId: null,
      profiles: [],
    });

    storage.setItem(
      CHRONOS_STORAGE_KEYS.APP_STATE,
      JSON.stringify({ schemaVersion: 99, activeProfileId: null, profiles: [] }),
    );
    expect(loadAppState(storage)).toEqual({
      schemaVersion: 1,
      activeProfileId: null,
      profiles: [],
    });
  });

  it('fängt QuotaExceededError sauber ab', () => {
    const storage: Storage = {
      ...createMemoryStorage(),
      setItem() {
        throw new DOMException('Quota exceeded', 'QuotaExceededError');
      },
    };
    const result = saveAppState(
      { schemaVersion: 1, activeProfileId: null, profiles: [] },
      storage,
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.reason).toBe('quota_exceeded');
    }
  });

  it('trennt OpenRouter- und Gemini-Keys strikt voneinander und vom App-Zustand', () => {
    const storage = createMemoryStorage();
    saveAiProvider('openrouter', storage);
    saveOpenRouterConfig(
      { apiKey: 'sk-or-test-123', modelId: 'anthropic/claude-3.5-sonnet' },
      storage,
    );
    saveGeminiConfig(
      { apiKey: '  gem-test-456  ', modelId: '  models/gemini-2.5-flash  ' },
      storage,
    );

    const loaded = loadAiSettings(storage);
    expect(loaded.activeProvider).toBe('openrouter');
    expect(loaded.openrouter.apiKey).toBe('sk-or-test-123');
    expect(loaded.openrouter.modelId).toBe('anthropic/claude-3.5-sonnet');
    expect(loaded.gemini.apiKey).toBe('gem-test-456');
    expect(loaded.gemini.modelId).toBe('gemini-2.5-flash');

    const appStateRaw = storage.getItem(CHRONOS_STORAGE_KEYS.APP_STATE) ?? '';
    expect(appStateRaw).not.toContain('sk-or-test-123');
    expect(appStateRaw).not.toContain('gem-test-456');

    clearAiSecrets(storage);
    const afterClear = loadAiSettings(storage);
    expect(afterClear.openrouter.apiKey).toBe('');
    expect(afterClear.gemini.apiKey).toBe('');
  });

  it('aktiviert automatisch den einzigen Provider mit gespeichertem API-Key', () => {
    // AI_PROVIDER nicht gesetzt, nur OpenRouter-Key vorhanden
    const storageOnlyOr = createMemoryStorage();
    saveOpenRouterConfig(
      { apiKey: 'sk-or-only-123', modelId: 'openrouter/auto' },
      storageOnlyOr,
    );
    expect(loadAiSettings(storageOnlyOr).activeProvider).toBe('openrouter');

    // AI_PROVIDER ist gemini (leer), aber OpenRouter hat einen Key
    const storageStaleGemini = createMemoryStorage();
    saveAiProvider('gemini', storageStaleGemini);
    saveGeminiConfig({ apiKey: '   ', modelId: 'auto' }, storageStaleGemini);
    saveOpenRouterConfig(
      { apiKey: 'sk-or-only-456', modelId: 'openrouter/auto' },
      storageStaleGemini,
    );
    expect(loadAiSettings(storageStaleGemini).activeProvider).toBe('openrouter');

    // Symmetrisch: AI_PROVIDER ist openrouter (leer), aber Gemini hat einen Key
    const storageStaleOr = createMemoryStorage();
    saveAiProvider('openrouter', storageStaleOr);
    saveOpenRouterConfig({ apiKey: '', modelId: 'auto' }, storageStaleOr);
    saveGeminiConfig(
      { apiKey: 'AIza-only-789', modelId: 'auto' },
      storageStaleOr,
    );
    expect(loadAiSettings(storageStaleOr).activeProvider).toBe('gemini');
  });

  it('exportiert niemals API-Keys und verwirft fremde Felder beim Import', () => {
    const profile = createDefaultProfile({
      id: 'prof_export',
      name: 'Lukas',
      isGuest: false,
      interests: ['antike'],
      onboardingCompleted: true,
    });

    const dirtyProfile = Object.assign({}, profile, {
      openrouterApiKey: 'sk-or-secret',
      geminiApiKey: 'gem-secret',
    });

    const json = exportProfileToJson(dirtyProfile);
    expect(json).not.toContain('sk-or-secret');
    expect(json).not.toContain('gem-secret');

    const parsed = parseProfileExportJson(json);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.payload.schemaVersion).toBe(1);
      expect(parsed.payload.profile.id).toBe('prof_export');
      expect(parsed.payload.profile.name).toBe('Lukas');
      expect('openrouterApiKey' in parsed.payload.profile).toBe(false);
    }
  });

  it('lehnt ungültige Profil-Exporte ab', () => {
    expect(parseProfileExportJson('not-json').ok).toBe(false);
    expect(
      parseProfileExportJson(
        JSON.stringify({ schemaVersion: 2, exportedAt: '2026-01-01', profile: {} }),
      ).ok,
    ).toBe(false);
    expect(
      parseProfileExportJson(
        JSON.stringify({
          schemaVersion: 1,
          exportedAt: '2026-01-01',
          profile: { id: 'x' },
        }),
      ).ok,
    ).toBe(false);
  });

  it('erhält Abwärtskompatibilität für Profile mit und ohne Pfad-Fortschritt', () => {
    const storage = createMemoryStorage();
    const legacyProfile = createDefaultProfile({
      id: 'prof_legacy',
      name: 'Vater',
      isGuest: false,
      interests: ['antike'],
      onboardingCompleted: true,
    });
    saveAppState(
      {
        schemaVersion: STORAGE_SCHEMA_VERSION,
        activeProfileId: legacyProfile.id,
        profiles: [legacyProfile],
      },
      storage,
    );
    const loadedLegacy = loadAppState(storage).profiles[0]!;
    expect(loadedLegacy.progress.completedPathBossMixes).toBeUndefined();
    expect(loadedLegacy.progress.completedDilemmaIds).toBeUndefined();

    const updatedProfile = {
      ...legacyProfile,
      progress: {
        ...legacyProfile.progress,
        completedPathBossMixes: ['roemisches-reich', 'roemisches-reich'],
        completedDilemmaIds: ['dil-rom-staende'],
      },
    };
    const exported = exportProfileToJson(updatedProfile);
    const reimported = parseProfileExportJson(exported);
    expect(reimported.ok).toBe(true);
    if (reimported.ok) {
      expect(reimported.payload.profile.progress.completedPathBossMixes).toEqual([
        'roemisches-reich',
      ]);
      expect(reimported.payload.profile.progress.completedDilemmaIds).toEqual([
        'dil-rom-staende',
      ]);
    }
    saveAppState(
      {
        schemaVersion: STORAGE_SCHEMA_VERSION,
        activeProfileId: updatedProfile.id,
        profiles: [updatedProfile],
      },
      storage,
    );
    const reloaded = loadAppState(storage).profiles[0]!;
    expect(reloaded.progress.completedPathBossMixes).toEqual([
      'roemisches-reich',
    ]);
    expect(reloaded.progress.completedDilemmaIds).toEqual(['dil-rom-staende']);
  });
});
