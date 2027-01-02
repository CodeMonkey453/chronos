import type {
  ContentTheme,
  CountryId,
  EpochId,
  HistoricalUncertainty,
  LocalDateString,
  SourceReference,
  ThemeId,
} from './domain.ts';

export type PathMediaStatus = 'available' | 'in_preparation';

export interface TopicMediaAsset {
  /** Relativer Pfad unter public/ (wird über resolveAssetUrl aufgelöst). */
  src: string;
  durationLabel: string;
  fileSizeLabel: string;
  posterSrc?: string;
}

/**
 * Themen-Paket-Medien (Podcast / Erklärvideo).
 * Erscheint ausschließlich auf Pfad-Ebene oder als übergeordneter Überblick.
 */
export interface TopicMediaPack {
  id: string;
  title: string;
  subtitle: string;
  status: PathMediaStatus;
  preparationNote?: string;
  expectedDropPaths?: {
    audio?: string;
    video?: string;
  };
  audio?: TopicMediaAsset;
  video?: TopicMediaAsset;
  summaryBullets: readonly string[];
  sources: readonly SourceReference[];
  quizPathId: string;
  aiDisclosure: string;
}

export interface PathDilemmaOption {
  id: string;
  label: string;
  perspective: string;
  historicalOutcome: string;
}

/**
 * Ruhige Entscheidungsszene aus der Ich-Perspektive ohne Richtig/Falsch-Wertung.
 */
export interface PathDilemmaScene {
  id: string;
  stationLessonId: string;
  title: string;
  roleLabel: string;
  situation: string;
  options: readonly PathDilemmaOption[];
  historicalContext: string;
  uncertainty?: HistoricalUncertainty;
  sources: readonly SourceReference[];
}

export interface PathEverydayFact {
  id: string;
  title: string;
  body: string;
  source: SourceReference;
  uncertainty?: HistoricalUncertainty;
}

/**
 * Station innerhalb eines Themen-Pfads.
 * Referenziert bestehende oder neue Lektionen ausschließlich per ID.
 */
export interface PathStation {
  lessonId: string;
  stationTitle?: string;
  /** Optionale ruhige Kapitel-Zwischenüberschrift über dieser Station. */
  chapterTitle?: string;
  teaser: string;
  dilemma?: PathDilemmaScene;
  everydayFact?: PathEverydayFact;
  rewardArtifactIds: readonly string[];
}

export interface TopicPath {
  id: string;
  title: string;
  subtitle: string;
  periodLabel: string;
  epochId: EpochId;
  themeId: ThemeId;
  coverImageSrc: string;
  coverImageAlt: string;
  summary: string;
  countries?: readonly CountryId[];
  themes?: readonly ContentTheme[];
  isFeatured?: boolean;
  expansionNote?: string;
  stations: readonly PathStation[];
  bossMixQuestionCount: number;
  /** Optionaler Medien-Slot ausschließlich auf Pfad-Ebene. */
  media?: TopicMediaPack;
  /** Dezenter Querverweis auf einen übergeordneten Medien-Überblick. */
  linkedOverviewMediaId?: string;
}

/**
 * Ergebnis eines Kapitel-Boss-Mixes am Ende eines Themen-Pfads.
 */
export interface PathBossMixResult {
  pathId: string;
  results: ReadonlyArray<{
    questionId: string;
    lessonId: string;
    isCorrect: boolean;
  }>;
  earnedXp: number;
  completedAt: string;
  completedDate: LocalDateString;
}
