import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type {
  Civilization,
  Lesson,
  ReviewQueueItem,
  UserProfile,
  UserProgress,
} from '../../types/index.ts';
import {
  REVIEW_INTERVAL_DAYS,
  StartDashboard,
  applyDailyChallengeResult,
  applyLessonResult,
  applyReviewResult,
  applyReviewResultToQueue,
  enqueueWrongQuestions,
  getCivilizationLessonStates,
  getDailyGoalStatus,
  getDueReviewItems,
  getEffectiveCurrentStreak,
  getNextUpcomingReviewSummary,
  isLessonUnlocked,
  updateStreak,
} from './index.ts';

function createProgress(overrides: Partial<UserProgress> = {}): UserProgress {
  return {
    totalXp: 0,
    dailyGoalXp: 50,
    dailyXpByDate: {},
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    completedLessons: {},
    reviewQueue: [],
    completedDailyChallenges: [],
    ...overrides,
  };
}

function createProfile(progress: UserProgress): UserProfile {
  return {
    id: 'profile-1',
    name: 'Hannah',
    isGuest: false,
    iconId: 'landmark',
    interests: ['antike'],
    onboardingCompleted: true,
    createdAt: '2026-03-01T10:00:00.000Z',
    preferences: {
      hapticsEnabled: true,
      dailyGoalXp: progress.dailyGoalXp,
      audioPlaybackRate: 1,
    },
    progress,
  };
}

function createLesson(overrides: Partial<Lesson> & Pick<Lesson, 'id' | 'civilizationId' | 'orderInCivilization' | 'title'>): Lesson {
  return {
    epochId: 'antike',
    themeId: 'rom',
    subtitle: 'Kurzbeschreibung der Lektion',
    periodLabel: '1. Jh. v. Chr.',
    estimatedMinutes: 5,
    briefingCards: [],
    questions: [],
    sources: [],
    ...overrides,
  };
}

const sampleCivilizations: Civilization[] = [
  {
    id: 'rom',
    epochId: 'antike',
    themeId: 'rom',
    name: 'Römische Republik',
    subtitle: 'Vom Stadtstaat zum Mittelmeerreich',
    periodLabel: '509–27 v. Chr.',
    region: 'Mittelmeerraum',
    summary: 'Überblick über die Römische Republik.',
    lessonIds: ['rom-1', 'rom-2', 'rom-3'],
  },
  {
    id: 'aegypten',
    epochId: 'antike',
    themeId: 'aegypten',
    name: 'Altes Ägypten',
    subtitle: 'Herrschaft und Bauwerke am Nil',
    periodLabel: '2686–2181 v. Chr.',
    region: 'Niltal',
    summary: 'Überblick über das Alte Ägypten.',
    lessonIds: ['aeg-1', 'aeg-2'],
  },
];

const sampleLessons: Lesson[] = [
  createLesson({
    id: 'rom-2',
    civilizationId: 'rom',
    orderInCivilization: 2,
    title: 'Der Rubikon 49 v. Chr.',
  }),
  createLesson({
    id: 'rom-1',
    civilizationId: 'rom',
    orderInCivilization: 1,
    title: 'Ständekämpfe und Senat',
  }),
  createLesson({
    id: 'rom-3',
    civilizationId: 'rom',
    orderInCivilization: 3,
    title: 'Übergang zum Prinzipat',
  }),
  createLesson({
    id: 'aeg-1',
    civilizationId: 'aegypten',
    themeId: 'aegypten',
    orderInCivilization: 1,
    title: 'Pyramiden von Gizeh',
  }),
  createLesson({
    id: 'aeg-2',
    civilizationId: 'aegypten',
    themeId: 'aegypten',
    orderInCivilization: 2,
    title: 'Verwaltung der Niltal-Gaue',
  }),
];

describe('streak', () => {
  it('initialisiert den ersten Aktivitätstag mit Streak 1', () => {
    const progress = createProgress();
    expect(updateStreak(progress, '2026-03-28')).toEqual({
      currentStreak: 1,
      longestStreak: 1,
      lastActiveDate: '2026-03-28',
    });
  });

  it('zählt über die März-Sommerzeitumstellung DST-sicher weiter', () => {
    const day1 = updateStreak(createProgress(), '2026-03-28');
    const day2 = updateStreak(createProgress(day1), '2026-03-29');
    const day3 = updateStreak(createProgress(day2), '2026-03-30');

    expect(day2).toEqual({
      currentStreak: 2,
      longestStreak: 2,
      lastActiveDate: '2026-03-29',
    });
    expect(day3).toEqual({
      currentStreak: 3,
      longestStreak: 3,
      lastActiveDate: '2026-03-30',
    });
  });

  it('zählt über die Oktober-Winterzeitumstellung DST-sicher weiter', () => {
    const progress = createProgress({
      currentStreak: 4,
      longestStreak: 6,
      lastActiveDate: '2026-10-24',
    });
    const next = updateStreak(progress, '2026-10-25');
    const after = updateStreak(createProgress(next), '2026-10-26');

    expect(next).toEqual({
      currentStreak: 5,
      longestStreak: 6,
      lastActiveDate: '2026-10-25',
    });
    expect(after).toEqual({
      currentStreak: 6,
      longestStreak: 6,
      lastActiveDate: '2026-10-26',
    });
  });

  it('erhöht am selben Tag nicht doppelt, hebt 0 aber auf mindestens 1 an', () => {
    const active = createProgress({
      currentStreak: 3,
      longestStreak: 5,
      lastActiveDate: '2026-04-10',
    });
    expect(updateStreak(active, '2026-04-10')).toEqual({
      currentStreak: 3,
      longestStreak: 5,
      lastActiveDate: '2026-04-10',
    });

    const zeroSameDay = createProgress({
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: '2026-04-10',
    });
    expect(updateStreak(zeroSameDay, '2026-04-10')).toEqual({
      currentStreak: 1,
      longestStreak: 1,
      lastActiveDate: '2026-04-10',
    });
  });

  it('setzt nach einer Lücke größer als 1 Tag auf 1 zurück und bewahrt longestStreak', () => {
    const progress = createProgress({
      currentStreak: 7,
      longestStreak: 9,
      lastActiveDate: '2026-04-10',
    });
    expect(updateStreak(progress, '2026-04-12')).toEqual({
      currentStreak: 1,
      longestStreak: 9,
      lastActiveDate: '2026-04-12',
    });
  });

  it('dreht den Streak bei einem älteren Datum nicht zurück', () => {
    const progress = createProgress({
      currentStreak: 5,
      longestStreak: 8,
      lastActiveDate: '2026-04-10',
    });
    expect(updateStreak(progress, '2026-04-08')).toEqual({
      currentStreak: 5,
      longestStreak: 8,
      lastActiveDate: '2026-04-10',
    });
  });

  it('berechnet getEffectiveCurrentStreak inkl. Pause und DST-Grenze', () => {
    expect(getEffectiveCurrentStreak(createProgress(), '2026-04-10')).toBe(0);

    const active = createProgress({
      currentStreak: 4,
      longestStreak: 4,
      lastActiveDate: '2026-03-28',
    });
    expect(getEffectiveCurrentStreak(active, '2026-03-28')).toBe(4);
    expect(getEffectiveCurrentStreak(active, '2026-03-29')).toBe(4);
    expect(getEffectiveCurrentStreak(active, '2026-03-30')).toBe(0);
  });
});

describe('spacedRepetition (1/3/7)', () => {
  it('definiert die Intervalle 1, 3 und 7 Tage', () => {
    expect(REVIEW_INTERVAL_DAYS).toEqual([1, 3, 7]);
  });

  it('nimmt neue falsche Fragen dedupliziert mit +1 Tag auf und setzt bestehende zurück', () => {
    const initial: ReviewQueueItem[] = [
      {
        questionId: 'q-existing',
        lessonId: 'rom-1',
        stage: 2,
        dueDate: '2026-04-05',
        lastReviewedDate: '2026-03-29',
        lapseCount: 1,
      },
    ];

    const updated = enqueueWrongQuestions(
      initial,
      'rom-1',
      ['q-new', 'q-new', 'q-existing', 'q-new-2'],
      '2026-03-28',
    );

    expect(initial[0].stage).toBe(2);
    expect(initial).toHaveLength(1);
    expect(updated).toEqual([
      {
        questionId: 'q-existing',
        lessonId: 'rom-1',
        stage: 0,
        dueDate: '2026-03-29',
        lastReviewedDate: '2026-03-28',
        lapseCount: 2,
      },
      {
        questionId: 'q-new',
        lessonId: 'rom-1',
        stage: 0,
        dueDate: '2026-03-29',
        lapseCount: 0,
      },
      {
        questionId: 'q-new-2',
        lessonId: 'rom-1',
        stage: 0,
        dueDate: '2026-03-29',
        lapseCount: 0,
      },
    ]);
  });

  it('steigt bei richtigen Antworten 0→1 (+3d), 1→2 (+7d) auf und entfernt Stufe 2', () => {
    const queue: ReviewQueueItem[] = [
      { questionId: 'q0', lessonId: 'rom-1', stage: 0, dueDate: '2026-04-01', lapseCount: 0 },
      { questionId: 'q1', lessonId: 'rom-1', stage: 1, dueDate: '2026-04-01', lapseCount: 0 },
      { questionId: 'q2', lessonId: 'rom-1', stage: 2, dueDate: '2026-04-01', lapseCount: 1 },
    ];

    const after = applyReviewResultToQueue(queue, {
      results: [
        { questionId: 'q0', isCorrect: true },
        { questionId: 'q1', isCorrect: true },
        { questionId: 'q2', isCorrect: true },
        { questionId: 'unknown', isCorrect: true },
      ],
      earnedXp: 30,
      completedAt: '2026-04-01T12:00:00.000Z',
      completedDate: '2026-04-01',
    });

    expect(queue).toHaveLength(3);
    expect(after).toEqual([
      {
        questionId: 'q0',
        lessonId: 'rom-1',
        stage: 1,
        dueDate: '2026-04-04',
        lastReviewedDate: '2026-04-01',
        lapseCount: 0,
      },
      {
        questionId: 'q1',
        lessonId: 'rom-1',
        stage: 2,
        dueDate: '2026-04-08',
        lastReviewedDate: '2026-04-01',
        lapseCount: 0,
      },
    ]);
  });

  it('setzt bei falscher Antwort auf Stufe 0 (+1d) zurück und erhöht lapseCount', () => {
    const queue: ReviewQueueItem[] = [
      {
        questionId: 'q2',
        lessonId: 'rom-1',
        stage: 2,
        dueDate: '2026-04-01',
        lapseCount: 0,
      },
    ];

    const after = applyReviewResultToQueue(queue, {
      results: [{ questionId: 'q2', isCorrect: false }],
      earnedXp: 0,
      completedAt: '2026-04-01T12:00:00.000Z',
      completedDate: '2026-04-01',
    });

    expect(after).toEqual([
      {
        questionId: 'q2',
        lessonId: 'rom-1',
        stage: 0,
        dueDate: '2026-04-02',
        lastReviewedDate: '2026-04-01',
        lapseCount: 1,
      },
    ]);
  });

  it('filtert und sortiert fällige Einträge nach Datum aufsteigend, dann Stufe', () => {
    const queue: ReviewQueueItem[] = [
      { questionId: 'future', lessonId: 'rom-1', stage: 0, dueDate: '2026-04-02', lapseCount: 0 },
      { questionId: 'today-s2', lessonId: 'rom-1', stage: 2, dueDate: '2026-04-01', lapseCount: 0 },
      { questionId: 'today-s0', lessonId: 'rom-1', stage: 0, dueDate: '2026-04-01', lapseCount: 0 },
      { questionId: 'overdue', lessonId: 'rom-1', stage: 1, dueDate: '2026-03-30', lapseCount: 0 },
    ];

    const due = getDueReviewItems(queue, '2026-04-01');
    expect(due.map((item) => item.questionId)).toEqual([
      'overdue',
      'today-s0',
      'today-s2',
    ]);
  });

  it('berechnet getNextUpcomingReviewSummary DST-sicher und ignoriert fällige Einträge', () => {
    expect(getNextUpcomingReviewSummary([], '2026-03-28')).toBeNull();
    expect(
      getNextUpcomingReviewSummary(
        [
          {
            questionId: 'due-now',
            lessonId: 'rom-1',
            stage: 0,
            dueDate: '2026-03-28',
            lapseCount: 0,
          },
          {
            questionId: 'overdue',
            lessonId: 'rom-1',
            stage: 0,
            dueDate: '2026-03-27',
            lapseCount: 0,
          },
        ],
        '2026-03-28',
      ),
    ).toBeNull();

    const summary = getNextUpcomingReviewSummary(
      [
        {
          questionId: 'due-now',
          lessonId: 'rom-1',
          stage: 0,
          dueDate: '2026-03-28',
          lapseCount: 0,
        },
        {
          questionId: 'tomorrow-1',
          lessonId: 'rom-1',
          stage: 0,
          dueDate: '2026-03-29',
          lapseCount: 0,
        },
        {
          questionId: 'tomorrow-2',
          lessonId: 'rom-1',
          stage: 0,
          dueDate: '2026-03-29',
          lapseCount: 0,
        },
        {
          questionId: 'later-1',
          lessonId: 'rom-1',
          stage: 1,
          dueDate: '2026-03-31',
          lapseCount: 0,
        },
      ],
      '2026-03-28',
    );

    expect(summary).toEqual({
      nextDueDate: '2026-03-29',
      daysUntil: 1,
      countAtNextDate: 2,
      totalScheduled: 3,
    });

    const multiDay = getNextUpcomingReviewSummary(
      [
        {
          questionId: 'in-3-days',
          lessonId: 'rom-1',
          stage: 1,
          dueDate: '2026-03-31',
          lapseCount: 0,
        },
      ],
      '2026-03-28',
    );

    expect(multiDay).toEqual({
      nextDueDate: '2026-03-31',
      daysUntil: 3,
      countAtNextDate: 1,
      totalScheduled: 1,
    });
  });
});

describe('unlocking (strikt pro Volk)', () => {
  it('öffnet immer die erste Lektion jedes Volkes und sperrt Folgelektionen', () => {
    const romLessons = sampleLessons.filter((l) => l.civilizationId === 'rom');
    const romStates = getCivilizationLessonStates(romLessons, {});

    expect(romStates.map((s) => [s.lesson.id, s.status])).toEqual([
      ['rom-1', 'unlocked'],
      ['rom-2', 'locked'],
      ['rom-3', 'locked'],
    ]);
    expect(isLessonUnlocked('rom-1', romLessons, {})).toBe(true);
    expect(isLessonUnlocked('rom-2', romLessons, {})).toBe(false);
    expect(isLessonUnlocked('unbekannt', romLessons, {})).toBe(false);
  });

  it('schaltet durch Abschlüsse in Volk A nichts in Volk B frei', () => {
    const completed = {
      'rom-1': {
        lessonId: 'rom-1',
        bestScoreRatio: 1,
        attempts: 1,
        firstCompletedAt: '2026-04-01T10:00:00.000Z',
        lastCompletedAt: '2026-04-01T10:00:00.000Z',
      },
      'rom-2': {
        lessonId: 'rom-2',
        bestScoreRatio: 0.8,
        attempts: 1,
        firstCompletedAt: '2026-04-01T11:00:00.000Z',
        lastCompletedAt: '2026-04-01T11:00:00.000Z',
      },
    };

    const romStates = getCivilizationLessonStates(
      sampleLessons.filter((l) => l.civilizationId === 'rom'),
      completed,
    );
    const aegyptenStates = getCivilizationLessonStates(
      sampleLessons.filter((l) => l.civilizationId === 'aegypten'),
      completed,
    );
    const mixedStates = getCivilizationLessonStates(sampleLessons, completed);

    expect(romStates.map((s) => [s.lesson.id, s.status])).toEqual([
      ['rom-1', 'completed'],
      ['rom-2', 'completed'],
      ['rom-3', 'unlocked'],
    ]);
    expect(aegyptenStates.map((s) => [s.lesson.id, s.status])).toEqual([
      ['aeg-1', 'unlocked'],
      ['aeg-2', 'locked'],
    ]);
    expect(
      mixedStates.find((s) => s.lesson.id === 'aeg-2')?.status,
    ).toBe('locked');
    expect(isLessonUnlocked('aeg-2', sampleLessons, completed)).toBe(false);
  });
});

describe('engine', () => {
  it('wendet Lektionsergebnisse vollständig und unveränderlich an', () => {
    const initial = createProgress({
      totalXp: 20,
      dailyGoalXp: 50,
      dailyXpByDate: { '2026-03-31': 20 },
      currentStreak: 1,
      longestStreak: 1,
      lastActiveDate: '2026-03-31',
    });

    const first = applyLessonResult(initial, {
      lessonId: 'rom-1',
      civilizationId: 'rom',
      correctQuestionIds: ['q1'],
      wrongQuestionIds: ['q2'],
      evaluations: [
        { questionId: 'q1', isCorrect: true, scoreRatio: 1, earnedXp: 20 },
        { questionId: 'q2', isCorrect: false, scoreRatio: 0.5, earnedXp: 10 },
      ],
      earnedXp: 30,
      completedAt: '2026-04-01T10:00:00.000Z',
      completedDate: '2026-04-01',
    });

    expect(initial.totalXp).toBe(20);
    expect(initial.completedLessons).toEqual({});
    expect(first.totalXp).toBe(50);
    expect(first.dailyXpByDate['2026-04-01']).toBe(30);
    expect(first.currentStreak).toBe(2);
    expect(first.longestStreak).toBe(2);
    expect(first.completedLessons['rom-1']).toEqual({
      lessonId: 'rom-1',
      bestScoreRatio: 0.75,
      attempts: 1,
      firstCompletedAt: '2026-04-01T10:00:00.000Z',
      lastCompletedAt: '2026-04-01T10:00:00.000Z',
    });
    expect(first.reviewQueue).toEqual([
      {
        questionId: 'q2',
        lessonId: 'rom-1',
        stage: 0,
        dueDate: '2026-04-02',
        lapseCount: 0,
      },
    ]);

    const second = applyLessonResult(first, {
      lessonId: 'rom-1',
      civilizationId: 'rom',
      correctQuestionIds: ['q1'],
      wrongQuestionIds: ['q2'],
      evaluations: [
        { questionId: 'q1', isCorrect: true, scoreRatio: 1, earnedXp: 20 },
        { questionId: 'q2', isCorrect: false, scoreRatio: 0, earnedXp: 0 },
      ],
      earnedXp: 20,
      completedAt: '2026-04-01T12:00:00.000Z',
      completedDate: '2026-04-01',
    });

    expect(second.completedLessons['rom-1']).toEqual({
      lessonId: 'rom-1',
      bestScoreRatio: 0.75,
      attempts: 2,
      firstCompletedAt: '2026-04-01T10:00:00.000Z',
      lastCompletedAt: '2026-04-01T12:00:00.000Z',
    });
    expect(second.reviewQueue[0].lapseCount).toBe(1);
    expect(second.totalXp).toBe(70);
    expect(second.dailyXpByDate['2026-04-01']).toBe(50);
  });

  it('wendet Wiederholungs- und Daily-Challenge-Ergebnisse inkl. Streak an', () => {
    const start = createProgress({
      totalXp: 30,
      dailyGoalXp: 50,
      dailyXpByDate: { '2026-03-31': 30 },
      currentStreak: 1,
      longestStreak: 1,
      lastActiveDate: '2026-03-31',
      reviewQueue: [
        { questionId: 'q2', lessonId: 'rom-1', stage: 0, dueDate: '2026-04-01', lapseCount: 0 },
      ],
    });

    const afterReview = applyReviewResult(start, {
      results: [{ questionId: 'q2', isCorrect: true }],
      earnedXp: 15,
      completedAt: '2026-04-01T09:00:00.000Z',
      completedDate: '2026-04-01',
    });

    expect(afterReview.totalXp).toBe(45);
    expect(afterReview.dailyXpByDate['2026-04-01']).toBe(15);
    expect(afterReview.currentStreak).toBe(2);
    expect(afterReview.reviewQueue[0].stage).toBe(1);
    expect(afterReview.reviewQueue[0].dueDate).toBe('2026-04-04');

    const afterChallenge = applyDailyChallengeResult(afterReview, {
      date: '2026-04-02',
      correctCount: 5,
      totalAnswered: 5,
      earnedXp: 25,
      completedAt: '2026-04-02T08:00:00.000Z',
    });

    expect(afterChallenge.totalXp).toBe(70);
    expect(afterChallenge.dailyXpByDate['2026-04-02']).toBe(25);
    expect(afterChallenge.currentStreak).toBe(3);
    expect(afterChallenge.longestStreak).toBe(3);
    expect(afterChallenge.completedDailyChallenges).toEqual(['2026-04-02']);

    const afterDuplicateChallenge = applyDailyChallengeResult(afterChallenge, {
      date: '2026-04-02',
      correctCount: 4,
      totalAnswered: 5,
      earnedXp: 10,
      completedAt: '2026-04-02T19:00:00.000Z',
    });

    expect(afterDuplicateChallenge.completedDailyChallenges).toEqual(['2026-04-02']);
    expect(afterDuplicateChallenge.dailyXpByDate['2026-04-02']).toBe(35);
    expect(afterDuplicateChallenge.currentStreak).toBe(3);
  });

  it('berechnet getDailyGoalStatus korrekt für Teil-, Voll- und Überschreitung', () => {
    const partial = createProgress({
      dailyGoalXp: 50,
      dailyXpByDate: { '2026-04-01': 25 },
    });
    expect(getDailyGoalStatus(partial, '2026-04-01')).toEqual({
      earnedToday: 25,
      goalXp: 50,
      ratio: 0.5,
      isCompleted: false,
    });

    const exceeded = createProgress({
      dailyGoalXp: 50,
      dailyXpByDate: { '2026-04-01': 80 },
    });
    expect(getDailyGoalStatus(exceeded, '2026-04-01')).toEqual({
      earnedToday: 80,
      goalXp: 50,
      ratio: 1,
      isCompleted: true,
    });

    expect(getDailyGoalStatus(partial, '2026-04-02')).toEqual({
      earnedToday: 0,
      goalXp: 50,
      ratio: 0,
      isCompleted: false,
    });
  });
});

describe('StartDashboard', () => {
  it('rendert Begrüßung, Kennzahlen, fällige Wiederholung und Freischaltung pro Volk', () => {
    const onOpenLesson = vi.fn();
    const onStartReview = vi.fn();

    const progress = createProgress({
      totalXp: 140,
      dailyGoalXp: 50,
      dailyXpByDate: { '2026-04-01': 30 },
      currentStreak: 4,
      longestStreak: 6,
      lastActiveDate: '2026-03-31',
      completedLessons: {
        'rom-1': {
          lessonId: 'rom-1',
          bestScoreRatio: 1,
          attempts: 1,
          firstCompletedAt: '2026-03-30T10:00:00.000Z',
          lastCompletedAt: '2026-03-30T10:00:00.000Z',
        },
      },
      reviewQueue: [
        { questionId: 'due-1', lessonId: 'rom-1', stage: 0, dueDate: '2026-04-01', lapseCount: 0 },
        { questionId: 'due-2', lessonId: 'rom-1', stage: 1, dueDate: '2026-03-30', lapseCount: 0 },
        { questionId: 'later', lessonId: 'rom-1', stage: 2, dueDate: '2026-04-05', lapseCount: 0 },
      ],
    });

    render(
      <StartDashboard
        profile={createProfile(progress)}
        civilizations={sampleCivilizations}
        lessons={sampleLessons}
        today="2026-04-01"
        onOpenLesson={onOpenLesson}
        onStartReview={onStartReview}
      />,
    );

    expect(screen.getByText('Willkommen, Hannah')).toBeInTheDocument();
    expect(screen.getByText('30 / 50 XP')).toBeInTheDocument();
    expect(screen.getByText('4 Tage')).toBeInTheDocument();
    expect(screen.getByText('140 XP')).toBeInTheDocument();

    const reviewButton = screen.getByRole('button', { name: 'Heute wiederholen (2)' });
    expect(reviewButton).toBeEnabled();
    fireEvent.click(reviewButton);
    expect(onStartReview).toHaveBeenCalledTimes(1);

    const rom1Button = screen.getByRole('button', { name: /Ständekämpfe und Senat/i });
    const rom2Button = screen.getByRole('button', { name: /Der Rubikon 49 v\. Chr\./i });
    const rom3Button = screen.getByRole('button', { name: /Übergang zum Prinzipat/i });
    const aeg1Button = screen.getByRole('button', { name: /Pyramiden von Gizeh/i });
    const aeg2Button = screen.getByRole('button', { name: /Verwaltung der Niltal-Gaue/i });

    expect(rom1Button).toHaveTextContent('Abgeschlossen');
    expect(rom2Button).toHaveTextContent('Offen');
    expect(rom3Button).toBeDisabled();
    expect(rom3Button).toHaveTextContent('Gesperrt');
    expect(aeg1Button).toHaveTextContent('Offen');
    expect(aeg2Button).toBeDisabled();

    fireEvent.click(rom2Button);
    expect(onOpenLesson).toHaveBeenCalledWith('rom-2');
    fireEvent.click(rom3Button);
    expect(onOpenLesson).toHaveBeenCalledTimes(1);
  });

  it('zeigt ruhigen Status ohne Wiederholungen und 0 Tage nach unterbrochenem Streak', () => {
    const progress = createProgress({
      totalXp: 50,
      dailyGoalXp: 50,
      dailyXpByDate: { '2026-04-05': 50 },
      currentStreak: 5,
      longestStreak: 5,
      lastActiveDate: '2026-04-01',
    });

    render(
      <StartDashboard
        profile={createProfile(progress)}
        civilizations={sampleCivilizations}
        lessons={sampleLessons}
        today="2026-04-05"
        onOpenLesson={vi.fn()}
        onStartReview={vi.fn()}
      />,
    );

    expect(screen.getByText('Keine Wiederholungen fällig')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Heute wiederholen/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Nächste Wiederholung:/i)).not.toBeInTheDocument();
    expect(screen.getByText('0 Tage')).toBeInTheDocument();
    expect(screen.getByText('Tagesziel erreicht')).toBeInTheDocument();
  });

  it('zeigt den nächsten geplanten Wiederholungstermin für morgen und mehrere Tage an', () => {
    const tomorrowProgress = createProgress({
      reviewQueue: [
        {
          questionId: 'q-tomorrow-1',
          lessonId: 'rom-1',
          stage: 0,
          dueDate: '2026-04-02',
          lapseCount: 0,
        },
        {
          questionId: 'q-later',
          lessonId: 'rom-1',
          stage: 1,
          dueDate: '2026-04-04',
          lapseCount: 0,
        },
      ],
    });

    const { rerender } = render(
      <StartDashboard
        profile={createProfile(tomorrowProgress)}
        civilizations={sampleCivilizations}
        lessons={sampleLessons}
        today="2026-04-01"
        onOpenLesson={vi.fn()}
        onStartReview={vi.fn()}
      />,
    );

    expect(
      screen.getByText('Nächste Wiederholung: morgen (1)'),
    ).toBeInTheDocument();

    const laterProgress = createProgress({
      reviewQueue: [
        {
          questionId: 'q-in-3-a',
          lessonId: 'rom-1',
          stage: 1,
          dueDate: '2026-04-04',
          lapseCount: 0,
        },
        {
          questionId: 'q-in-3-b',
          lessonId: 'rom-1',
          stage: 1,
          dueDate: '2026-04-04',
          lapseCount: 0,
        },
      ],
    });

    rerender(
      <StartDashboard
        profile={createProfile(laterProgress)}
        civilizations={sampleCivilizations}
        lessons={sampleLessons}
        today="2026-04-01"
        onOpenLesson={vi.fn()}
        onStartReview={vi.fn()}
      />,
    );

    expect(
      screen.getByText('Nächste Wiederholung: in 3 Tagen (2)'),
    ).toBeInTheDocument();
  });

  it('liefert bei gesperrten Lektionen den Titel der freischaltenden Vorgänger-Lektion', () => {
    const progress = createProgress();
    render(
      <StartDashboard
        profile={createProfile(progress)}
        civilizations={sampleCivilizations}
        lessons={sampleLessons}
        today="2026-04-01"
        onOpenLesson={vi.fn()}
        onStartReview={vi.fn()}
      />,
    );

    const rom2Button = screen.getByRole('button', {
      name: /Der Rubikon 49 v\. Chr\./i,
    });
    expect(rom2Button).toBeDisabled();
    expect(rom2Button).toHaveTextContent('Gesperrt');
    expect(rom2Button.closest('li')).toHaveTextContent(
      'Nach „Ständekämpfe und Senat“',
    );

    const rom1Button = screen.getByRole('button', {
      name: /Ständekämpfe und Senat/i,
    });
    expect(rom1Button.closest('li')).not.toHaveTextContent('Nach „');
  });
});
