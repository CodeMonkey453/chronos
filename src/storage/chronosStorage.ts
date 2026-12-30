import {
  STORAGE_SCHEMA_VERSION,
  type AiProvider,
  type AiSettings,
  type EpochId,
  type GeminiConfig,
  type LessonCompletion,
  type OpenRouterConfig,
  type PersistedAppState,
  type ProfileExportPayload,
  type ProfileIconId,
  type ProfilePreferences,
  type ReviewQueueItem,
  type ReviewStage,
  type StorageWriteResult,
  type UserProfile,
  type UserProgress,
} from '../types/index.ts';
import { createId } from '../utils/id.ts';

export const CHRONOS_STORAGE_KEYS = {
  APP_STATE: 'chronos.app_state.v1',
  AI_PROVIDER: 'chronos.ai.provider.v1',
  OPENROUTER: 'chronos.ai.openrouter.v1',
  GEMINI: 'chronos.ai.gemini.v1',
} as const;

export const AUTO_MODEL_ID = 'auto';
export const DEFAULT_OPENROUTER_MODEL = AUTO_MODEL_ID;
export const DEFAULT_GEMINI_MODEL = AUTO_MODEL_ID;

const VALID_EPOCH_IDS: ReadonlySet<string> = new Set<EpochId>([
  'fruehgeschichte',
  'antike',
  'mittelalter',
  'fruehe_neuzeit',
  'jh19',
  'jh20',
]);

const VALID_ICON_IDS: ReadonlySet<string> = new Set<ProfileIconId>([
  'landmark',
  'scroll',
  'compass',
  'book-open',
  'crown',
  'shield',
  'feather',
  'globe',
]);

const VALID_AI_PROVIDERS: ReadonlySet<string> = new Set<AiProvider>([
  'openrouter',
  'gemini',
]);

const LOCAL_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getBrowserStorage(override?: Storage): Storage | null {
  if (override) {
    return override;
  }
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

function classifyStorageError(error: unknown): StorageWriteResult {
  if (
    error instanceof DOMException &&
    (error.name === 'QuotaExceededError' ||
      error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
      error.code === 22 ||
      error.code === 1014)
  ) {
    return { ok: false, reason: 'quota_exceeded', error };
  }
  if (isRecord(error) && error.name === 'QuotaExceededError') {
    return { ok: false, reason: 'quota_exceeded', error };
  }
  return { ok: false, reason: 'unknown', error };
}

function writeRaw(
  key: string,
  value: string,
  storageOverride?: Storage,
): StorageWriteResult {
  const storage = getBrowserStorage(storageOverride);
  if (!storage) {
    return { ok: false, reason: 'storage_unavailable' };
  }
  try {
    storage.setItem(key, value);
    return { ok: true };
  } catch (error) {
    return classifyStorageError(error);
  }
}

function readRaw(key: string, storageOverride?: Storage): string | null {
  const storage = getBrowserStorage(storageOverride);
  if (!storage) {
    return null;
  }
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function removeRaw(key: string, storageOverride?: Storage): StorageWriteResult {
  const storage = getBrowserStorage(storageOverride);
  if (!storage) {
    return { ok: false, reason: 'storage_unavailable' };
  }
  try {
    storage.removeItem(key);
    return { ok: true };
  } catch (error) {
    return classifyStorageError(error);
  }
}

export function createDefaultProgress(dailyGoalXp = 50): UserProgress {
  return {
    totalXp: 0,
    dailyGoalXp,
    dailyXpByDate: {},
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    completedLessons: {},
    reviewQueue: [],
    completedDailyChallenges: [],
  };
}

export interface CreateDefaultProfileInput {
  id?: string;
  name?: string;
  isGuest?: boolean;
  iconId?: ProfileIconId;
  interests?: EpochId[];
  onboardingCompleted?: boolean;
  dailyGoalXp?: number;
}

export function createDefaultProfile(
  input: CreateDefaultProfileInput = {},
): UserProfile {
  const dailyGoalXp = input.dailyGoalXp ?? 50;
  return {
    id: input.id ?? createId('prof'),
    name: input.name ?? 'Gast',
    isGuest: input.isGuest ?? true,
    iconId: input.iconId ?? 'compass',
    interests: input.interests ? [...input.interests] : [],
    onboardingCompleted: input.onboardingCompleted ?? false,
    createdAt: new Date().toISOString(),
    preferences: {
      hapticsEnabled: true,
      dailyGoalXp,
      audioPlaybackRate: 1,
    },
    progress: createDefaultProgress(dailyGoalXp),
  };
}

export function createEmptyAppState(): PersistedAppState {
  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: null,
    profiles: [],
  };
}

export function createDefaultAiSettings(): AiSettings {
  return {
    activeProvider: 'gemini',
    openrouter: {
      apiKey: '',
      modelId: DEFAULT_OPENROUTER_MODEL,
    },
    gemini: {
      apiKey: '',
      modelId: DEFAULT_GEMINI_MODEL,
    },
  };
}

function isFiniteNonNegative(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function isValidLocalDate(value: unknown): value is string {
  return typeof value === 'string' && LOCAL_DATE_PATTERN.test(value);
}

function parseReviewStage(value: unknown): ReviewStage | null {
  if (value === 0 || value === 1 || value === 2) {
    return value;
  }
  return null;
}

function parseReviewQueueItem(value: unknown): ReviewQueueItem | null {
  if (!isRecord(value)) {
    return null;
  }
  const stage = parseReviewStage(value.stage);
  if (
    typeof value.questionId !== 'string' ||
    typeof value.lessonId !== 'string' ||
    stage === null ||
    !isValidLocalDate(value.dueDate) ||
    !isFiniteNonNegative(value.lapseCount)
  ) {
    return null;
  }
  const item: ReviewQueueItem = {
    questionId: value.questionId,
    lessonId: value.lessonId,
    stage,
    dueDate: value.dueDate,
    lapseCount: Math.floor(value.lapseCount),
  };
  if (isValidLocalDate(value.lastReviewedDate)) {
    item.lastReviewedDate = value.lastReviewedDate;
  }
  return item;
}

function parseLessonCompletion(value: unknown): LessonCompletion | null {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.lessonId !== 'string' ||
    typeof value.bestScoreRatio !== 'number' ||
    !Number.isFinite(value.bestScoreRatio) ||
    value.bestScoreRatio < 0 ||
    value.bestScoreRatio > 1 ||
    !isFiniteNonNegative(value.attempts) ||
    typeof value.firstCompletedAt !== 'string' ||
    typeof value.lastCompletedAt !== 'string'
  ) {
    return null;
  }
  return {
    lessonId: value.lessonId,
    bestScoreRatio: value.bestScoreRatio,
    attempts: Math.floor(value.attempts),
    firstCompletedAt: value.firstCompletedAt,
    lastCompletedAt: value.lastCompletedAt,
  };
}

function parseUserProgress(value: unknown): UserProgress | null {
  if (!isRecord(value)) {
    return null;
  }
  if (
    !isFiniteNonNegative(value.totalXp) ||
    !isFiniteNonNegative(value.dailyGoalXp) ||
    !isRecord(value.dailyXpByDate) ||
    !isFiniteNonNegative(value.currentStreak) ||
    !isFiniteNonNegative(value.longestStreak) ||
    !(value.lastActiveDate === null || isValidLocalDate(value.lastActiveDate)) ||
    !isRecord(value.completedLessons) ||
    !Array.isArray(value.reviewQueue) ||
    !Array.isArray(value.completedDailyChallenges)
  ) {
    return null;
  }

  const dailyXpByDate: Record<string, number> = {};
  for (const [dateKey, xpVal] of Object.entries(value.dailyXpByDate)) {
    if (isValidLocalDate(dateKey) && isFiniteNonNegative(xpVal)) {
      dailyXpByDate[dateKey] = xpVal;
    }
  }

  const completedLessons: Record<string, LessonCompletion> = {};
  for (const [lessonKey, completionRaw] of Object.entries(
    value.completedLessons,
  )) {
    const completion = parseLessonCompletion(completionRaw);
    if (completion) {
      completedLessons[lessonKey] = completion;
    }
  }

  const reviewQueue: ReviewQueueItem[] = [];
  for (const rawItem of value.reviewQueue) {
    const item = parseReviewQueueItem(rawItem);
    if (item) {
      reviewQueue.push(item);
    }
  }

  const completedDailyChallenges = value.completedDailyChallenges.filter(
    isValidLocalDate,
  );

  const completedPathBossMixes = Array.isArray(value.completedPathBossMixes)
    ? Array.from(
        new Set(
          value.completedPathBossMixes.filter(
            (id): id is string => typeof id === 'string' && id.trim().length > 0,
          ),
        ),
      )
    : [];

  const completedDilemmaIds = Array.isArray(value.completedDilemmaIds)
    ? Array.from(
        new Set(
          value.completedDilemmaIds.filter(
            (id): id is string => typeof id === 'string' && id.trim().length > 0,
          ),
        ),
      )
    : [];

  return {
    totalXp: value.totalXp,
    dailyGoalXp: value.dailyGoalXp,
    dailyXpByDate,
    currentStreak: Math.floor(value.currentStreak),
    longestStreak: Math.floor(value.longestStreak),
    lastActiveDate: value.lastActiveDate,
    completedLessons,
    reviewQueue,
    completedDailyChallenges,
    ...(completedPathBossMixes.length > 0 ? { completedPathBossMixes } : {}),
    ...(completedDilemmaIds.length > 0 ? { completedDilemmaIds } : {}),
  };
}

function parsePreferences(value: unknown): ProfilePreferences | null {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.hapticsEnabled !== 'boolean' ||
    !isFiniteNonNegative(value.dailyGoalXp) ||
    typeof value.audioPlaybackRate !== 'number' ||
    !Number.isFinite(value.audioPlaybackRate) ||
    value.audioPlaybackRate < 0.75 ||
    value.audioPlaybackRate > 1.75
  ) {
    return null;
  }
  return {
    hapticsEnabled: value.hapticsEnabled,
    dailyGoalXp: value.dailyGoalXp,
    audioPlaybackRate: value.audioPlaybackRate,
  };
}

function parseUserProfile(value: unknown): UserProfile | null {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.id !== 'string' ||
    value.id.trim().length === 0 ||
    typeof value.name !== 'string' ||
    value.name.trim().length === 0 ||
    typeof value.isGuest !== 'boolean' ||
    typeof value.iconId !== 'string' ||
    !VALID_ICON_IDS.has(value.iconId) ||
    !Array.isArray(value.interests) ||
    typeof value.onboardingCompleted !== 'boolean' ||
    typeof value.createdAt !== 'string'
  ) {
    return null;
  }

  const preferences = parsePreferences(value.preferences);
  const progress = parseUserProgress(value.progress);
  if (!preferences || !progress) {
    return null;
  }

  const interests: EpochId[] = [];
  for (const rawInterest of value.interests) {
    if (typeof rawInterest === 'string' && VALID_EPOCH_IDS.has(rawInterest)) {
      interests.push(rawInterest as EpochId);
    }
  }

  return {
    id: value.id,
    name: value.name,
    isGuest: value.isGuest,
    iconId: value.iconId as ProfileIconId,
    interests,
    onboardingCompleted: value.onboardingCompleted,
    createdAt: value.createdAt,
    preferences,
    progress,
  };
}

function sanitizeProfileForExport(profile: UserProfile): UserProfile {
  // Explizite Allowlist: selbst versehentlich angehängte Zusatzfelder/Keys werden nie exportiert.
  const dailyXpByDate: Record<string, number> = {};
  for (const [k, v] of Object.entries(profile.progress.dailyXpByDate)) {
    if (isValidLocalDate(k) && isFiniteNonNegative(v)) {
      dailyXpByDate[k] = v;
    }
  }

  const completedLessons: Record<string, LessonCompletion> = {};
  for (const [k, v] of Object.entries(profile.progress.completedLessons)) {
    completedLessons[k] = {
      lessonId: v.lessonId,
      bestScoreRatio: v.bestScoreRatio,
      attempts: v.attempts,
      firstCompletedAt: v.firstCompletedAt,
      lastCompletedAt: v.lastCompletedAt,
    };
  }

  return {
    id: profile.id,
    name: profile.name,
    isGuest: profile.isGuest,
    iconId: profile.iconId,
    interests: [...profile.interests],
    onboardingCompleted: profile.onboardingCompleted,
    createdAt: profile.createdAt,
    preferences: {
      hapticsEnabled: profile.preferences.hapticsEnabled,
      dailyGoalXp: profile.preferences.dailyGoalXp,
      audioPlaybackRate: profile.preferences.audioPlaybackRate,
    },
    progress: {
      totalXp: profile.progress.totalXp,
      dailyGoalXp: profile.progress.dailyGoalXp,
      dailyXpByDate,
      currentStreak: profile.progress.currentStreak,
      longestStreak: profile.progress.longestStreak,
      lastActiveDate: profile.progress.lastActiveDate,
      completedLessons,
      reviewQueue: profile.progress.reviewQueue.map((item) => ({
        questionId: item.questionId,
        lessonId: item.lessonId,
        stage: item.stage,
        dueDate: item.dueDate,
        ...(item.lastReviewedDate
          ? { lastReviewedDate: item.lastReviewedDate }
          : {}),
        lapseCount: item.lapseCount,
      })),
      completedDailyChallenges: [...profile.progress.completedDailyChallenges],
      ...(profile.progress.completedPathBossMixes &&
      profile.progress.completedPathBossMixes.length > 0
        ? {
            completedPathBossMixes: [
              ...profile.progress.completedPathBossMixes,
            ],
          }
        : {}),
      ...(profile.progress.completedDilemmaIds &&
      profile.progress.completedDilemmaIds.length > 0
        ? {
            completedDilemmaIds: [...profile.progress.completedDilemmaIds],
          }
        : {}),
    },
  };
}

export function loadAppState(storageOverride?: Storage): PersistedAppState {
  const raw = readRaw(CHRONOS_STORAGE_KEYS.APP_STATE, storageOverride);
  if (!raw) {
    return createEmptyAppState();
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return createEmptyAppState();
  }

  if (
    !isRecord(parsed) ||
    parsed.schemaVersion !== STORAGE_SCHEMA_VERSION ||
    !Array.isArray(parsed.profiles)
  ) {
    return createEmptyAppState();
  }

  const profiles: UserProfile[] = [];
  for (const rawProfile of parsed.profiles) {
    const profile = parseUserProfile(rawProfile);
    if (profile) {
      profiles.push(profile);
    }
  }

  const activeProfileId =
    typeof parsed.activeProfileId === 'string' &&
    profiles.some((p) => p.id === parsed.activeProfileId)
      ? parsed.activeProfileId
      : (profiles[0]?.id ?? null);

  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId,
    profiles,
  };
}

export function saveAppState(
  state: PersistedAppState,
  storageOverride?: Storage,
): StorageWriteResult {
  const payload: PersistedAppState = {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: state.activeProfileId,
    profiles: state.profiles.map(sanitizeProfileForExport),
  };
  try {
    return writeRaw(
      CHRONOS_STORAGE_KEYS.APP_STATE,
      JSON.stringify(payload),
      storageOverride,
    );
  } catch (error) {
    return classifyStorageError(error);
  }
}

function normalizeStoredGeminiModel(rawModelId: string): string {
  const trimmed = rawModelId.trim();
  if (trimmed.length === 0 || trimmed.toLowerCase() === AUTO_MODEL_ID) {
    return AUTO_MODEL_ID;
  }
  const stripped = trimmed.replace(/^(?:models\/)+/i, '').trim();
  return stripped.length > 0 ? stripped : AUTO_MODEL_ID;
}

function parseProviderConfig(
  raw: string | null,
  fallbackModelId: string,
): { apiKey: string; modelId: string } {
  if (!raw) {
    return { apiKey: '', modelId: fallbackModelId };
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      return { apiKey: '', modelId: fallbackModelId };
    }
    return {
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '',
      modelId:
        typeof parsed.modelId === 'string' && parsed.modelId.trim().length > 0
          ? parsed.modelId.trim()
          : fallbackModelId,
    };
  } catch {
    return { apiKey: '', modelId: fallbackModelId };
  }
}

export function loadAiSettings(storageOverride?: Storage): AiSettings {
  const rawProvider = readRaw(CHRONOS_STORAGE_KEYS.AI_PROVIDER, storageOverride);
  const configuredProvider: AiProvider =
    rawProvider && VALID_AI_PROVIDERS.has(rawProvider)
      ? (rawProvider as AiProvider)
      : 'gemini';

  const openrouter = parseProviderConfig(
    readRaw(CHRONOS_STORAGE_KEYS.OPENROUTER, storageOverride),
    DEFAULT_OPENROUTER_MODEL,
  );
  const gemini = parseProviderConfig(
    readRaw(CHRONOS_STORAGE_KEYS.GEMINI, storageOverride),
    DEFAULT_GEMINI_MODEL,
  );

  const hasGeminiKey = gemini.apiKey.trim().length > 0;
  const hasOpenRouterKey = openrouter.apiKey.trim().length > 0;
  let activeProvider: AiProvider = configuredProvider;
  if (configuredProvider === 'gemini' && !hasGeminiKey && hasOpenRouterKey) {
    activeProvider = 'openrouter';
  } else if (
    configuredProvider === 'openrouter' &&
    !hasOpenRouterKey &&
    hasGeminiKey
  ) {
    activeProvider = 'gemini';
  }

  return {
    activeProvider,
    openrouter,
    gemini,
  };
}

export function saveAiProvider(
  provider: AiProvider,
  storageOverride?: Storage,
): StorageWriteResult {
  return writeRaw(CHRONOS_STORAGE_KEYS.AI_PROVIDER, provider, storageOverride);
}

export function saveOpenRouterConfig(
  config: OpenRouterConfig,
  storageOverride?: Storage,
): StorageWriteResult {
  const payload: OpenRouterConfig = {
    apiKey: config.apiKey.trim(),
    modelId: config.modelId.trim() || AUTO_MODEL_ID,
  };
  return writeRaw(
    CHRONOS_STORAGE_KEYS.OPENROUTER,
    JSON.stringify(payload),
    storageOverride,
  );
}

export function saveGeminiConfig(
  config: GeminiConfig,
  storageOverride?: Storage,
): StorageWriteResult {
  const payload: GeminiConfig = {
    apiKey: config.apiKey.trim(),
    modelId: normalizeStoredGeminiModel(config.modelId),
  };
  return writeRaw(
    CHRONOS_STORAGE_KEYS.GEMINI,
    JSON.stringify(payload),
    storageOverride,
  );
}

export function clearAiSecrets(storageOverride?: Storage): StorageWriteResult {
  const openrouterRes = removeRaw(
    CHRONOS_STORAGE_KEYS.OPENROUTER,
    storageOverride,
  );
  if (!openrouterRes.ok) {
    return openrouterRes;
  }
  return removeRaw(CHRONOS_STORAGE_KEYS.GEMINI, storageOverride);
}

/**
 * Serialisiert ausschließlich ein Profil als JSON.
 * OpenRouter- und Gemini-API-Keys sind strikt ausgeschlossen.
 */
export function exportProfileToJson(profile: UserProfile): string {
  const payload: ProfileExportPayload = {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    profile: sanitizeProfileForExport(profile),
  };
  return JSON.stringify(payload, null, 2);
}

export type ParseProfileExportResult =
  | { ok: true; payload: ProfileExportPayload }
  | { ok: false; error: string };

/**
 * Validiert eine importierte Profil-JSON-Datei gegen schemaVersion 1.
 * Fremde Felder (wie etwa API-Keys) werden verworfen.
 */
export function parseProfileExportJson(raw: string): ParseProfileExportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {
      ok: false,
      error: 'Die Datei enthält kein gültiges JSON.',
    };
  }

  if (!isRecord(parsed)) {
    return {
      ok: false,
      error: 'Ungültiges Export-Format: Erwartet wird ein JSON-Objekt.',
    };
  }

  if (parsed.schemaVersion !== STORAGE_SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Nicht unterstützte Schema-Version (${String(parsed.schemaVersion)}). Erwartet wird Version ${STORAGE_SCHEMA_VERSION}.`,
    };
  }

  if (typeof parsed.exportedAt !== 'string') {
    return {
      ok: false,
      error: 'Export-Zeitstempel fehlt oder ist ungültig.',
    };
  }

  const profile = parseUserProfile(parsed.profile);
  if (!profile) {
    return {
      ok: false,
      error: 'Das Profil im Import ist unvollständig oder beschädigt.',
    };
  }

  return {
    ok: true,
    payload: {
      schemaVersion: STORAGE_SCHEMA_VERSION,
      exportedAt: parsed.exportedAt,
      profile,
    },
  };
}
