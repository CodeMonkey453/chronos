/**
 * Historische Epochen-IDs (strikt getrennt von ThemeId).
 */
export type EpochId =
  | 'fruehgeschichte'
  | 'antike'
  | 'mittelalter'
  | 'fruehe_neuzeit'
  | 'jh19'
  | 'jh20';

/**
 * Visuelle Theme-IDs für den gekapselten Lektions-Container (strikt getrennt von EpochId).
 */
export type ThemeId =
  | 'rom'
  | 'aegypten'
  | 'mittelalter'
  | 'neuzeit'
  | 'moderne';

/**
 * Heutige Länder-/Regionstags für kuratierte Filter (Mehrfachzuordnung erlaubt).
 */
export type CountryId =
  | 'italien'
  | 'griechenland'
  | 'aegypten'
  | 'frankreich'
  | 'deutschland_oesterreich'
  | 'grossbritannien'
  | 'nordeuropa'
  | 'naher_osten'
  | 'amerika'
  | 'global';

/**
 * Inhaltliche Schwerpunkte für kombinierbare Filter (Mehrfachzuordnung erlaubt).
 */
export type ContentTheme =
  | 'geschichte'
  | 'kunstgeschichte'
  | 'kirchen_religion'
  | 'sehenswuerdigkeiten'
  | 'alltag'
  | 'sprache';

/**
 * Kurzer Sprach-Begriff für kulturelle Reise-/Alltags-Stationen (Web Speech `it-IT`).
 */
export interface LanguagePhrase {
  id: string;
  term: string;
  article?: string;
  pronunciation: string;
  meaning: string;
  etymology: string;
  example?: string;
  lang: 'it-IT';
}

/**
 * Historisches Jahr als Ganzzahl ungleich 0.
 * Negative Werte bedeuten v. Chr. (z. B. -49 = 49 v. Chr.).
 */
export type HistoricalYear = number;

/**
 * Lokales Kalenderdatum im Format YYYY-MM-DD (Gerätezeit).
 */
export type LocalDateString = string;

export interface HistoricalUncertainty {
  summary: string;
  details?: string;
  sourceIds?: readonly string[];
}

export interface SourceReference {
  id: string;
  author: string;
  title: string;
  passage?: string;
  yearOrPeriod?: string;
  note?: string;
  url?: string;
}

export interface Epoch {
  id: EpochId;
  name: string;
  shortName: string;
  periodLabel: string;
  startYear: HistoricalYear;
  endYear?: HistoricalYear;
  summary: string;
  audioSrc?: string;
  order: number;
}

export interface Civilization {
  id: string;
  epochId: EpochId;
  themeId: ThemeId;
  name: string;
  subtitle: string;
  periodLabel: string;
  region: string;
  summary: string;
  audioSrc?: string;
  countries?: readonly CountryId[];
  themes?: readonly ContentTheme[];
  lessonIds: readonly string[];
}

export interface BriefingCard {
  id: string;
  title: string;
  body: string;
  yearLabel?: string;
  keyTakeaway?: string;
  audioSrc?: string;
  phrases?: readonly LanguagePhrase[];
  uncertainty?: HistoricalUncertainty;
  sourceIds: readonly string[];
}

export interface QuestionBase {
  id: string;
  lessonId: string;
  prompt: string;
  explanation: string;
  sourceIds: readonly string[];
  uncertainty?: HistoricalUncertainty;
  xpReward: number;
}

export interface MultipleChoiceOption {
  id: string;
  text: string;
}

export interface MultipleChoiceQuestion extends QuestionBase {
  type: 'multiple_choice';
  options: readonly MultipleChoiceOption[];
  correctOptionId: string;
}

export interface FactOrMythQuestion extends QuestionBase {
  type: 'fact_or_myth';
  statement: string;
  isFact: boolean;
}

export interface TimelineOrderItem {
  id: string;
  label: string;
  year: HistoricalYear;
  yearLabel?: string;
}

export interface TimelineOrderQuestion extends QuestionBase {
  type: 'timeline_order';
  items: readonly TimelineOrderItem[];
  correctOrderIds: readonly string[];
}

export interface YearSliderQuestion extends QuestionBase {
  type: 'year_slider';
  minYear: HistoricalYear;
  maxYear: HistoricalYear;
  correctYear: HistoricalYear;
  exactTolerance: number;
  partialTolerance: number;
  step?: number;
}

export interface CauseEffectPair {
  id: string;
  cause: string;
  effect: string;
}

export interface ImageAttribution {
  credit: string;
  license: string;
  sourceUrl: string;
}

export interface CauseEffectQuestion extends QuestionBase {
  type: 'cause_effect';
  pairs: readonly CauseEffectPair[];
}

export interface ImageChoiceQuestion extends QuestionBase {
  type: 'image_choice';
  imageSrc: string;
  imageAlt: string;
  imageCaption?: string;
  imageAttribution: ImageAttribution;
  options: readonly MultipleChoiceOption[];
  correctOptionId: string;
}

export interface ClozeGap {
  id: string;
  correctChipId: string;
}

export interface ClozeChip {
  id: string;
  text: string;
}

export interface ClozeChipsQuestion extends QuestionBase {
  type: 'cloze_chips';
  segments: readonly string[];
  gaps: readonly ClozeGap[];
  chips: readonly ClozeChip[];
}

export interface SortBucket {
  id: string;
  label: string;
}

export interface TwoBucketSortItem {
  id: string;
  text: string;
  bucketId: string;
}

export interface TwoBucketSortQuestion extends QuestionBase {
  type: 'two_bucket_sort';
  buckets: readonly [SortBucket, SortBucket];
  items: readonly TwoBucketSortItem[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface PairMatchingQuestion extends QuestionBase {
  type: 'pair_matching';
  leftLabel: string;
  rightLabel: string;
  pairs: readonly MatchingPair[];
}

export interface OddOneOutQuestion extends QuestionBase {
  type: 'odd_one_out';
  categoryHint?: string;
  options: readonly MultipleChoiceOption[];
  oddOptionId: string;
}

export interface QuoteDetectiveQuestion extends QuestionBase {
  type: 'quote_detective';
  quote: string;
  quoteContext?: string;
  options: readonly MultipleChoiceOption[];
  correctOptionId: string;
}

export type Question =
  | MultipleChoiceQuestion
  | FactOrMythQuestion
  | TimelineOrderQuestion
  | YearSliderQuestion
  | CauseEffectQuestion
  | ImageChoiceQuestion
  | ClozeChipsQuestion
  | TwoBucketSortQuestion
  | PairMatchingQuestion
  | OddOneOutQuestion
  | QuoteDetectiveQuestion;

export type QuestionType = Question['type'];

export interface HistoricalFigure {
  name: string;
  role: string;
  eraLabel: string;
}

export interface Lesson {
  id: string;
  civilizationId: string;
  epochId: EpochId;
  themeId: ThemeId;
  orderInCivilization: number;
  title: string;
  subtitle: string;
  periodLabel: string;
  estimatedMinutes: number;
  historicalFigure?: HistoricalFigure;
  imageSrc?: string;
  imageAlt?: string;
  imageAttribution?: ImageAttribution;
  countries?: readonly CountryId[];
  themes?: readonly ContentTheme[];
  briefingCards: readonly BriefingCard[];
  questions: readonly Question[];
  sources: readonly SourceReference[];
}

export interface Artifact {
  id: string;
  title: string;
  subtitle: string;
  epochId: EpochId;
  civilizationId?: string;
  lessonId?: string;
  dateLabel: string;
  year?: HistoricalYear;
  material: string;
  catalogRef?: string;
  origin?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageAttribution?: ImageAttribution;
  audioSrc?: string;
  description: string;
  historicalSignificance: string;
  countries?: readonly CountryId[];
  themes?: readonly ContentTheme[];
  uncertainty?: HistoricalUncertainty;
  sources: readonly SourceReference[];
}
