/**
 * Feature: Lernsystem (XP, Streak, Freischaltung pro Volk, 1/3/7-Wiederholung).
 */
export { getEffectiveCurrentStreak, updateStreak } from './streak.ts';
export {
  REVIEW_INTERVAL_DAYS,
  applyReviewResultToQueue,
  enqueueWrongQuestions,
  getDueReviewItems,
  getNextUpcomingReviewSummary,
} from './spacedRepetition.ts';
export type { UpcomingReviewSummary } from './spacedRepetition.ts';
export {
  getCivilizationLessonStates,
  isLessonUnlocked,
} from './unlocking.ts';
export type {
  CivilizationLessonState,
  LessonUnlockStatus,
} from './unlocking.ts';
export {
  applyDailyChallengeResult,
  applyLessonResult,
  applyPathBossMixResult,
  applyPathDilemmaCompletion,
  applyReviewResult,
  getDailyGoalStatus,
} from './engine.ts';
export type { DailyGoalStatus } from './engine.ts';
export { StartDashboard } from './StartDashboard.tsx';
export type { StartDashboardProps } from './StartDashboard.tsx';
