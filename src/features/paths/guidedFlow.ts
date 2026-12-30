import { deterministicShuffle } from '../lesson/deterministicOrder.ts';
import type {
  BriefingCard,
  Lesson,
  PathDilemmaScene,
  Question,
  TopicPath,
} from '../../types/index.ts';

export type GuidedBeat =
  | {
      kind: 'impulse';
      beatKey: string;
      card: BriefingCard;
      cardIndex: number;
      totalCards: number;
    }
  | {
      kind: 'question';
      beatKey: string;
      question: Question;
      questionIndex: number;
      totalQuestions: number;
      isRetry: boolean;
    }
  | {
      kind: 'dilemma';
      beatKey: string;
      dilemma: PathDilemmaScene;
    };

export interface BossMixItem {
  question: Question;
  lessonId: string;
  lessonTitle: string;
  sources: Lesson['sources'];
}

/**
 * Verwebt für JEDE Lektion (bestehend oder neu) die Briefing-Karten und Fragen
 * automatisch im Rhythmus „Zeigen → sofort selber machen“ plus optionaler
 * Entscheidungsszene („Was hättest du getan?“).
 */
export function buildGuidedBeats(
  lesson: Lesson,
  dilemma?: PathDilemmaScene,
): GuidedBeat[] {
  const beats: GuidedBeat[] = [];
  const cards = lesson.briefingCards;
  const questions = lesson.questions;

  if (cards.length === 0) {
    questions.forEach((question, index) => {
      beats.push({
        kind: 'question',
        beatKey: `q:${question.id}:0`,
        question,
        questionIndex: index,
        totalQuestions: questions.length,
        isRetry: false,
      });
    });
  } else {
    const baseCount = Math.floor(questions.length / cards.length);
    const remainder = questions.length % cards.length;
    let cursor = 0;

    cards.forEach((card, cardIndex) => {
      beats.push({
        kind: 'impulse',
        beatKey: `imp:${card.id}`,
        card,
        cardIndex,
        totalCards: cards.length,
      });

      // Verteile Restfragen auf die hinteren Impulse (z. B. 9 Fragen / 4 Karten => 2, 2, 2, 3).
      const share = baseCount + (cardIndex >= cards.length - remainder ? 1 : 0);
      for (let slot = 0; slot < share && cursor < questions.length; slot += 1) {
        const question = questions[cursor];
        beats.push({
          kind: 'question',
          beatKey: `q:${question.id}:0`,
          question,
          questionIndex: cursor,
          totalQuestions: questions.length,
          isRetry: false,
        });
        cursor += 1;
      }
    });

    while (cursor < questions.length) {
      const question = questions[cursor];
      beats.push({
        kind: 'question',
        beatKey: `q:${question.id}:0`,
        question,
        questionIndex: cursor,
        totalQuestions: questions.length,
        isRetry: false,
      });
      cursor += 1;
    }
  }

  if (dilemma) {
    beats.push({
      kind: 'dilemma',
      beatKey: `dilemma:${dilemma.id}`,
      dilemma,
    });
  }

  return beats;
}

/**
 * Stellt den Kapitel-Boss-Mix deterministisch und abwechslungsreich aus allen
 * Stationen eines Themen-Pfads zusammen (möglichst viele Fragetypen & Stationen,
 * keine neuen Textkarten).
 */
export function selectBossMixQuestions(
  path: TopicPath,
  lessonsById: ReadonlyMap<string, Lesson>,
): BossMixItem[] {
  const targetCount = Math.max(1, path.bossMixQuestionCount);
  const poolsByStation: BossMixItem[][] = [];

  for (const station of path.stations) {
    const lesson = lessonsById.get(station.lessonId);
    if (!lesson || lesson.questions.length === 0) {
      continue;
    }
    const shuffled = deterministicShuffle(
      lesson.questions,
      `boss:${path.id}:${lesson.id}`,
      (question) => question.id,
    );
    poolsByStation.push(
      shuffled.map((question) => ({
        question,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        sources: lesson.sources,
      })),
    );
  }

  const selected: BossMixItem[] = [];
  const usedQuestionIds = new Set<string>();
  const usedTypes = new Set<string>();

  // Runde 1: bevorzugt aus jeder Station eine Aufgabe eines noch nicht genutzten Typs.
  for (const pool of poolsByStation) {
    if (selected.length >= targetCount) {
      break;
    }
    const freshTypePick = pool.find(
      (item) =>
        !usedQuestionIds.has(item.question.id) &&
        !usedTypes.has(item.question.type),
    );
    const pick =
      freshTypePick ??
      pool.find((item) => !usedQuestionIds.has(item.question.id));
    if (pick) {
      selected.push(pick);
      usedQuestionIds.add(pick.question.id);
      usedTypes.add(pick.question.type);
    }
  }

  // Weitere Runden: reihum auffüllen, wieder möglichst mit Typenvielfalt.
  let progress = true;
  while (selected.length < targetCount && progress) {
    progress = false;
    for (const pool of poolsByStation) {
      if (selected.length >= targetCount) {
        break;
      }
      const remaining = pool.filter(
        (item) => !usedQuestionIds.has(item.question.id),
      );
      if (remaining.length === 0) {
        continue;
      }
      const pick =
        remaining.find((item) => !usedTypes.has(item.question.type)) ??
        remaining[0];
      selected.push(pick);
      usedQuestionIds.add(pick.question.id);
      usedTypes.add(pick.question.type);
      progress = true;
    }
  }

  return selected;
}
