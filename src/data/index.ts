import type {
  Civilization,
  Epoch,
  EpochId,
  Lesson,
  Question,
} from '../types/domain.ts';
import { ARTIFACTS } from './artifacts.ts';
import { CIVILIZATIONS } from './civilizations.ts';
import { EPOCHS } from './epochs.ts';
import { CAESAR_RUBIKON_LESSON } from './lessons/caesarRubikon.ts';
import { KARL_DER_GROSSE_LESSON } from './lessons/karlDerGrosse.ts';

export { ARTIFACTS, CIVILIZATIONS, EPOCHS };

export const LESSONS: readonly Lesson[] = [
  CAESAR_RUBIKON_LESSON,
  KARL_DER_GROSSE_LESSON,
];

export function getEpochById(id: EpochId): Epoch | undefined {
  return EPOCHS.find((epoch) => epoch.id === id);
}

export function getCivilizationById(id: string): Civilization | undefined {
  return CIVILIZATIONS.find((civilization) => civilization.id === id);
}

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

export function getLessonsForCivilization(
  civilizationId: string,
): readonly Lesson[] {
  return LESSONS.filter(
    (lesson) => lesson.civilizationId === civilizationId,
  ).sort((a, b) => a.orderInCivilization - b.orderInCivilization);
}

export function getAllQuestions(): ReadonlyArray<{
  question: Question;
  lesson: Lesson;
}> {
  const result: Array<{ question: Question; lesson: Lesson }> = [];
  for (const lesson of LESSONS) {
    for (const question of lesson.questions) {
      result.push({ question, lesson });
    }
  }
  return result;
}

export function getQuestionById(
  questionId: string,
): { question: Question; lesson: Lesson } | undefined {
  for (const lesson of LESSONS) {
    const question = lesson.questions.find((item) => item.id === questionId);
    if (question) {
      return { question, lesson };
    }
  }
  return undefined;
}
