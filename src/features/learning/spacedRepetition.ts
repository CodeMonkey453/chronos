import type {
  LocalDateString,
  ReviewQueueItem,
  ReviewResult,
} from '../../types/index.ts';
import { addLocalDays, diffLocalDays, parseLocalDate } from '../../utils/localDate.ts';

/**
 * Feste Wiederholungsintervalle (in Tagen) für die Stufen 0, 1 und 2.
 */
export const REVIEW_INTERVAL_DAYS = [1, 3, 7] as const;

/**
 * Nimmt falsch beantwortete Fragen dedupliziert in die 1/3/7-Wiederholungsliste auf.
 * Bereits vorhandene Einträge fallen auf Stufe 0 (+1 Tag) zurück und erhöhen lapseCount.
 */
export function enqueueWrongQuestions(
  queue: readonly ReviewQueueItem[],
  lessonId: string,
  wrongQuestionIds: readonly string[],
  today: LocalDateString,
): ReviewQueueItem[] {
  const nextDueDate = addLocalDays(today, REVIEW_INTERVAL_DAYS[0]);
  const nextQueue = queue.map((item) => ({ ...item }));
  const indexByQuestionId = new Map<string, number>();

  nextQueue.forEach((item, index) => {
    indexByQuestionId.set(item.questionId, index);
  });

  const seenQuestionIds = new Set<string>();

  for (const questionId of wrongQuestionIds) {
    if (seenQuestionIds.has(questionId)) {
      continue;
    }
    seenQuestionIds.add(questionId);

    const existingIndex = indexByQuestionId.get(questionId);
    if (existingIndex === undefined) {
      indexByQuestionId.set(questionId, nextQueue.length);
      nextQueue.push({
        questionId,
        lessonId,
        stage: 0,
        dueDate: nextDueDate,
        lapseCount: 0,
      });
      continue;
    }

    const existing = nextQueue[existingIndex];
    nextQueue[existingIndex] = {
      ...existing,
      lessonId,
      stage: 0,
      dueDate: nextDueDate,
      lastReviewedDate: today,
      lapseCount: existing.lapseCount + 1,
    };
  }

  return nextQueue;
}

/**
 * Wendet das Ergebnis einer Wiederholungs-Session auf die 1/3/7-Queue an.
 * Stufe 2 + richtige Antwort entfernt die Frage als gefestigt aus der Liste.
 */
export function applyReviewResultToQueue(
  queue: readonly ReviewQueueItem[],
  result: ReviewResult,
): ReviewQueueItem[] {
  parseLocalDate(result.completedDate);

  const itemsById = new Map<string, ReviewQueueItem>();
  const orderedIds: string[] = [];

  for (const item of queue) {
    if (!itemsById.has(item.questionId)) {
      orderedIds.push(item.questionId);
      itemsById.set(item.questionId, { ...item });
    }
  }

  for (const entry of result.results) {
    const current = itemsById.get(entry.questionId);
    if (!current) {
      continue;
    }

    if (!entry.isCorrect) {
      itemsById.set(entry.questionId, {
        ...current,
        stage: 0,
        dueDate: addLocalDays(result.completedDate, REVIEW_INTERVAL_DAYS[0]),
        lastReviewedDate: result.completedDate,
        lapseCount: current.lapseCount + 1,
      });
      continue;
    }

    if (current.stage === 0) {
      itemsById.set(entry.questionId, {
        ...current,
        stage: 1,
        dueDate: addLocalDays(result.completedDate, REVIEW_INTERVAL_DAYS[1]),
        lastReviewedDate: result.completedDate,
      });
      continue;
    }

    if (current.stage === 1) {
      itemsById.set(entry.questionId, {
        ...current,
        stage: 2,
        dueDate: addLocalDays(result.completedDate, REVIEW_INTERVAL_DAYS[2]),
        lastReviewedDate: result.completedDate,
      });
      continue;
    }

    itemsById.delete(entry.questionId);
  }

  const nextQueue: ReviewQueueItem[] = [];
  for (const questionId of orderedIds) {
    const item = itemsById.get(questionId);
    if (item) {
      nextQueue.push(item);
    }
  }

  return nextQueue;
}

export interface UpcomingReviewSummary {
  nextDueDate: LocalDateString;
  daysUntil: number;
  countAtNextDate: number;
  totalScheduled: number;
}

/**
 * Liefert alle am angegebenen Tag fälligen (oder überfälligen) Wiederholungen,
 * sortiert nach Fälligkeitsdatum aufsteigend und anschließend nach Stufe.
 */
export function getDueReviewItems(
  queue: readonly ReviewQueueItem[],
  today: LocalDateString,
): ReviewQueueItem[] {
  parseLocalDate(today);

  return queue
    .filter((item) => diffLocalDays(item.dueDate, today) >= 0)
    .map((item) => ({ ...item }))
    .sort((a, b) => {
      const dateOrder = diffLocalDays(b.dueDate, a.dueDate);
      if (dateOrder !== 0) {
        return dateOrder;
      }
      if (a.stage !== b.stage) {
        return a.stage - b.stage;
      }
      return a.questionId.localeCompare(b.questionId);
    });
}

/**
 * Ermittelt den frühesten zukünftigen Wiederholungstermin (DST-sicher).
 * Liefert null, wenn keine zukünftigen Einträge geplant sind.
 */
export function getNextUpcomingReviewSummary(
  queue: readonly ReviewQueueItem[],
  today: LocalDateString,
): UpcomingReviewSummary | null {
  parseLocalDate(today);

  let nextDueDate: LocalDateString | null = null;
  let daysUntil = Number.POSITIVE_INFINITY;
  let countAtNextDate = 0;
  let totalScheduled = 0;

  for (const item of queue) {
    const diff = diffLocalDays(today, item.dueDate);
    if (diff <= 0) {
      continue;
    }

    totalScheduled += 1;

    if (diff < daysUntil) {
      daysUntil = diff;
      nextDueDate = item.dueDate;
      countAtNextDate = 1;
    } else if (diff === daysUntil) {
      countAtNextDate += 1;
    }
  }

  if (nextDueDate === null) {
    return null;
  }

  return {
    nextDueDate,
    daysUntil,
    countAtNextDate,
    totalScheduled,
  };
}
