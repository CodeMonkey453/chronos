import type {
  Artifact,
  EpochId,
  Lesson,
  LessonCompletion,
} from '../../types/index.ts';

export interface LessonRecommendationResult {
  items: readonly Lesson[];
  matchedByInterest: boolean;
}

function prioritizeUncompleted(
  lessons: readonly Lesson[],
  completedLessons: Readonly<Record<string, LessonCompletion>>,
): readonly Lesson[] {
  const uncompleted: Lesson[] = [];
  const completed: Lesson[] = [];

  for (const lesson of lessons) {
    if (Object.hasOwn(completedLessons, lesson.id)) {
      completed.push(lesson);
    } else {
      uncompleted.push(lesson);
    }
  }

  return [...uncompleted, ...completed];
}

/**
 * Empfiehlt Lektionen anhand der gewählten Epochen-Interessen.
 * Unvollendete Lektionen werden jeweils zuerst priorisiert.
 */
export function getRecommendedLessons(
  lessons: readonly Lesson[],
  interests: readonly EpochId[],
  completedLessons: Readonly<Record<string, LessonCompletion>>,
): LessonRecommendationResult {
  const interestSet = new Set<EpochId>(interests);

  if (interestSet.size > 0) {
    const matchingLessons = lessons.filter((lesson) =>
      interestSet.has(lesson.epochId),
    );
    if (matchingLessons.length > 0) {
      return {
        items: prioritizeUncompleted(matchingLessons, completedLessons),
        matchedByInterest: true,
      };
    }
  }

  return {
    items: prioritizeUncompleted(lessons, completedLessons),
    matchedByInterest: false,
  };
}

/**
 * Sortiert Artefakte passender Epochen nach vorne, ohne andere auszublenden.
 */
export function getRecommendedArtifacts(
  artifacts: readonly Artifact[],
  interests: readonly EpochId[],
): readonly Artifact[] {
  if (interests.length === 0) {
    return artifacts.slice();
  }

  const interestSet = new Set<EpochId>(interests);
  const matching: Artifact[] = [];
  const others: Artifact[] = [];

  for (const artifact of artifacts) {
    if (interestSet.has(artifact.epochId)) {
      matching.push(artifact);
    } else {
      others.push(artifact);
    }
  }

  return [...matching, ...others];
}
