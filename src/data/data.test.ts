import { describe, expect, it } from 'vitest';
import type { EpochId, QuestionType } from '../types/domain.ts';
import {
  assertValidHistoricalYear,
  yearToAstronomical,
} from '../utils/yearMath.ts';
import {
  ARTIFACTS,
  CIVILIZATIONS,
  EPOCHS,
  LESSONS,
  getAllQuestions,
  getCivilizationById,
  getEpochById,
  getLessonById,
  getLessonsForCivilization,
  getQuestionById,
} from './index.ts';
import { CAESAR_RUBIKON_LESSON } from './lessons/caesarRubikon.ts';
import { KARL_DER_GROSSE_LESSON } from './lessons/karlDerGrosse.ts';

const ALL_EPOCH_IDS: readonly EpochId[] = [
  'fruehgeschichte',
  'antike',
  'mittelalter',
  'fruehe_neuzeit',
  'jh19',
  'jh20',
];

const ALL_QUESTION_TYPES: readonly QuestionType[] = [
  'multiple_choice',
  'fact_or_myth',
  'timeline_order',
  'year_slider',
  'cause_effect',
];

function collectUncertaintyText(
  items: ReadonlyArray<{
    uncertainty?: { summary: string; details?: string };
  }>,
): string {
  return items
    .map((item) =>
      item.uncertainty
        ? `${item.uncertainty.summary} ${item.uncertainty.details ?? ''}`
        : '',
    )
    .join(' ');
}

describe('src/data — Epochen, Völker, Lektionen und Artefakte', () => {
  it('enthält alle 6 Epochen in chronologischer Ordnung ohne Jahr 0', () => {
    expect(EPOCHS).toHaveLength(6);
    expect(EPOCHS.map((epoch) => epoch.id)).toEqual(ALL_EPOCH_IDS);
    expect(EPOCHS.map((epoch) => epoch.order)).toEqual([1, 2, 3, 4, 5, 6]);

    for (let i = 0; i < EPOCHS.length; i += 1) {
      const epoch = EPOCHS[i];
      expect(() => assertValidHistoricalYear(epoch.startYear)).not.toThrow();
      if (epoch.endYear !== undefined) {
        expect(() => assertValidHistoricalYear(epoch.endYear!)).not.toThrow();
        expect(yearToAstronomical(epoch.startYear)).toBeLessThan(
          yearToAstronomical(epoch.endYear),
        );
      }
      if (i > 0) {
        expect(yearToAstronomical(epoch.startYear)).toBeGreaterThanOrEqual(
          yearToAstronomical(EPOCHS[i - 1].startYear),
        );
      }
    }
  });

  it('enthält die 2 Völker mit gültiger Epoche und verknüpften Lektionen', () => {
    expect(CIVILIZATIONS).toHaveLength(2);
    expect(CIVILIZATIONS.map((civ) => civ.id)).toEqual([
      'rom_republik',
      'frankenreich',
    ]);

    for (const civ of CIVILIZATIONS) {
      expect(getEpochById(civ.epochId)).toBeDefined();
      expect(civ.lessonIds.length).toBeGreaterThan(0);
      for (const lessonId of civ.lessonIds) {
        const lesson = getLessonById(lessonId);
        expect(lesson).toBeDefined();
        expect(lesson?.civilizationId).toBe(civ.id);
        expect(lesson?.epochId).toBe(civ.epochId);
        expect(lesson?.themeId).toBe(civ.themeId);
      }
    }
  });

  it('liefert beide Lektionen mit je 4 Briefing-Karten, 5 Fragetypen und gültigen Quellen', () => {
    expect(LESSONS).toEqual([CAESAR_RUBIKON_LESSON, KARL_DER_GROSSE_LESSON]);

    for (const lesson of LESSONS) {
      expect(lesson.briefingCards).toHaveLength(4);
      expect(lesson.questions).toHaveLength(5);
      expect(lesson.sources.length).toBeGreaterThanOrEqual(2);
      expect(lesson.historicalFigure).toBeDefined();

      const sourceIds = new Set(lesson.sources.map((src) => src.id));
      expect(sourceIds.size).toBe(lesson.sources.length);

      const cardIds = new Set<string>();
      for (const card of lesson.briefingCards) {
        expect(cardIds.has(card.id)).toBe(false);
        cardIds.add(card.id);
        expect(card.title.trim().length).toBeGreaterThan(0);
        expect(card.body.trim().length).toBeGreaterThan(0);
        expect(card.yearLabel?.trim().length ?? 0).toBeGreaterThan(0);
        expect(card.keyTakeaway?.trim().length ?? 0).toBeGreaterThan(0);
        expect(card.sourceIds.length).toBeGreaterThan(0);
        for (const sourceId of card.sourceIds) {
          expect(sourceIds.has(sourceId)).toBe(true);
        }
        if (card.uncertainty?.sourceIds) {
          for (const sourceId of card.uncertainty.sourceIds) {
            expect(sourceIds.has(sourceId)).toBe(true);
          }
        }
      }

      const typesSeen = new Set<QuestionType>();
      const questionIds = new Set<string>();

      for (const question of lesson.questions) {
        expect(question.lessonId).toBe(lesson.id);
        expect(questionIds.has(question.id)).toBe(false);
        questionIds.add(question.id);
        expect(typesSeen.has(question.type)).toBe(false);
        typesSeen.add(question.type);
        expect(question.sourceIds.length).toBeGreaterThan(0);
        for (const sourceId of question.sourceIds) {
          expect(sourceIds.has(sourceId)).toBe(true);
        }
        if (question.uncertainty?.sourceIds) {
          for (const sourceId of question.uncertainty.sourceIds) {
            expect(sourceIds.has(sourceId)).toBe(true);
          }
        }

        if (question.type === 'multiple_choice') {
          expect(question.options.length).toBeGreaterThanOrEqual(3);
          const optionIds = new Set(question.options.map((opt) => opt.id));
          expect(optionIds.size).toBe(question.options.length);
          expect(optionIds.has(question.correctOptionId)).toBe(true);
        }

        if (question.type === 'timeline_order') {
          expect(question.items.length).toBeGreaterThanOrEqual(3);
          expect(question.correctOrderIds).toHaveLength(question.items.length);
          const itemMap = new Map(
            question.items.map((item) => [item.id, item]),
          );
          expect(itemMap.size).toBe(question.items.length);

          for (const item of question.items) {
            expect(() => assertValidHistoricalYear(item.year)).not.toThrow();
          }

          const orderedYears = question.correctOrderIds.map((id) => {
            const item = itemMap.get(id);
            expect(item).toBeDefined();
            return yearToAstronomical(item!.year);
          });
          for (let i = 1; i < orderedYears.length; i += 1) {
            expect(orderedYears[i]).toBeGreaterThan(orderedYears[i - 1]);
          }
          expect(question.items.map((item) => item.id)).not.toEqual(
            question.correctOrderIds,
          );
        }

        if (question.type === 'year_slider') {
          expect(() => assertValidHistoricalYear(question.minYear)).not.toThrow();
          expect(() => assertValidHistoricalYear(question.maxYear)).not.toThrow();
          expect(() =>
            assertValidHistoricalYear(question.correctYear),
          ).not.toThrow();
          expect(yearToAstronomical(question.minYear)).toBeLessThan(
            yearToAstronomical(question.correctYear),
          );
          expect(yearToAstronomical(question.correctYear)).toBeLessThan(
            yearToAstronomical(question.maxYear),
          );
          expect(question.exactTolerance).toBeGreaterThan(0);
          expect(question.partialTolerance).toBeGreaterThan(
            question.exactTolerance,
          );
          expect(question.step).toBe(1);
        }

        if (question.type === 'cause_effect') {
          expect(question.pairs.length).toBeGreaterThanOrEqual(3);
          expect(question.pairs.length).toBeLessThanOrEqual(4);
          const pairIds = new Set(question.pairs.map((pair) => pair.id));
          expect(pairIds.size).toBe(question.pairs.length);
        }
      }

      expect([...typesSeen].sort()).toEqual([...ALL_QUESTION_TYPES].sort());
    }
  });

  it('erfüllt alle Pflichtquellen, Slider-Grenzen und Unsicherheits-Vermerke für Caesar', () => {
    expect(CAESAR_RUBIKON_LESSON.sources.map((src) => src.id)).toEqual(
      expect.arrayContaining([
        'src-caesar-sueton',
        'src-caesar-plutarch',
        'src-caesar-bc',
      ]),
    );

    const slider = CAESAR_RUBIKON_LESSON.questions.find(
      (q) => q.type === 'year_slider',
    );
    expect(slider).toMatchObject({
      type: 'year_slider',
      minYear: -100,
      maxYear: 50,
      correctYear: -49,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
    });

    const uncertaintyText = collectUncertaintyText([
      ...CAESAR_RUBIKON_LESSON.briefingCards,
      ...CAESAR_RUBIKON_LESSON.questions,
    ]);
    expect(uncertaintyText).toContain('1933');
    expect(uncertaintyText).toContain('Fiumicino');
    expect(uncertaintyText).toContain('Rubicone');
    expect(uncertaintyText).toContain('Bellum Civile');
    expect(uncertaintyText).toContain('Menander');
    expect(uncertaintyText).toContain('vor-julianische');
    expect(uncertaintyText).toContain('50 v. Chr.');
  });

  it('erfüllt alle Pflichtquellen, Slider-Grenzen und Unsicherheits-Vermerke für Karl', () => {
    expect(KARL_DER_GROSSE_LESSON.sources.map((src) => src.id)).toEqual(
      expect.arrayContaining([
        'src-karl-einhard',
        'src-karl-frankfurt',
        'src-karl-arf',
      ]),
    );

    const slider = KARL_DER_GROSSE_LESSON.questions.find(
      (q) => q.type === 'year_slider',
    );
    expect(slider).toMatchObject({
      type: 'year_slider',
      minYear: 740,
      maxYear: 850,
      correctYear: 800,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
    });

    const uncertaintyText = collectUncertaintyText([
      ...KARL_DER_GROSSE_LESSON.briefingCards,
      ...KARL_DER_GROSSE_LESSON.questions,
    ]);
    expect(uncertaintyText).toContain('747');
    expect(uncertaintyText).toContain('748');
    expect(uncertaintyText).toContain('Kap. 4');
    expect(uncertaintyText).toContain('Bescheidenheitstopos');
    expect(uncertaintyText).toContain('Inszenierung');
    expect(uncertaintyText).toContain('Wachstafeln');
    expect(uncertaintyText).toContain('Lesen');
    expect(uncertaintyText).toContain('4.500');
  });

  it('validiert beide Artefakte inklusive Katalogverweisen, Quellen und Unsicherheiten', () => {
    expect(ARTIFACTS).toHaveLength(2);

    for (const artifact of ARTIFACTS) {
      expect(getEpochById(artifact.epochId)).toBeDefined();
      if (artifact.civilizationId) {
        expect(getCivilizationById(artifact.civilizationId)).toBeDefined();
      }
      if (artifact.lessonId) {
        expect(getLessonById(artifact.lessonId)).toBeDefined();
      }
      if (artifact.year !== undefined) {
        expect(() => assertValidHistoricalYear(artifact.year!)).not.toThrow();
      }
      expect(artifact.material).toBe('Silber');
      expect(artifact.uncertainty).toBeDefined();
      expect(artifact.sources.length).toBeGreaterThanOrEqual(2);

      const sourceIds = new Set(artifact.sources.map((src) => src.id));
      for (const sourceId of artifact.uncertainty?.sourceIds ?? []) {
        expect(sourceIds.has(sourceId)).toBe(true);
      }
    }

    const caesarCoin = ARTIFACTS.find((a) => a.id === 'art-elefanten-denar');
    expect(caesarCoin?.catalogRef).toBe('RRC 443/1');
    expect(caesarCoin?.year).toBe(-49);
    expect(caesarCoin?.uncertainty?.details).toContain('Schlange');
    expect(caesarCoin?.uncertainty?.details).toContain('Drache');
    expect(caesarCoin?.uncertainty?.details).toContain('Carnyx');

    const karlCoin = ARTIFACTS.find((a) => a.id === 'art-silberdenar-karl');
    expect(karlCoin?.year).toBe(794);
    expect(karlCoin?.uncertainty?.details).toContain('408 g');
    expect(karlCoin?.sources.some((s) => s.title.includes('Capitulare Francofurtense'))).toBe(true);
    expect(karlCoin?.sources.some((s) => s.title.includes('Medieval European Coinage'))).toBe(true);
    expect(karlCoin?.sources.some((s) => s.title.includes('Carolingian Coinage'))).toBe(true);
  });

  it('liefert konsistente Ergebnisse aus allen Helper-Funktionen', () => {
    expect(getEpochById('antike')?.name).toBe('Antike');
    expect(getCivilizationById('rom_republik')?.name).toBe('Römische Republik');
    expect(getCivilizationById('unbekannt')).toBeUndefined();

    expect(getLessonById('caesar-rubikon')).toBe(CAESAR_RUBIKON_LESSON);
    expect(getLessonById('unbekannt')).toBeUndefined();

    expect(getLessonsForCivilization('rom_republik')).toEqual([
      CAESAR_RUBIKON_LESSON,
    ]);
    expect(getLessonsForCivilization('frankenreich')).toEqual([
      KARL_DER_GROSSE_LESSON,
    ]);
    expect(getLessonsForCivilization('unbekannt')).toEqual([]);

    const allQuestions = getAllQuestions();
    expect(allQuestions).toHaveLength(10);

    const caesarSlider = getQuestionById('caesar-q-4');
    expect(caesarSlider?.lesson).toBe(CAESAR_RUBIKON_LESSON);
    expect(caesarSlider?.question.type).toBe('year_slider');

    const karlCause = getQuestionById('karl-q-5');
    expect(karlCause?.lesson).toBe(KARL_DER_GROSSE_LESSON);
    expect(karlCause?.question.type).toBe('cause_effect');

    expect(getQuestionById('gibt-es-nicht')).toBeUndefined();
  });
});
