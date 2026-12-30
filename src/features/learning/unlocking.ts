import type { Lesson, LessonCompletion } from '../../types/index.ts';

export type LessonUnlockStatus = 'completed' | 'unlocked' | 'locked';

export interface CivilizationLessonState {
  lesson: Lesson;
  status: LessonUnlockStatus;
  completion?: LessonCompletion;
  /** Titel der direkten Vorgänger-Lektion, falls diese Lektion gesperrt ist. */
  unlockingLessonTitle?: string;
}

/**
 * Ermittelt den Freischaltungsstatus aller Lektionen strikt innerhalb ihres Volkes.
 * Die erste Lektion jedes Volkes ist immer offen; jede weitere erst nach Abschluss
 * der direkten Vorgänger-Lektion desselben Volkes.
 */
export function getCivilizationLessonStates(
  civilizationLessons: readonly Lesson[],
  completedLessons: Readonly<Record<string, LessonCompletion>>,
): CivilizationLessonState[] {
  const sortedLessons = [...civilizationLessons].sort((a, b) => {
    if (a.orderInCivilization !== b.orderInCivilization) {
      return a.orderInCivilization - b.orderInCivilization;
    }
    return a.id.localeCompare(b.id);
  });

  const previousByCivilization = new Map<string, Lesson>();

  return sortedLessons.map((lesson) => {
    const completion = Object.hasOwn(completedLessons, lesson.id)
      ? completedLessons[lesson.id]
      : undefined;
    const previousLesson = previousByCivilization.get(lesson.civilizationId);
    const predecessorCompleted =
      previousLesson === undefined ||
      Object.hasOwn(completedLessons, previousLesson.id);

    previousByCivilization.set(lesson.civilizationId, lesson);

    let status: LessonUnlockStatus;
    if (completion !== undefined) {
      status = 'completed';
    } else if (predecessorCompleted) {
      status = 'unlocked';
    } else {
      status = 'locked';
    }

    if (completion !== undefined) {
      return { lesson, status, completion };
    }
    if (status === 'locked' && previousLesson !== undefined) {
      return { lesson, status, unlockingLessonTitle: previousLesson.title };
    }
    return { lesson, status };
  });
}

/**
 * Prüft, ob eine Lektion innerhalb ihres Volkes geöffnet werden darf.
 */
export function isLessonUnlocked(
  lessonId: string,
  civilizationLessons: readonly Lesson[],
  completedLessons: Readonly<Record<string, LessonCompletion>>,
): boolean {
  const entry = getCivilizationLessonStates(
    civilizationLessons,
    completedLessons,
  ).find((state) => state.lesson.id === lessonId);

  return entry !== undefined && entry.status !== 'locked';
}
