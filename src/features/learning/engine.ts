import type {
  DailyChallengeResult,
  LessonCompletion,
  LessonResult,
  LocalDateString,
  ReviewResult,
  UserProgress,
} from '../../types/index.ts';
import { parseLocalDate } from '../../utils/localDate.ts';
import {
  applyReviewResultToQueue,
  enqueueWrongQuestions,
} from './spacedRepetition.ts';
import { updateStreak } from './streak.ts';

export interface DailyGoalStatus {
  earnedToday: number;
  goalXp: number;
  ratio: number;
  isCompleted: boolean;
}

function getDailyXp(
  dailyXpByDate: Readonly<Record<LocalDateString, number>>,
  date: LocalDateString,
): number {
  return Object.hasOwn(dailyXpByDate, date) ? dailyXpByDate[date] : 0;
}

function addDailyXp(
  dailyXpByDate: Readonly<Record<LocalDateString, number>>,
  date: LocalDateString,
  earnedXp: number,
): Record<LocalDateString, number> {
  return {
    ...dailyXpByDate,
    [date]: getDailyXp(dailyXpByDate, date) + earnedXp,
  };
}

function computeAttemptScoreRatio(result: LessonResult): number {
  if (result.evaluations.length > 0) {
    const sum = result.evaluations.reduce(
      (total, evaluation) => total + Math.min(1, Math.max(0, evaluation.scoreRatio)),
      0,
    );
    return Math.min(1, Math.max(0, sum / result.evaluations.length));
  }

  const correctCount = new Set(result.correctQuestionIds).size;
  const wrongCount = new Set(result.wrongQuestionIds).size;
  const total = correctCount + wrongCount;

  if (total === 0) {
    return 0;
  }

  return Math.min(1, Math.max(0, correctCount / total));
}

function cloneCompletedLessons(
  completedLessons: Readonly<Record<string, LessonCompletion>>,
): Record<string, LessonCompletion> {
  const next: Record<string, LessonCompletion> = {};
  for (const [lessonId, completion] of Object.entries(completedLessons)) {
    next[lessonId] = { ...completion };
  }
  return next;
}

/**
 * Verarbeitet eine abgeschlossene Lektion (XP, Tages-XP, Streak, Abschlussstatus, 1/3/7-Queue).
 */
export function applyLessonResult(
  progress: UserProgress,
  result: LessonResult,
): UserProgress {
  const streak = updateStreak(progress, result.completedDate);
  const completedLessons = cloneCompletedLessons(progress.completedLessons);
  const attemptScoreRatio = computeAttemptScoreRatio(result);
  const existingCompletion = Object.hasOwn(completedLessons, result.lessonId)
    ? completedLessons[result.lessonId]
    : undefined;

  completedLessons[result.lessonId] = existingCompletion
    ? {
        lessonId: result.lessonId,
        bestScoreRatio: Math.max(
          existingCompletion.bestScoreRatio,
          attemptScoreRatio,
        ),
        attempts: existingCompletion.attempts + 1,
        firstCompletedAt: existingCompletion.firstCompletedAt,
        lastCompletedAt: result.completedAt,
      }
    : {
        lessonId: result.lessonId,
        bestScoreRatio: attemptScoreRatio,
        attempts: 1,
        firstCompletedAt: result.completedAt,
        lastCompletedAt: result.completedAt,
      };

  return {
    totalXp: progress.totalXp + result.earnedXp,
    dailyGoalXp: progress.dailyGoalXp,
    dailyXpByDate: addDailyXp(
      progress.dailyXpByDate,
      result.completedDate,
      result.earnedXp,
    ),
    ...streak,
    completedLessons,
    reviewQueue: enqueueWrongQuestions(
      progress.reviewQueue,
      result.lessonId,
      result.wrongQuestionIds,
      result.completedDate,
    ),
    completedDailyChallenges: [...progress.completedDailyChallenges],
  };
}

/**
 * Verarbeitet eine Wiederholungs-Session (XP, Tages-XP, Streak, Queue-Fortschritt).
 */
export function applyReviewResult(
  progress: UserProgress,
  result: ReviewResult,
): UserProgress {
  const streak = updateStreak(progress, result.completedDate);

  return {
    totalXp: progress.totalXp + result.earnedXp,
    dailyGoalXp: progress.dailyGoalXp,
    dailyXpByDate: addDailyXp(
      progress.dailyXpByDate,
      result.completedDate,
      result.earnedXp,
    ),
    ...streak,
    completedLessons: cloneCompletedLessons(progress.completedLessons),
    reviewQueue: applyReviewResultToQueue(progress.reviewQueue, result),
    completedDailyChallenges: [...progress.completedDailyChallenges],
  };
}

/**
 * Verarbeitet eine abgeschlossene Daily Challenge (XP, Tages-XP, Streak, eindeutiger Datumseintrag).
 */
export function applyDailyChallengeResult(
  progress: UserProgress,
  result: DailyChallengeResult,
): UserProgress {
  const streak = updateStreak(progress, result.date);
  const completedDailyChallenges = progress.completedDailyChallenges.includes(
    result.date,
  )
    ? [...progress.completedDailyChallenges]
    : [...progress.completedDailyChallenges, result.date];

  return {
    totalXp: progress.totalXp + result.earnedXp,
    dailyGoalXp: progress.dailyGoalXp,
    dailyXpByDate: addDailyXp(
      progress.dailyXpByDate,
      result.date,
      result.earnedXp,
    ),
    ...streak,
    completedLessons: cloneCompletedLessons(progress.completedLessons),
    reviewQueue: progress.reviewQueue.map((item) => ({ ...item })),
    completedDailyChallenges,
  };
}

/**
 * Berechnet den Fortschritt gegenüber dem täglichen XP-Ziel für ein lokales Datum.
 */
export function getDailyGoalStatus(
  progress: UserProgress,
  today: LocalDateString,
): DailyGoalStatus {
  parseLocalDate(today);

  const earnedToday = getDailyXp(progress.dailyXpByDate, today);
  const goalXp = progress.dailyGoalXp;

  if (goalXp <= 0) {
    return {
      earnedToday,
      goalXp,
      ratio: 1,
      isCompleted: true,
    };
  }

  return {
    earnedToday,
    goalXp,
    ratio: Math.min(1, Math.max(0, earnedToday / goalXp)),
    isCompleted: earnedToday >= goalXp,
  };
}
