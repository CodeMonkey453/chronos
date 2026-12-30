import type { LocalDateString, Question } from './domain.ts';

export interface QuestionEvaluation {
  questionId: string;
  isCorrect: boolean;
  /** Bewertungsanteil zwischen 0 und 1 (ermöglicht Teilpunkte beim Jahreszahl-Slider). */
  scoreRatio: number;
  earnedXp: number;
  userSummary?: string;
}

/**
 * Gemeinsame Schnittstelle für wiederverwendbare Fragekomponenten
 * (genutzt von Lektion, „Heute wiederholen“ und Daily Challenge).
 */
export interface QuestionRendererProps<Q extends Question = Question> {
  question: Q;
  disabled?: boolean;
  showExplanation?: boolean;
  hapticsEnabled?: boolean;
  onAnswer: (evaluation: QuestionEvaluation) => void;
}

/**
 * Ergebnis einer abgeschlossenen Lektion (Schnittstelle Lektion -> Lernsystem).
 */
export interface LessonResult {
  lessonId: string;
  civilizationId: string;
  correctQuestionIds: readonly string[];
  wrongQuestionIds: readonly string[];
  evaluations: readonly QuestionEvaluation[];
  earnedXp: number;
  completedAt: string;
  completedDate: LocalDateString;
}

/**
 * Ergebnis einer Wiederholungs-Session („Heute wiederholen“).
 */
export interface ReviewResult {
  results: ReadonlyArray<{ questionId: string; isCorrect: boolean }>;
  earnedXp: number;
  completedAt: string;
  completedDate: LocalDateString;
}

export interface DailyChallengeResult {
  date: LocalDateString;
  correctCount: number;
  totalAnswered: number;
  earnedXp: number;
  completedAt: string;
}

/**
 * Spaced-Repetition-Stufen: 0 = +1 Tag, 1 = +3 Tage, 2 = +7 Tage.
 */
export type ReviewStage = 0 | 1 | 2;

export interface ReviewQueueItem {
  questionId: string;
  lessonId: string;
  stage: ReviewStage;
  dueDate: LocalDateString;
  lastReviewedDate?: LocalDateString;
  lapseCount: number;
}

export interface LessonCompletion {
  lessonId: string;
  bestScoreRatio: number;
  attempts: number;
  firstCompletedAt: string;
  lastCompletedAt: string;
}

export interface UserProgress {
  totalXp: number;
  dailyGoalXp: number;
  dailyXpByDate: Record<LocalDateString, number>;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: LocalDateString | null;
  completedLessons: Record<string, LessonCompletion>;
  reviewQueue: ReviewQueueItem[];
  completedDailyChallenges: LocalDateString[];
  completedPathBossMixes?: string[];
  completedDilemmaIds?: string[];
}
