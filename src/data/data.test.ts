import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { EPOCH_VISUALS } from '../styles/epochVisuals.ts';
import type {
  EpochId,
  ImageAttribution,
  QuestionType,
  ThemeId,
} from '../types/domain.ts';
import {
  assertValidHistoricalYear,
  yearToAstronomical,
} from '../utils/yearMath.ts';
import {
  ARTIFACTS,
  CIVILIZATIONS,
  EPOCHS,
  LESSONS,
  collectImageCredits,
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

const ALL_THEME_IDS: readonly ThemeId[] = [
  'rom',
  'aegypten',
  'mittelalter',
  'neuzeit',
  'moderne',
];

const ALL_QUESTION_TYPES: readonly QuestionType[] = [
  'multiple_choice',
  'fact_or_myth',
  'timeline_order',
  'year_slider',
  'cause_effect',
  'image_choice',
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

function assertLocalImageExists(imageSrc: string): void {
  expect(imageSrc.startsWith('/')).toBe(false);
  expect(imageSrc).not.toMatch(/^https?:\/\//i);
  const fullPath = resolve(process.cwd(), 'public', imageSrc);
  expect(existsSync(fullPath), `Bild fehlt: ${imageSrc}`).toBe(true);
  const size = statSync(fullPath).size;
  expect(size, `Bild leer: ${imageSrc}`).toBeGreaterThan(0);
  expect(size, `Bild zu groß (> 200 KB): ${imageSrc}`).toBeLessThan(200_000);
}

function assertLocalMediaExists(
  relPath: string,
  maxBytes: number,
  expectedExt: string,
): void {
  expect(relPath.startsWith('/')).toBe(false);
  expect(relPath).not.toMatch(/^https?:\/\//i);
  expect(relPath.toLowerCase().endsWith(expectedExt)).toBe(true);
  const fullPath = resolve(process.cwd(), 'public', relPath);
  expect(existsSync(fullPath), `Mediendatei fehlt: ${relPath}`).toBe(true);
  const size = statSync(fullPath).size;
  expect(size, `Mediendatei leer: ${relPath}`).toBeGreaterThan(0);
  expect(
    size,
    `Mediendatei zu groß (> ${maxBytes} Bytes): ${relPath} (${size})`,
  ).toBeLessThan(maxBytes);
}

function assertValidAttribution(attribution: ImageAttribution | undefined): void {
  expect(attribution).toBeDefined();
  expect(attribution?.credit.trim().length ?? 0).toBeGreaterThan(0);
  expect(attribution?.license.trim().length ?? 0).toBeGreaterThan(0);
  expect(attribution?.sourceUrl).toMatch(/^https:\/\//);
}

describe('src/data — Chronos 2.0 Epochen, Völker, 15 Lektionen, 12 Artefakte & Bilder', () => {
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

  it('enthält 12 Völker über alle 6 Epochen mit konsistenten Lektionsverknüpfungen', () => {
    expect(CIVILIZATIONS).toHaveLength(12);
    const seenCivIds = new Set<string>();
    const coveredEpochs = new Set<EpochId>();

    for (const civ of CIVILIZATIONS) {
      expect(seenCivIds.has(civ.id)).toBe(false);
      seenCivIds.add(civ.id);
      expect(getEpochById(civ.epochId)).toBeDefined();
      coveredEpochs.add(civ.epochId);
      expect(civ.lessonIds.length).toBeGreaterThan(0);

      for (const lessonId of civ.lessonIds) {
        const lesson = getLessonById(lessonId);
        expect(lesson).toBeDefined();
        expect(lesson?.civilizationId).toBe(civ.id);
        expect(lesson?.epochId).toBe(civ.epochId);
        expect(lesson?.themeId).toBe(civ.themeId);
      }
    }

    expect([...coveredEpochs].sort()).toEqual([...ALL_EPOCH_IDS].sort());
  });

  it('deckt alle 6 Epochen, alle 5 Themes, >= 12 Lektionen, >= 100 Fragen und >= 20 Bildfragen ab', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(12);
    expect(LESSONS).toHaveLength(15);

    const epochsSeen = new Set<EpochId>();
    const themesSeen = new Set<ThemeId>();
    const allQuestionIds = new Set<string>();
    const lessonIds = new Set<string>();
    let totalQuestions = 0;
    let totalImageChoice = 0;
    let factCount = 0;
    let mythCount = 0;

    for (const lesson of LESSONS) {
      expect(lessonIds.has(lesson.id)).toBe(false);
      lessonIds.add(lesson.id);
      epochsSeen.add(lesson.epochId);
      themesSeen.add(lesson.themeId);

      expect(lesson.briefingCards).toHaveLength(4);
      expect(lesson.questions.length).toBeGreaterThanOrEqual(7);
      expect(lesson.sources.length).toBeGreaterThanOrEqual(2);
      expect(lesson.historicalFigure).toBeDefined();

      expect(lesson.imageSrc).toBeDefined();
      expect(lesson.imageAlt?.trim().length ?? 0).toBeGreaterThan(0);
      assertLocalImageExists(lesson.imageSrc!);
      assertValidAttribution(lesson.imageAttribution);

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
        for (const sourceId of card.uncertainty?.sourceIds ?? []) {
          expect(sourceIds.has(sourceId)).toBe(true);
        }
      }

      const typesSeen = new Set<QuestionType>();
      for (const question of lesson.questions) {
        totalQuestions += 1;
        expect(question.lessonId).toBe(lesson.id);
        expect(allQuestionIds.has(question.id)).toBe(false);
        allQuestionIds.add(question.id);
        typesSeen.add(question.type);
        expect(question.sourceIds.length).toBeGreaterThan(0);
        for (const sourceId of question.sourceIds) {
          expect(sourceIds.has(sourceId)).toBe(true);
        }
        for (const sourceId of question.uncertainty?.sourceIds ?? []) {
          expect(sourceIds.has(sourceId)).toBe(true);
        }

        if (question.type === 'multiple_choice' || question.type === 'image_choice') {
          expect(question.options.length).toBeGreaterThanOrEqual(3);
          const optionIds = new Set(question.options.map((opt) => opt.id));
          expect(optionIds.size).toBe(question.options.length);
          expect(optionIds.has(question.correctOptionId)).toBe(true);
        }

        if (question.type === 'fact_or_myth') {
          if (question.isFact) {
            factCount += 1;
          } else {
            mythCount += 1;
          }
        }

        if (question.type === 'image_choice') {
          totalImageChoice += 1;
          expect(question.imageAlt.trim().length).toBeGreaterThan(0);
          assertLocalImageExists(question.imageSrc);
          assertValidAttribution(question.imageAttribution);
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

    expect([...epochsSeen].sort()).toEqual([...ALL_EPOCH_IDS].sort());
    expect([...themesSeen].sort()).toEqual([...ALL_THEME_IDS].sort());
    expect(totalQuestions).toBeGreaterThanOrEqual(100);
    expect(totalQuestions).toBe(106);
    expect(totalImageChoice).toBe(30);
    expect(factCount).toBeGreaterThanOrEqual(5);
    expect(mythCount).toBeGreaterThanOrEqual(5);
    expect(factCount).toBe(7);
    expect(mythCount).toBe(8);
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

  it('validiert alle 12 Artefakte inklusive lokaler Bilder, Lizenzen, Quellen und Unsicherheiten', () => {
    expect(ARTIFACTS).toHaveLength(12);
    const coveredEpochs = new Set<EpochId>();

    for (const artifact of ARTIFACTS) {
      expect(getEpochById(artifact.epochId)).toBeDefined();
      coveredEpochs.add(artifact.epochId);
      if (artifact.civilizationId) {
        expect(getCivilizationById(artifact.civilizationId)).toBeDefined();
      }
      if (artifact.lessonId) {
        expect(getLessonById(artifact.lessonId)).toBeDefined();
      }
      if (artifact.year !== undefined) {
        expect(() => assertValidHistoricalYear(artifact.year!)).not.toThrow();
        const epoch = getEpochById(artifact.epochId)!;
        expect(yearToAstronomical(artifact.year)).toBeGreaterThanOrEqual(
          yearToAstronomical(epoch.startYear),
        );
        if (epoch.endYear !== undefined) {
          expect(yearToAstronomical(artifact.year)).toBeLessThanOrEqual(
            yearToAstronomical(epoch.endYear),
          );
        }
      }
      expect(artifact.imageSrc).toBeDefined();
      expect(artifact.imageAlt?.trim().length ?? 0).toBeGreaterThan(0);
      assertLocalImageExists(artifact.imageSrc!);
      assertValidAttribution(artifact.imageAttribution);

      expect(artifact.uncertainty).toBeDefined();
      expect(artifact.sources.length).toBeGreaterThanOrEqual(2);

      const sourceIds = new Set(artifact.sources.map((src) => src.id));
      for (const sourceId of artifact.uncertainty?.sourceIds ?? []) {
        expect(sourceIds.has(sourceId)).toBe(true);
      }
    }

    expect([...coveredEpochs].sort()).toEqual([...ALL_EPOCH_IDS].sort());

    const caesarCoin = ARTIFACTS.find((a) => a.id === 'art-elefanten-denar');
    expect(caesarCoin?.material).toBe('Silber');
    expect(caesarCoin?.catalogRef).toBe('RRC 443/1');
    expect(caesarCoin?.year).toBe(-49);
    expect(caesarCoin?.uncertainty?.details).toContain('Schlange');
    expect(caesarCoin?.uncertainty?.details).toContain('Drache');
    expect(caesarCoin?.uncertainty?.details).toContain('Carnyx');

    const karlCoin = ARTIFACTS.find((a) => a.id === 'art-silberdenar-karl');
    expect(karlCoin?.material).toBe('Silber');
    expect(karlCoin?.year).toBe(794);
    expect(karlCoin?.uncertainty?.details).toContain('408 g');
    expect(
      karlCoin?.sources.some((s) =>
        s.title.includes('Capitulare Francofurtense'),
      ),
    ).toBe(true);
    expect(
      karlCoin?.sources.some((s) =>
        s.title.includes('Medieval European Coinage'),
      ),
    ).toBe(true);
    expect(
      karlCoin?.sources.some((s) => s.title.includes('Carolingian Coinage')),
    ).toBe(true);
  });

  it('liefert konsistente Helper-Ergebnisse und sammelt alle 30 Bildnachweise ohne Duplikate', () => {
    expect(getEpochById('antike')?.name).toBe('Antike');
    expect(getCivilizationById('rom_republik')?.name).toBe('Römische Republik');
    expect(getCivilizationById('unbekannt')).toBeUndefined();

    expect(getLessonById('caesar-rubikon')).toBe(CAESAR_RUBIKON_LESSON);
    expect(getLessonById('unbekannt')).toBeUndefined();

    expect(getLessonsForCivilization('rom_republik').map((l) => l.id)).toEqual([
      'caesar-rubikon',
      'pompeji-vesuv',
    ]);
    expect(getLessonsForCivilization('frankenreich')).toEqual([
      KARL_DER_GROSSE_LESSON,
    ]);
    expect(getLessonsForCivilization('unbekannt')).toEqual([]);

    expect(getAllQuestions()).toHaveLength(106);

    const caesarSlider = getQuestionById('caesar-q-4');
    expect(caesarSlider?.lesson).toBe(CAESAR_RUBIKON_LESSON);
    expect(caesarSlider?.question.type).toBe('year_slider');

    const karlCause = getQuestionById('karl-q-5');
    expect(karlCause?.lesson).toBe(KARL_DER_GROSSE_LESSON);
    expect(karlCause?.question.type).toBe('cause_effect');

    expect(getQuestionById('gibt-es-nicht')).toBeUndefined();

    const credits = collectImageCredits(LESSONS, ARTIFACTS);
    expect(credits).toHaveLength(30);
    for (const entry of credits) {
      expect(entry.credit.trim().length).toBeGreaterThan(0);
      expect(entry.license.trim().length).toBeGreaterThan(0);
      expect(entry.sourceUrl).toMatch(/^https:\/\//);
    }
  });

  it('verifiziert alle lokalen ElevenLabs-Audios (90), UI-SFX, Texturen, Szenen und Videos', () => {
    const audioPaths: string[] = [];
    for (const epoch of EPOCHS) {
      expect(epoch.audioSrc).toBeDefined();
      audioPaths.push(epoch.audioSrc!);
    }
    for (const lesson of LESSONS) {
      for (const card of lesson.briefingCards) {
        expect(card.audioSrc, `Audio fehlt für Karte ${card.id}`).toBeDefined();
        audioPaths.push(card.audioSrc!);
      }
    }
    for (const artifact of ARTIFACTS) {
      expect(
        artifact.audioSrc,
        `Audio fehlt für Artefakt ${artifact.id}`,
      ).toBeDefined();
      audioPaths.push(artifact.audioSrc!);
    }
    for (const civ of CIVILIZATIONS) {
      expect(civ.audioSrc, `Audio fehlt für Volk ${civ.id}`).toBeDefined();
      audioPaths.push(civ.audioSrc!);
    }

    expect(audioPaths).toHaveLength(90);
    for (const relPath of audioPaths) {
      assertLocalMediaExists(relPath, 1_500_000, '.mp3');
    }

    const sfxPaths = [
      'audio/sfx-correct.mp3',
      'audio/sfx-wrong.mp3',
      'audio/sfx-lesson-complete.mp3',
    ];
    for (const sfxPath of sfxPaths) {
      assertLocalMediaExists(sfxPath, 200_000, '.mp3');
    }

    for (const epochId of ALL_EPOCH_IDS) {
      assertLocalMediaExists(
        EPOCH_VISUALS[epochId].motifPath,
        200_000,
        '.webp',
      );
      assertLocalMediaExists(
        EPOCH_VISUALS[epochId].texturePath,
        100_000,
        '.webp',
      );
    }

    for (const scenePath of [
      'images/scenes/scene-onboarding.webp',
      'images/scenes/scene-museum.webp',
      'images/scenes/scene-reading-room.webp',
    ]) {
      assertLocalMediaExists(scenePath, 200_000, '.webp');
    }

    assertLocalMediaExists('media/hero-astrolabe.mp4', 600_000, '.mp4');
    assertLocalMediaExists(
      'images/hero-astrolabe-poster.webp',
      120_000,
      '.webp',
    );
    assertLocalMediaExists('media/chronos-intro.mp4', 3_500_000, '.mp4');
    assertLocalMediaExists(
      'images/chronos-intro-poster.webp',
      150_000,
      '.webp',
    );
  });
});
