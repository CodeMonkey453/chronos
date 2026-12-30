import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ARTIFACTS, EPOCHS, LESSONS } from '../../data/index.ts';
import type {
  DailyChallengeResult,
  EpochId,
  Lesson,
  LessonCompletion,
  MultipleChoiceQuestion,
  UserProfile,
  UserProgress,
} from '../../types/index.ts';
import { applyDailyChallengeResult } from '../learning/index.ts';
import {
  DailyChallengeSession,
  type DailyChallengePoolItem,
} from './DailyChallengeSession.tsx';
import { MuseumView } from './MuseumView.tsx';
import {
  getRecommendedArtifacts,
  getRecommendedLessons,
} from './recommendations.ts';

const TODAY = '2026-04-10';
const YESTERDAY = '2026-04-09';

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

function createProfile(
  interests: EpochId[] = ['antike'],
  progressOverrides: Partial<UserProgress> = {},
): UserProfile {
  return {
    id: 'prof-test-1',
    name: 'Hannah',
    isGuest: false,
    iconId: 'landmark',
    interests,
    onboardingCompleted: true,
    createdAt: '2026-04-01T10:00:00.000Z',
    preferences: {
      hapticsEnabled: false,
      dailyGoalXp: 50,
      audioPlaybackRate: 1,
    },
    progress: createProgress(progressOverrides),
  };
}

function createCompletion(lessonId: string): LessonCompletion {
  return {
    lessonId,
    bestScoreRatio: 1,
    attempts: 1,
    firstCompletedAt: '2026-04-08T10:00:00.000Z',
    lastCompletedAt: '2026-04-08T10:00:00.000Z',
  };
}

function createMcPoolItem(
  id: string,
  lessonTitle: string,
  prompt: string,
  xpReward = 20,
): DailyChallengePoolItem {
  const question: MultipleChoiceQuestion = {
    id,
    lessonId: 'lesson-test',
    type: 'multiple_choice',
    prompt,
    explanation: `Erklärung für ${id}.`,
    sourceIds: ['src-1'],
    xpReward,
    options: [
      { id: 'opt-correct', text: `Richtige Antwort ${id}` },
      { id: 'opt-wrong', text: `Falsche Antwort ${id}` },
    ],
    correctOptionId: 'opt-correct',
  };

  return {
    question,
    lessonTitle,
    sources: [
      {
        id: 'src-1',
        author: 'Sueton',
        title: 'Divus Iulius',
        passage: 'Kap. 32',
        yearOrPeriod: 'ca. 120 n. Chr.',
      },
    ],
  };
}

afterEach(() => {
  vi.useRealTimers();
});

const TWO_LESSONS: readonly Lesson[] = [
  LESSONS.find((lesson) => lesson.id === 'caesar-rubikon')!,
  LESSONS.find((lesson) => lesson.id === 'karl-der-grosse')!,
];
const TWO_ARTIFACTS = [
  ARTIFACTS.find((artifact) => artifact.id === 'art-elefanten-denar')!,
  ARTIFACTS.find((artifact) => artifact.id === 'art-silberdenar-karl')!,
];

describe('recommendations', () => {
  it('filtert Lektionen nach Interessen und meldet matchedByInterest=true', () => {
    const result = getRecommendedLessons(TWO_LESSONS, ['mittelalter'], {});

    expect(result.matchedByInterest).toBe(true);
    expect(result.items).toHaveLength(1);
    expect(result.items[0]?.id).toBe('karl-der-grosse');
  });

  it('priorisiert unvollendete Lektionen vor abgeschlossenen innerhalb der Interessen', () => {
    const baseLesson = TWO_LESSONS[0];
    const extraLesson: Lesson = {
      ...baseLesson,
      id: 'antike-offen',
      title: 'Offene Antike-Lektion',
      orderInCivilization: 2,
    };

    const result = getRecommendedLessons(
      [baseLesson, extraLesson],
      ['antike'],
      { [baseLesson.id]: createCompletion(baseLesson.id) },
    );

    expect(result.matchedByInterest).toBe(true);
    expect(result.items.map((item) => item.id)).toEqual([
      'antike-offen',
      baseLesson.id,
    ]);
  });

  it('fällt ohne Interessen auf alle Lektionen mit unvollendeten zuerst zurück', () => {
    const result = getRecommendedLessons(TWO_LESSONS, [], {
      'caesar-rubikon': createCompletion('caesar-rubikon'),
    });

    expect(result.matchedByInterest).toBe(false);
    expect(result.items.map((item) => item.id)).toEqual([
      'karl-der-grosse',
      'caesar-rubikon',
    ]);
  });

  it('fällt ohne Treffer für gewählte Interessen sauber zurück', () => {
    const result = getRecommendedLessons(TWO_LESSONS, ['jh20'], {
      'caesar-rubikon': createCompletion('caesar-rubikon'),
    });

    expect(result.matchedByInterest).toBe(false);
    expect(result.items.map((item) => item.id)).toEqual([
      'karl-der-grosse',
      'caesar-rubikon',
    ]);
  });

  it('sortiert passende Artefakte nach vorne, ohne andere auszublenden', () => {
    const ordered = getRecommendedArtifacts(TWO_ARTIFACTS, ['mittelalter']);

    expect(ordered).toHaveLength(TWO_ARTIFACTS.length);
    expect(ordered[0]?.id).toBe('art-silberdenar-karl');
    expect(ordered[1]?.id).toBe('art-elefanten-denar');
  });

  it('behält ohne Interessen die Originalreihenfolge der Artefakte bei', () => {
    const ordered = getRecommendedArtifacts(ARTIFACTS, []);

    expect(ordered.map((item) => item.id)).toEqual(
      ARTIFACTS.map((item) => item.id),
    );
  });
});

describe('MuseumView', () => {
  it('zeigt alle 18 Artefakte inkl. Quellen, Unsicherheiten und Lektionslinks', () => {
    const onOpenLesson = vi.fn();
    const onStartDailyChallenge = vi.fn();

    render(
      <MuseumView
        profile={createProfile(['mittelalter'])}
        epochs={EPOCHS}
        artifacts={ARTIFACTS}
        lessons={LESSONS}
        today={TODAY}
        onOpenLesson={onOpenLesson}
        onStartDailyChallenge={onStartDailyChallenge}
      />,
    );

    const artifactsSection = screen.getByRole('region', { name: 'Artefakte' });
    const artifactCards = within(artifactsSection).getAllByRole('article');
    expect(artifactCards).toHaveLength(18);

    // Mittelalter-Artefakt wird aufgrund der Interessen zuerst gezeigt
    expect(artifactCards[0]).toHaveTextContent('Silberdenar Karls des Großen');
    expect(artifactCards[0]).toHaveTextContent('MEC 1 / Morrison–Grunthal');
    expect(artifactCards[0]).toHaveTextContent(
      'Das genaue Gewicht des sogenannten Karlspfunds ist ein Forschungs-Näherungswert.',
    );
    expect(artifactCards[0]).toHaveTextContent('Capitulare Francofurtense');
    expect(artifactCards[0]).toHaveTextContent('Philip Grierson & Mark Blackburn');
    expect(artifactCards[0]).toHaveTextContent('Karl F. Morrison & Henry Grunthal');

    const caesarCard = artifactCards.find((card) =>
      card.textContent?.includes('Elefanten-Denar Caesars'),
    );
    expect(caesarCard).toBeDefined();
    expect(caesarCard).toHaveTextContent('RRC 443/1');
    expect(caesarCard).toHaveTextContent(
      'Die Symbolik des zertretenen Objekts unter dem Elefanten ist nicht eindeutig geklärt.',
    );
    expect(caesarCard).toHaveTextContent('Michael H. Crawford');
    expect(caesarCard).toHaveTextContent('Bellum Civile');

    const lessonButtons = within(artifactsSection).getAllByRole('button', {
      name: 'Zur zugehörigen Lektion',
    });
    expect(lessonButtons).toHaveLength(18);

    fireEvent.click(lessonButtons[0]);
    expect(onOpenLesson).toHaveBeenCalledWith('karl-der-grosse');
  });

  it('empfiehlt Lektionen nach Profil-Interessen und zeigt Hinweis ohne Interessen', () => {
    const onOpenLesson = vi.fn();
    const { rerender } = render(
      <MuseumView
        profile={createProfile(['antike'])}
        epochs={EPOCHS}
        artifacts={ARTIFACTS}
        lessons={LESSONS}
        today={TODAY}
        onOpenLesson={onOpenLesson}
        onStartDailyChallenge={vi.fn()}
      />,
    );

    const recommendedSection = screen.getByRole('region', {
      name: 'Für dich empfohlen',
    });
    expect(recommendedSection).toHaveTextContent('Passend zu deinen Interessen');
    expect(recommendedSection).toHaveTextContent('Caesar und der Rubikon');
    expect(recommendedSection).not.toHaveTextContent('Karl der Große');

    fireEvent.click(
      within(recommendedSection).getByRole('button', {
        name: /Caesar und der Rubikon/i,
      }),
    );
    expect(onOpenLesson).toHaveBeenCalledWith('caesar-rubikon');

    rerender(
      <MuseumView
        profile={createProfile([])}
        epochs={EPOCHS}
        artifacts={ARTIFACTS}
        lessons={LESSONS}
        today={TODAY}
        onOpenLesson={onOpenLesson}
        onStartDailyChallenge={vi.fn()}
      />,
    );

    expect(
      screen.getByText(/Du hast noch keine Epochen-Interessen gewählt/i),
    ).toBeInTheDocument();
  });

  it('zeigt Daily-Challenge-Startstatus sowie „Heute erledigt“ korrekt an', () => {
    const onStartDailyChallenge = vi.fn();
    const { rerender } = render(
      <MuseumView
        profile={createProfile(['antike'])}
        epochs={EPOCHS}
        artifacts={ARTIFACTS}
        lessons={LESSONS}
        today={TODAY}
        onOpenLesson={vi.fn()}
        onStartDailyChallenge={onStartDailyChallenge}
      />,
    );

    const dailySection = screen.getByRole('region', {
      name: 'Daily Challenge',
    });
    expect(dailySection).toHaveTextContent('Bereit für heute');
    expect(dailySection).toHaveTextContent('zählt für deinen Streak');

    fireEvent.click(
      within(dailySection).getByRole('button', {
        name: 'Daily Challenge starten',
      }),
    );
    expect(onStartDailyChallenge).toHaveBeenCalledTimes(1);

    rerender(
      <MuseumView
        profile={createProfile(['antike'], {
          completedDailyChallenges: [TODAY],
        })}
        epochs={EPOCHS}
        artifacts={ARTIFACTS}
        lessons={LESSONS}
        today={TODAY}
        onOpenLesson={vi.fn()}
        onStartDailyChallenge={onStartDailyChallenge}
      />,
    );

    expect(dailySection).toHaveTextContent('Heute erledigt');
    expect(
      within(dailySection).getByRole('button', { name: 'Erneut spielen' }),
    ).toBeInTheDocument();
  });
});

describe('DailyChallengeSession', () => {
  it('führt über Intro -> Start -> 60s-Timer -> QuestionRenderer -> Auswertung und speichert Streak über applyDailyChallengeResult', () => {
    vi.useFakeTimers();

    const pool = [
      createMcPoolItem('q-1', 'Caesar und der Rubikon', 'Erste Testfrage?', 20),
      createMcPoolItem('q-2', 'Karl der Große', 'Zweite Testfrage?', 25),
      createMcPoolItem('q-3', 'Römische Republik', 'Dritte Testfrage?', 15),
    ];

    let capturedResult: DailyChallengeResult | undefined;
    const onComplete = vi.fn((result: DailyChallengeResult) => {
      capturedResult = result;
    });
    const onExit = vi.fn();

    render(
      <DailyChallengeSession
        pool={pool}
        today={TODAY}
        hapticsEnabled={false}
        alreadyCompletedToday={false}
        onComplete={onComplete}
        onExit={onExit}
      />,
    );

    // Intro-Phase
    expect(screen.getByText('60-Sekunden-Runde')).toBeInTheDocument();
    expect(screen.getByText('Zählt für deinen Streak')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Starten' }));

    // Aktive Phase mit 60s-Timer
    expect(
      screen.getByLabelText('Verbleibende Zeit: 60 Sekunden'),
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(
      screen.getByLabelText('Verbleibende Zeit: 55 Sekunden'),
    ).toBeInTheDocument();

    // Ermittle aktive Frage (deterministisch rotiert)
    const activeHeading = screen.getByRole('heading', { level: 2 }).textContent;
    const matchedItem = pool.find(
      (entry) => entry.question.prompt === activeHeading,
    );
    expect(matchedItem).toBeDefined();

    const firstId = matchedItem!.question.id;
    expect(screen.getByText('Multiple Choice')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('radio', { name: `Richtige Antwort ${firstId}` }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    expect(
      screen.getByText(`Erklärung für ${firstId}.`),
    ).toBeInTheDocument();

    // Timer bis 0 ablaufen lassen
    act(() => {
      vi.advanceTimersByTime(55_000);
    });
    // Zusätzliche Zeit darf onComplete nicht erneut auslösen
    act(() => {
      vi.advanceTimersByTime(10_000);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(capturedResult).toBeDefined();
    expect(capturedResult!.date).toBe(TODAY);
    expect(capturedResult!.correctCount).toBe(1);
    expect(capturedResult!.totalAnswered).toBe(1);
    expect(capturedResult!.earnedXp).toBe(matchedItem!.question.xpReward);

    // Summary-Ansicht
    expect(screen.getByText('Zählt für deinen Streak')).toBeInTheDocument();
    expect(screen.getByText(`+${matchedItem!.question.xpReward}`)).toBeInTheDocument();

    // Nachweis mit echtem applyDailyChallengeResult aus src/features/learning/index.ts
    const initialProgress = createProgress({
      currentStreak: 2,
      longestStreak: 2,
      lastActiveDate: YESTERDAY,
      completedDailyChallenges: [],
    });
    const nextProgress = applyDailyChallengeResult(
      initialProgress,
      capturedResult!,
    );

    expect(nextProgress.currentStreak).toBe(3);
    expect(nextProgress.longestStreak).toBe(3);
    expect(nextProgress.completedDailyChallenges).toContain(TODAY);
    expect(nextProgress.totalXp).toBe(matchedItem!.question.xpReward);

    fireEvent.click(screen.getByRole('button', { name: 'Zurück zum Museum' }));
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it('ruft onComplete nicht auf, wenn vorzeitig mit 0 Antworten oder aktiv per X beendet wird', () => {
    vi.useFakeTimers();

    const pool = [
      createMcPoolItem('q-1', 'Caesar und der Rubikon', 'Erste Testfrage?', 20),
    ];
    const onComplete = vi.fn();
    const onExit = vi.fn();

    const { unmount } = render(
      <DailyChallengeSession
        pool={pool}
        today={TODAY}
        hapticsEnabled={false}
        alreadyCompletedToday
        onComplete={onComplete}
        onExit={onExit}
      />,
    );

    expect(
      screen.getByText('Heute bereits abgeschlossen – du kannst dennoch üben.'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Starten' }));
    fireEvent.click(
      screen.getByRole('button', { name: 'Daily Challenge beenden' }),
    );

    expect(onExit).toHaveBeenCalledTimes(1);
    expect(onComplete).not.toHaveBeenCalled();

    unmount();

    // Zweiter Durchlauf: eine Antwort geben und dann abbrechen
    const onComplete2 = vi.fn();
    const onExit2 = vi.fn();
    render(
      <DailyChallengeSession
        pool={pool}
        today={TODAY}
        hapticsEnabled={false}
        alreadyCompletedToday={false}
        onComplete={onComplete2}
        onExit={onExit2}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Starten' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Richtige Antwort q-1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(
      screen.getByRole('button', { name: 'Daily Challenge beenden' }),
    );

    expect(onExit2).toHaveBeenCalledTimes(1);
    expect(onComplete2).not.toHaveBeenCalled();
  });

  it('schließt nach der letzten Frage genau einmal ab und zeigt bei leerem Pool eine ruhige Meldung', () => {
    vi.useFakeTimers();

    const pool = [
      createMcPoolItem('q-solo', 'Caesar und der Rubikon', 'Einzige Frage?', 30),
    ];
    const onComplete = vi.fn();

    const { unmount } = render(
      <DailyChallengeSession
        pool={pool}
        today={TODAY}
        hapticsEnabled={false}
        alreadyCompletedToday={false}
        onComplete={onComplete}
        onExit={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Starten' }));
    fireEvent.click(
      screen.getByRole('radio', { name: 'Richtige Antwort q-solo' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Auswertung ansehen' }));

    act(() => {
      vi.advanceTimersByTime(65_000);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
    unmount();

    const onEmptyExit = vi.fn();
    render(
      <DailyChallengeSession
        pool={[]}
        today={TODAY}
        hapticsEnabled={false}
        alreadyCompletedToday={false}
        onComplete={vi.fn()}
        onExit={onEmptyExit}
      />,
    );

    expect(screen.getByText('Noch keine Fragen verfügbar')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Zurück zum Museum' }));
    expect(onEmptyExit).toHaveBeenCalledTimes(1);
  });

  it('rotiert den Fragenpool deterministisch für dasselbe Datum', () => {
    const pool = [
      createMcPoolItem('q-1', 'Lektion 1', 'Frage 1'),
      createMcPoolItem('q-2', 'Lektion 2', 'Frage 2'),
      createMcPoolItem('q-3', 'Lektion 3', 'Frage 3'),
      createMcPoolItem('q-4', 'Lektion 4', 'Frage 4'),
    ];

    const firstRender = render(
      <DailyChallengeSession
        pool={pool}
        today={TODAY}
        hapticsEnabled={false}
        alreadyCompletedToday={false}
        onComplete={vi.fn()}
        onExit={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Starten' }));
    const firstPrompt = screen.getByRole('heading', { level: 2 }).textContent;
    firstRender.unmount();

    render(
      <DailyChallengeSession
        pool={pool}
        today={TODAY}
        hapticsEnabled={false}
        alreadyCompletedToday={false}
        onComplete={vi.fn()}
        onExit={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Starten' }));
    const secondPrompt = screen.getByRole('heading', { level: 2 }).textContent;

    expect(secondPrompt).toBe(firstPrompt);
  });
});
