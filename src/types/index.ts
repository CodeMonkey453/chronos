export type {
  Artifact,
  BriefingCard,
  CauseEffectPair,
  CauseEffectQuestion,
  Civilization,
  Epoch,
  EpochId,
  FactOrMythQuestion,
  HistoricalFigure,
  HistoricalUncertainty,
  HistoricalYear,
  ImageAttribution,
  ImageChoiceQuestion,
  Lesson,
  LocalDateString,
  MultipleChoiceOption,
  MultipleChoiceQuestion,
  Question,
  QuestionBase,
  QuestionType,
  SourceReference,
  ThemeId,
  TimelineOrderItem,
  TimelineOrderQuestion,
  YearSliderQuestion,
} from './domain.ts';

export type {
  DailyChallengeResult,
  LessonCompletion,
  LessonResult,
  QuestionEvaluation,
  QuestionRendererProps,
  ReviewQueueItem,
  ReviewResult,
  ReviewStage,
  UserProgress,
} from './learning.ts';

export type {
  AiProvider,
  AiSettings,
  GeminiConfig,
  OpenRouterConfig,
  ProfileExportPayload,
  ProfileIconId,
  ProfilePreferences,
  UserProfile,
} from './profile.ts';

export { STORAGE_SCHEMA_VERSION } from './storage.ts';
export type { PersistedAppState, StorageWriteResult } from './storage.ts';
