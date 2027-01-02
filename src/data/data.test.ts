import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getShuffledChoiceOptions } from '../features/lesson/deterministicOrder.ts';
import { EPOCH_VISUALS } from '../styles/epochVisuals.ts';
import type {
  EpochId,
  ImageAttribution,
  Question,
  QuestionType,
  ThemeId,
} from '../types/domain.ts';
import {
  assertValidHistoricalYear,
  yearToAstronomical,
} from '../utils/yearMath.ts';
import {
  ALL_OVERVIEW_MEDIA_PACKS,
  ANTIKE_OVERVIEW_MEDIA,
  ARTIFACTS,
  CIVILIZATIONS,
  EPOCHS,
  LESSONS,
  TOPIC_PATHS,
  collectImageCredits,
  getAllQuestions,
  getCivilizationById,
  getEpochById,
  getLessonById,
  getLessonsForCivilization,
  getQuestionById,
  getTopicPathById,
} from './index.ts';
import { PATH_TAGS } from './taxonomyTags.ts';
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

const ALL_BASE_QUESTION_TYPES: readonly QuestionType[] = [
  'multiple_choice',
  'fact_or_myth',
  'timeline_order',
  'year_slider',
  'cause_effect',
  'image_choice',
];

function getQuestionFingerprint(question: Question): string {
  switch (question.type) {
    case 'fact_or_myth':
      return question.statement;
    case 'cause_effect':
      return question.pairs.map((p) => `${p.cause} ${p.effect}`).join(' ');
    case 'timeline_order':
      return `${question.prompt} ${question.items.map((i) => i.label).join(' ')}`;
    case 'cloze_chips':
      return `${question.segments.join(' ')} ${question.gaps
        .map((g) => g.correctChipId)
        .join(' ')}`;
    case 'two_bucket_sort':
      return `${question.buckets.map((b) => b.label).join(' ')} ${question.items
        .map((i) => i.text)
        .join(' ')}`;
    case 'pair_matching':
      return `${question.leftLabel} ${question.rightLabel} ${question.pairs
        .map((p) => `${p.left} ${p.right}`)
        .join(' ')}`;
    case 'odd_one_out':
      return `${question.prompt} ${question.options.map((o) => o.text).join(' ')}`;
    case 'quote_detective':
      return `${question.prompt} ${question.quote}`;
    default:
      return question.prompt;
  }
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(value: string): Set<string> {
  return new Set(
    normalizeText(value)
      .split(' ')
      .filter((word) => word.length > 2),
  );
}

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

describe('src/data — Chronos 2.0 Epochen, Völker, 23 Lektionen, 18 Artefakte & Bilder', () => {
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

  it('enthält 29 Völker über alle 6 Epochen mit konsistenten Lektionsverknüpfungen', () => {
    expect(CIVILIZATIONS).toHaveLength(29);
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

  it('deckt alle 6 Epochen, alle 5 Themes, 35 Lektionen, 312 Fragen und 52 Bildfragen ab', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(12);
    expect(LESSONS).toHaveLength(35);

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
      if (lesson.id !== 'italien-sprache-kultur') {
        expect(lesson.historicalFigure).toBeDefined();
      }
      expect(lesson.countries?.length ?? 0).toBeGreaterThan(0);
      expect(lesson.themes?.length ?? 0).toBeGreaterThan(0);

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

      const baseTypesSeen = new Set<QuestionType>();
      for (const question of lesson.questions) {
        totalQuestions += 1;
        expect(question.lessonId).toBe(lesson.id);
        expect(allQuestionIds.has(question.id)).toBe(false);
        allQuestionIds.add(question.id);
        if (ALL_BASE_QUESTION_TYPES.includes(question.type)) {
          baseTypesSeen.add(question.type);
        }
        expect(question.prompt.length, `Prompt zu lang: ${question.id}`).toBeLessThanOrEqual(220);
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
          for (const opt of question.options) {
            expect(
              opt.text.length,
              `Option zu lang (${question.id}/${opt.id}): ${opt.text.length}`,
            ).toBeLessThanOrEqual(200);
          }
        }

        if (question.type === 'cloze_chips') {
          expect(question.gaps.length).toBeGreaterThanOrEqual(1);
          expect(question.gaps.length).toBeLessThanOrEqual(2);
          expect(question.segments).toHaveLength(question.gaps.length + 1);
          expect(question.chips.length).toBeGreaterThanOrEqual(4);
          expect(question.chips.length).toBeLessThanOrEqual(6);
          expect(question.chips.length).toBeGreaterThanOrEqual(question.gaps.length + 2);
          const gapIds = new Set(question.gaps.map((g) => g.id));
          expect(gapIds.size).toBe(question.gaps.length);
          const chipIds = new Set(question.chips.map((c) => c.id));
          expect(chipIds.size).toBe(question.chips.length);
          const usedCorrect = new Set<string>();
          for (const chip of question.chips) {
            expect(chip.text.trim().length).toBeGreaterThan(0);
            expect(
              chip.text.length,
              `Chip zu lang (${question.id}/${chip.id})`,
            ).toBeLessThanOrEqual(42);
          }
          for (const gap of question.gaps) {
            expect(chipIds.has(gap.correctChipId)).toBe(true);
            expect(usedCorrect.has(gap.correctChipId)).toBe(false);
            usedCorrect.add(gap.correctChipId);
          }
        }

        if (question.type === 'two_bucket_sort') {
          expect(question.buckets).toHaveLength(2);
          const [b0, b1] = question.buckets;
          expect(b0.id).not.toBe(b1.id);
          expect(b0.label.trim().length).toBeGreaterThan(0);
          expect(b1.label.trim().length).toBeGreaterThan(0);
          expect(b0.label.length).toBeLessThanOrEqual(28);
          expect(b1.label.length).toBeLessThanOrEqual(28);
          expect(question.items.length).toBeGreaterThanOrEqual(4);
          expect(question.items.length).toBeLessThanOrEqual(6);
          const itemIds = new Set(question.items.map((item) => item.id));
          expect(itemIds.size).toBe(question.items.length);
          const counts = new Map<string, number>([
            [b0.id, 0],
            [b1.id, 0],
          ]);
          for (const item of question.items) {
            expect(counts.has(item.bucketId)).toBe(true);
            expect(item.text.trim().length).toBeGreaterThan(0);
            expect(
              item.text.length,
              `Sort-Karte zu lang (${question.id}/${item.id})`,
            ).toBeLessThanOrEqual(95);
            counts.set(item.bucketId, (counts.get(item.bucketId) ?? 0) + 1);
          }
          expect(counts.get(b0.id)).toBeGreaterThanOrEqual(1);
          expect(counts.get(b1.id)).toBeGreaterThanOrEqual(1);
        }

        if (question.type === 'pair_matching') {
          expect(question.leftLabel.trim().length).toBeGreaterThan(0);
          expect(question.rightLabel.trim().length).toBeGreaterThan(0);
          expect(question.leftLabel.length).toBeLessThanOrEqual(28);
          expect(question.rightLabel.length).toBeLessThanOrEqual(28);
          expect(question.pairs).toHaveLength(4);
          const pairIds = new Set(question.pairs.map((p) => p.id));
          const leftTexts = new Set(question.pairs.map((p) => normalizeText(p.left)));
          const rightTexts = new Set(question.pairs.map((p) => normalizeText(p.right)));
          expect(pairIds.size).toBe(4);
          expect(leftTexts.size).toBe(4);
          expect(rightTexts.size).toBe(4);
          for (const pair of question.pairs) {
            expect(pair.left.trim().length).toBeGreaterThan(0);
            expect(pair.right.trim().length).toBeGreaterThan(0);
            expect(pair.left.length, `Left zu lang (${question.id}/${pair.id})`).toBeLessThanOrEqual(64);
            expect(pair.right.length, `Right zu lang (${question.id}/${pair.id})`).toBeLessThanOrEqual(64);
          }
        }

        if (question.type === 'odd_one_out') {
          expect(question.options).toHaveLength(4);
          const optionIds = new Set(question.options.map((opt) => opt.id));
          expect(optionIds.size).toBe(4);
          expect(optionIds.has(question.oddOptionId)).toBe(true);
          if (question.categoryHint !== undefined) {
            expect(question.categoryHint.trim().length).toBeGreaterThan(0);
            expect(question.categoryHint.length).toBeLessThanOrEqual(80);
          }
          for (const opt of question.options) {
            expect(opt.text.trim().length).toBeGreaterThan(0);
            expect(
              opt.text.length,
              `Odd-One-Out-Option zu lang (${question.id}/${opt.id})`,
            ).toBeLessThanOrEqual(120);
          }
        }

        if (question.type === 'quote_detective') {
          expect(question.quote.trim().length).toBeGreaterThan(10);
          expect(
            question.quote.length,
            `Zitat zu lang (${question.id})`,
          ).toBeLessThanOrEqual(320);
          expect(question.options.length).toBeGreaterThanOrEqual(3);
          const optionIds = new Set(question.options.map((opt) => opt.id));
          expect(optionIds.size).toBe(question.options.length);
          expect(optionIds.has(question.correctOptionId)).toBe(true);
          for (const opt of question.options) {
            expect(opt.text.trim().length).toBeGreaterThan(0);
            expect(
              opt.text.length,
              `Zitat-Option zu lang (${question.id}/${opt.id})`,
            ).toBeLessThanOrEqual(180);
          }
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

      if (!lesson.id.startsWith('italien-') && lesson.id !== 'mittelalter-hanse') {
        expect([...baseTypesSeen].sort()).toEqual([...ALL_BASE_QUESTION_TYPES].sort());
      }
    }

    const allQuestions = getAllQuestions().map((entry) => entry.question);
    expect(allQuestions.filter((q) => q.type === 'cloze_chips')).toHaveLength(24);
    expect(allQuestions.filter((q) => q.type === 'two_bucket_sort')).toHaveLength(23);
    expect(allQuestions.filter((q) => q.type === 'pair_matching')).toHaveLength(23);
    expect(allQuestions.filter((q) => q.type === 'odd_one_out')).toHaveLength(14);
    expect(allQuestions.filter((q) => q.type === 'quote_detective')).toHaveLength(10);

    expect([...epochsSeen].sort()).toEqual([...ALL_EPOCH_IDS].sort());
    expect([...themesSeen].sort()).toEqual([...ALL_THEME_IDS].sort());
    expect(totalQuestions).toBeGreaterThanOrEqual(100);
    expect(totalQuestions).toBe(312);
    expect(totalImageChoice).toBe(52);
    expect(factCount).toBeGreaterThanOrEqual(5);
    expect(mythCount).toBeGreaterThanOrEqual(5);
    expect(factCount).toBe(17);
    expect(mythCount).toBe(17);
  });

  it('verteilt korrekte Antwortpositionen nach deterministischem Mischen ausgewogen (<= 40 %)', () => {
    const counts = new Map<number, number>();
    let total = 0;

    for (const { question } of getAllQuestions()) {
      let options: ReadonlyArray<{ id: string; text: string }> | undefined;
      let targetId: string | undefined;
      if (
        question.type === 'multiple_choice' ||
        question.type === 'image_choice' ||
        question.type === 'quote_detective'
      ) {
        options = question.options;
        targetId = question.correctOptionId;
      } else if (question.type === 'odd_one_out') {
        options = question.options;
        targetId = question.oddOptionId;
      }
      if (!options || !targetId) {
        continue;
      }
      const ordered = getShuffledChoiceOptions(options, question.id);
      const correctIndex = ordered.findIndex((opt) => opt.id === targetId);
      expect(correctIndex).toBeGreaterThanOrEqual(0);
      counts.set(correctIndex, (counts.get(correctIndex) ?? 0) + 1);
      total += 1;
    }

    expect(total).toBe(113);
    expect(counts.size).toBeGreaterThanOrEqual(3);
    for (const [position, count] of counts.entries()) {
      const ratio = count / total;
      expect(
        ratio,
        `Position ${position} trägt ${(ratio * 100).toFixed(1)} % (> 40 %)`,
      ).toBeLessThanOrEqual(0.4);
    }
  });

  it('enthält keine doppelten oder zu ähnlichen Fragetexte', () => {
    const entries = getAllQuestions().map(({ question }) => {
      const fingerprint = getQuestionFingerprint(question);
      return {
        id: question.id,
        normalized: normalizeText(fingerprint),
        tokens: tokenize(fingerprint),
      };
    });

    const seenExact = new Map<string, string>();
    for (const entry of entries) {
      const existing = seenExact.get(entry.normalized);
      expect(
        existing,
        `Exaktes Duplikat: ${existing} und ${entry.id}`,
      ).toBeUndefined();
      seenExact.set(entry.normalized, entry.id);
    }

    for (let i = 0; i < entries.length; i += 1) {
      for (let j = i + 1; j < entries.length; j += 1) {
        const a = entries[i];
        const b = entries[j];
        let inter = 0;
        for (const tok of a.tokens) {
          if (b.tokens.has(tok)) inter += 1;
        }
        const union = new Set([...a.tokens, ...b.tokens]).size;
        const jaccard = union > 0 ? inter / union : 0;
        expect(
          jaccard,
          `Zu ähnliche Fragen: ${a.id} vs. ${b.id} (Jaccard ${jaccard.toFixed(2)})`,
        ).toBeLessThan(0.65);
      }
    }
  });

  it('lagert mp3, mp4 und Inhaltsbilder in workbox.runtimeCaching aus (kein Catch-All-Precache)', () => {
    const viteConfig = readFileSync(resolve(process.cwd(), 'vite.config.ts'), 'utf8');
    const match = viteConfig.match(/globPatterns:\s*(\[[\s\S]*?\])/);
    expect(match, 'globPatterns nicht gefunden in vite.config.ts').not.toBeNull();
    const block = match![1];
    expect(block.toLowerCase()).not.toContain('mp3');
    expect(block.toLowerCase()).not.toContain('mp4');
    expect(block).not.toMatch(/\{[^}]*webp[^}]*\}/i);
    expect(block).not.toContain('**/*.webp');
    expect(block).toContain('images/textures/*.webp');
    expect(block).toContain('images/scenes/*.webp');
    expect(block).toContain('images/chronos-intro-poster.webp');
    expect(block).toContain('images/hero-astrolabe-poster.webp');
    expect(block).not.toContain('images/motifs');

    const runtimeBlock = viteConfig.match(/runtimeCaching:\s*(\[[\s\S]*?\n\s*\])/);
    expect(runtimeBlock, 'runtimeCaching nicht gefunden').not.toBeNull();
    expect(runtimeBlock![1]).toContain('\\.webp$');
    expect(runtimeBlock![1]).toContain('chronos-images-webp');
    expect(runtimeBlock![1]).toContain("handler: 'CacheFirst'");
    expect(runtimeBlock![1]).toContain('maxEntries: 200');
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

  it('validiert alle 31 Artefakte inklusive lokaler Bilder, Lizenzen, Quellen und Unsicherheiten', () => {
    expect(ARTIFACTS).toHaveLength(31);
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

  it('liefert konsistente Helper-Ergebnisse und sammelt alle 74 Bildnachweise ohne Duplikate', () => {
    expect(getEpochById('antike')?.name).toBe('Antike');
    expect(getCivilizationById('rom_republik')?.name).toBe('Römische Republik');
    expect(getCivilizationById('unbekannt')).toBeUndefined();

    expect(getLessonById('caesar-rubikon')).toMatchObject({
      id: CAESAR_RUBIKON_LESSON.id,
      title: CAESAR_RUBIKON_LESSON.title,
    });
    expect(getLessonById('unbekannt')).toBeUndefined();

    expect(getLessonsForCivilization('rom_republik').map((l) => l.id)).toEqual([
      'caesar-rubikon',
      'pompeji-vesuv',
    ]);
    expect(getLessonsForCivilization('frankenreich').map((l) => l.id)).toEqual([
      KARL_DER_GROSSE_LESSON.id,
    ]);
    expect(getLessonsForCivilization('unbekannt')).toEqual([]);

    expect(getAllQuestions()).toHaveLength(312);

    const caesarSlider = getQuestionById('caesar-q-4');
    expect(caesarSlider?.lesson.id).toBe(CAESAR_RUBIKON_LESSON.id);
    expect(caesarSlider?.question.type).toBe('year_slider');

    const karlCause = getQuestionById('karl-q-5');
    expect(karlCause?.lesson.id).toBe(KARL_DER_GROSSE_LESSON.id);
    expect(karlCause?.question.type).toBe('cause_effect');

    expect(getQuestionById('gibt-es-nicht')).toBeUndefined();

    const credits = collectImageCredits(LESSONS, ARTIFACTS);
    expect(credits).toHaveLength(74);
    for (const entry of credits) {
      expect(entry.credit.trim().length).toBeGreaterThan(0);
      expect(entry.license.trim().length).toBeGreaterThan(0);
      expect(entry.sourceUrl).toMatch(/^https:\/\//);
    }
  });

  it('verifiziert alle vorhandenen lokalen ElevenLabs-Audios (90), UI-SFX, Texturen, Szenen und Videos', () => {
    const audioPaths: string[] = [];
    for (const epoch of EPOCHS) {
      expect(epoch.audioSrc).toBeDefined();
      audioPaths.push(epoch.audioSrc!);
    }
    for (const lesson of LESSONS) {
      for (const card of lesson.briefingCards) {
        if (card.audioSrc) {
          audioPaths.push(card.audioSrc);
        }
      }
    }
    for (const artifact of ARTIFACTS) {
      if (artifact.audioSrc) {
        audioPaths.push(artifact.audioSrc);
      }
    }
    for (const civ of CIVILIZATIONS) {
      if (civ.audioSrc) {
        audioPaths.push(civ.audioSrc);
      }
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
    assertLocalMediaExists('media/chronos-intro.mp4', 20_000_000, '.mp4');
    assertLocalMediaExists(
      'images/chronos-intro-poster.webp',
      150_000,
      '.webp',
    );
  });

  it('validiert alle 9 Themen-Pfade, deckt alle 35 Lektionen ab und beschränkt Medien auf Pfad-/Überblicks-Ebene', () => {
    expect(TOPIC_PATHS).toHaveLength(9);
    const seenPathIds = new Set<string>();
    const coveredLessonIds = new Set<string>();
    const artifactIds = new Set(ARTIFACTS.map((a) => a.id));

    for (const path of TOPIC_PATHS) {
      expect(seenPathIds.has(path.id)).toBe(false);
      seenPathIds.add(path.id);
      expect(path.stations.length).toBeGreaterThanOrEqual(2);
      expect(path.bossMixQuestionCount).toBeGreaterThanOrEqual(4);
      assertLocalImageExists(path.coverImageSrc);

      const seenStationLessons = new Set<string>();
      for (const station of path.stations) {
        expect(seenStationLessons.has(station.lessonId)).toBe(false);
        seenStationLessons.add(station.lessonId);
        expect(getLessonById(station.lessonId)).toBeDefined();
        coveredLessonIds.add(station.lessonId);
        expect('media' in station).toBe(false);

        for (const artifactId of station.rewardArtifactIds) {
          expect(artifactIds.has(artifactId)).toBe(true);
        }

        if (station.everydayFact) {
          expect(station.everydayFact.title.trim().length).toBeGreaterThan(0);
          expect(station.everydayFact.body.trim().length).toBeGreaterThan(0);
          expect(station.everydayFact.source.author.trim().length).toBeGreaterThan(0);
          expect(station.everydayFact.source.title.trim().length).toBeGreaterThan(0);
        }

        if (station.dilemma) {
          expect(station.dilemma.stationLessonId).toBe(station.lessonId);
          expect(station.dilemma.options.length).toBeGreaterThanOrEqual(2);
          expect(station.dilemma.options.length).toBeLessThanOrEqual(3);
          expect(station.dilemma.sources.length).toBeGreaterThanOrEqual(1);
          for (const option of station.dilemma.options) {
            expect('isCorrect' in option).toBe(false);
          }
        }
      }
    }

    for (const lesson of LESSONS) {
      expect(coveredLessonIds.has(lesson.id)).toBe(true);
      expect('media' in lesson).toBe(false);
    }

    const rome = getTopicPathById('roemisches-reich');
    expect(rome).toBeDefined();
    expect(rome?.stations).toHaveLength(6);
    expect(rome?.stations.every((s) => Boolean(s.dilemma))).toBe(true);
    expect(rome?.stations.every((s) => Boolean(s.everydayFact))).toBe(true);
    expect(rome?.media?.status).toBe('available');

    const egyptGreece = getTopicPathById('aegypten-griechenland');
    expect(egyptGreece).toBeDefined();
    expect(egyptGreece?.stations).toHaveLength(4);
    expect(egyptGreece?.stations.every((s) => Boolean(s.dilemma))).toBe(true);
    expect(egyptGreece?.stations.every((s) => Boolean(s.everydayFact))).toBe(true);

    const ur = getTopicPathById('ur-fruehgeschichte');
    expect(ur).toBeDefined();
    expect(ur?.stations).toHaveLength(3);
    expect(ur?.stations.every((s) => Boolean(s.dilemma))).toBe(true);
    expect(ur?.stations.every((s) => Boolean(s.everydayFact))).toBe(true);
    expect(ur?.stations.every((s) => s.rewardArtifactIds.length > 0)).toBe(true);

    const mittelalter = getTopicPathById('mittelalter');
    expect(mittelalter).toBeDefined();
    expect(mittelalter?.stations).toHaveLength(5);
    expect(mittelalter?.bossMixQuestionCount).toBe(8);
    expect(mittelalter?.stations.every((s) => Boolean(s.dilemma))).toBe(true);
    expect(mittelalter?.stations.every((s) => Boolean(s.everydayFact))).toBe(true);
    expect(mittelalter?.stations.every((s) => s.rewardArtifactIds.length > 0)).toBe(true);
    expect(mittelalter?.media?.status).toBe('available');

    const fnz = getTopicPathById('fruehe-neuzeit');
    expect(fnz).toBeDefined();
    expect(fnz?.stations).toHaveLength(4);
    expect(fnz?.stations.every((s) => Boolean(s.dilemma))).toBe(true);
    expect(fnz?.stations.every((s) => Boolean(s.everydayFact))).toBe(true);
    expect(fnz?.stations.every((s) => s.rewardArtifactIds.length > 0)).toBe(true);

    const j19 = getTopicPathById('jahrhundert-19');
    expect(j19).toBeDefined();
    expect(j19?.stations).toHaveLength(4);
    expect(j19?.stations.every((s) => Boolean(s.dilemma))).toBe(true);
    expect(j19?.stations.every((s) => Boolean(s.everydayFact))).toBe(true);
    expect(j19?.stations.every((s) => s.rewardArtifactIds.length > 0)).toBe(true);
    expect(j19?.countries?.length ?? 0).toBeGreaterThan(0);

    // Regressionstest: Alle 9 Pfad-IDs sind exakt als Keys in PATH_TAGS gepflegt
    expect(Object.keys(PATH_TAGS).sort()).toEqual(
      TOPIC_PATHS.map((p) => p.id).sort(),
    );
    for (const path of TOPIC_PATHS) {
      expect(path.expansionNote).toBeUndefined();
      expect(path.countries?.length ?? 0).toBeGreaterThan(0);
      expect(path.themes?.length ?? 0).toBeGreaterThan(0);
      expect(path.stations.every((s) => Boolean(s.dilemma))).toBe(true);
      expect(path.stations.every((s) => Boolean(s.everydayFact))).toBe(true);
      if (path.id !== 'italien-kultur') {
        expect(path.stations.every((s) => s.rewardArtifactIds.length > 0)).toBe(true);
      }
    }

    const italy = getTopicPathById('italien-kultur');
    expect(italy).toBeDefined();
    expect(italy?.stations).toHaveLength(12);
    expect(italy?.bossMixQuestionCount).toBe(12);
    expect(italy?.stations.filter((s) => Boolean(s.chapterTitle))).toHaveLength(3);
    expect(italy?.stations.every((s) => Boolean(s.dilemma))).toBe(true);
    expect(italy?.stations.every((s) => Boolean(s.everydayFact))).toBe(true);
    expect(italy?.media?.status).toBe('available');
    expect(italy?.countries).toContain('italien');

    const italyLanguage = getLessonById('italien-sprache-kultur');
    expect(italyLanguage).toBeDefined();
    const phrases = italyLanguage!.briefingCards.flatMap((c) => c.phrases ?? []);
    expect(phrases.length).toBeGreaterThanOrEqual(16);
    for (const ph of phrases) {
      expect(ph.lang).toBe('it-IT');
      expect(ph.pronunciation.trim().length).toBeGreaterThan(0);
      expect(ph.meaning.trim().length).toBeGreaterThan(0);
      expect(ph.etymology.trim().length).toBeGreaterThan(0);
    }

    const italyLessons = LESSONS.filter((l) => l.countries?.includes('italien')).map((l) => l.id);
    expect(italyLessons).toEqual(
      expect.arrayContaining([
        'rom-gruendung-republik',
        'caesar-rubikon',
        'pompeji-vesuv',
        'leonardo-renaissance',
        'italien-florenz-renaissance',
        'italien-rom-petersdom-barock',
        'italien-venedig-markusdom',
        'italien-risorgimento-1861',
        'italien-sprache-kultur',
      ]),
    );
    expect(italyLessons).not.toContain('lascaux-hoehlenkunst');
    expect(italyLessons).not.toContain('mondlandung-1969');

    for (const pack of [
      ...ALL_OVERVIEW_MEDIA_PACKS,
      ...(TOPIC_PATHS.map((p) => p.media).filter(Boolean)),
    ]) {
      expect(pack!.aiDisclosure).toContain('KI-produziert auf Basis der Chronos-Quellen');
      expect(getTopicPathById(pack!.quizPathId)).toBeDefined();
      if (pack!.status === 'available') {
        if (pack!.audio) {
          assertLocalMediaExists(pack!.audio.src, 15_000_000, '.mp3');
        }
        if (pack!.video) {
          assertLocalMediaExists(pack!.video.src, 35_000_000, '.mp4');
          if (pack!.video.posterSrc) {
            assertLocalImageExists(pack!.video.posterSrc);
          }
        }
      }
    }

    expect(ANTIKE_OVERVIEW_MEDIA.id).toBe('media-antike-ueberblick');
  });
});
