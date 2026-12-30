import type { LocalDateString, UserProgress } from '../../types/index.ts';
import { diffLocalDays, parseLocalDate } from '../../utils/localDate.ts';

export type StreakSnapshot = Pick<
  UserProgress,
  'currentStreak' | 'longestStreak' | 'lastActiveDate'
>;

/**
 * Aktualisiert die Lernserie (Streak) DST-sicher anhand lokaler Kalenderdaten.
 */
export function updateStreak(
  progress: UserProgress,
  activityDate: LocalDateString,
): StreakSnapshot {
  parseLocalDate(activityDate);

  if (progress.lastActiveDate === null) {
    return {
      currentStreak: 1,
      longestStreak: Math.max(progress.longestStreak, 1),
      lastActiveDate: activityDate,
    };
  }

  const diff = diffLocalDays(progress.lastActiveDate, activityDate);

  if (diff < 0) {
    return {
      currentStreak: progress.currentStreak,
      longestStreak: progress.longestStreak,
      lastActiveDate: progress.lastActiveDate,
    };
  }

  if (diff === 0) {
    const currentStreak = Math.max(progress.currentStreak, 1);
    return {
      currentStreak,
      longestStreak: Math.max(progress.longestStreak, currentStreak),
      lastActiveDate: progress.lastActiveDate,
    };
  }

  if (diff === 1) {
    const currentStreak = progress.currentStreak + 1;
    return {
      currentStreak,
      longestStreak: Math.max(progress.longestStreak, currentStreak),
      lastActiveDate: activityDate,
    };
  }

  return {
    currentStreak: 1,
    longestStreak: Math.max(progress.longestStreak, 1),
    lastActiveDate: activityDate,
  };
}

/**
 * Liefert den aktuell gültigen Streak-Stand für das angegebene Tagesdatum.
 * Nach mehr als einem Tag Pause gilt die Serie als unterbrochen (0).
 */
export function getEffectiveCurrentStreak(
  progress: UserProgress,
  today: LocalDateString,
): number {
  parseLocalDate(today);

  if (progress.lastActiveDate === null) {
    return 0;
  }

  if (diffLocalDays(progress.lastActiveDate, today) > 1) {
    return 0;
  }

  return progress.currentStreak;
}
