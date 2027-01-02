import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App.tsx';
import { ARTIFACTS, EPOCHS, LESSONS } from './data/index.ts';
import { historicalYearToSliderValue } from './features/lesson/index.ts';
import {
  CHRONOS_STORAGE_KEYS,
  createDefaultProfile,
  loadAppState,
  saveAppState,
} from './storage/index.ts';
import { STORAGE_SCHEMA_VERSION, type PersistedAppState } from './types/index.ts';
import { getTodayLocalDate } from './utils/localDate.ts';

function seedOnboardedState(overrides?: {
  reviewQuestionId?: string;
  reviewLessonId?: string;
  dailyGoalXp?: number;
}): PersistedAppState {
  const today = getTodayLocalDate();
  const profile = createDefaultProfile({
    id: 'prof_test_1',
    name: 'Clara',
    isGuest: false,
    onboardingCompleted: true,
    dailyGoalXp: overrides?.dailyGoalXp ?? 50,
  });

  if (overrides?.reviewQuestionId && overrides.reviewLessonId) {
    profile.progress.reviewQueue.push({
      questionId: overrides.reviewQuestionId,
      lessonId: overrides.reviewLessonId,
      stage: 0,
      dueDate: today,
      lapseCount: 0,
    });
  }

  const state: PersistedAppState = {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    activeProfileId: profile.id,
    profiles: [profile],
  };
  saveAppState(state);
  return state;
}

function mockMatchMedia(isDesktop: boolean): () => void {
  const originalMatchMedia = window.matchMedia;
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: vi.fn((query: string) => ({
      matches: isDesktop && query.includes('768px'),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
  return () => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  };
}

describe('App Integration (Phase 2)', () => {
  let restoreMatchMedia: (() => void) | null = null;

  beforeEach(() => {
    localStorage.clear();
    window.location.hash = '#/';
    restoreMatchMedia = mockMatchMedia(false);
  });

  afterEach(() => {
    restoreMatchMedia?.();
    restoreMatchMedia = null;
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('zeigt beim ersten Start das Gast-Onboarding und öffnet danach alle 5 Tabs mit >= 48px Touch-Zielen', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Geschichte verstehen, Schritt für Schritt\./i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('navigation', { name: 'Hauptnavigation' }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Als Gast starten' }));

    const nav = screen.getByRole('navigation', { name: 'Hauptnavigation' });
    expect(nav.getAttribute('style') ?? '').toContain(
      'env(safe-area-inset-bottom)',
    );

    const tabLabels = ['Kurse', 'Start', 'Zeitachse', 'Museum', 'Völker', 'KI', 'Profil'];
    for (const label of tabLabels) {
      const link = screen.getByRole('link', { name: label });
      expect(link).toBeInTheDocument();
      expect(link.className).toContain('min-h-14');
      expect(link.className).toContain('min-w-12');
    }

    expect(
      screen.getByRole('heading', { level: 1, name: 'Willkommen, Gast' }),
    ).toBeInTheDocument();
  });

  it('erstellt im persönlichen Onboarding ein Profil mit synchronisiertem Tagesziel', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Persönliches Profil anlegen' }),
    );
    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: 'Elena' },
    });
    fireEvent.click(screen.getByRole('button', { name: /80 XP/i }));
    fireEvent.click(
      screen.getByRole('button', { name: /Profil erstellen & starten/i }),
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Willkommen, Elena' }),
    ).toBeInTheDocument();
    expect(screen.getByText('0 / 80 XP')).toBeInTheDocument();

    const persisted = loadAppState();
    const activeProfile = persisted.profiles.find(
      (profile) => profile.id === persisted.activeProfileId,
    );
    expect(persisted.profiles).toHaveLength(1);
    expect(activeProfile?.name).toBe('Elena');
    expect(activeProfile?.isGuest).toBe(false);
    expect(activeProfile?.onboardingCompleted).toBe(true);
    expect(activeProfile?.preferences.dailyGoalXp).toBe(80);
    expect(activeProfile?.progress.dailyGoalXp).toBe(80);
  });

  it('verdrahtet alle 7 Tabs (Kurse, Start, Zeitachse, Museum, Völker, KI, Profil inkl. KI-Einstellungen)', () => {
    seedOnboardedState();
    render(<App />);

    // Kurse: eigenes Themen-Pfade-Abteil
    fireEvent.click(screen.getByRole('link', { name: 'Kurse' }));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Kurse & Themen-Pfade/i,
      }),
    ).toBeInTheDocument();

    // Zeitachse: alle 6 Epochen mit Lektionen befüllt
    fireEvent.click(screen.getByRole('link', { name: 'Zeitachse' }));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Zeitachse',
      }),
    ).toBeInTheDocument();
    for (const epoch of EPOCHS) {
      expect(
        screen.getByRole('heading', { level: 2, name: epoch.name }),
      ).toBeInTheDocument();
    }
    expect(screen.queryByText('Bald verfügbar')).not.toBeInTheDocument();

    // Völker: Suche + Epochen-Filter
    fireEvent.click(screen.getByRole('link', { name: 'Völker' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Völker entdecken' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('searchbox', {
        name: /Völker und Lektionen durchsuchen/i,
      }),
    ).toBeInTheDocument();
    const filterGroup = screen.getByRole('group', {
      name: 'Nach Epoche filtern',
    });
    expect(
      within(filterGroup).getByRole('button', { name: 'Alle' }),
    ).toBeInTheDocument();

    // Museum: beide Artefakte + Daily Challenge
    fireEvent.click(screen.getByRole('link', { name: 'Museum' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Museum' }),
    ).toBeInTheDocument();
    for (const artifact of ARTIFACTS) {
      expect(
        screen.getByRole('heading', { level: 3, name: artifact.title }),
      ).toBeInTheDocument();
    }
    expect(
      screen.getByRole('button', { name: /Daily Challenge starten/i }),
    ).toBeInTheDocument();

    // KI: eigenständige KI-Seite im Homescreen
    fireEvent.click(screen.getByRole('link', { name: 'KI' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Geschichte im Gespräch' }),
    ).toBeInTheDocument();

    // Profil: ProfileView + AiSettingsPanel
    fireEvent.click(screen.getByRole('link', { name: 'Profil' }));
    expect(
      screen.getByRole('region', { name: 'Aktives Profil' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Datensicherung' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'KI-Einstellungen' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Google Gemini API' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'OpenRouter' }),
    ).toBeInTheDocument();
  });

  it('zeigt nach einer falschen Antwort in Caesar und der Rubikon „Nächste Wiederholung: morgen (1)“ auf Start', () => {
    seedOnboardedState();
    const caesarLesson = LESSONS.find((lesson) => lesson.id === 'caesar-rubikon');
    if (!caesarLesson) {
      throw new Error('Caesar-Lektion fehlt in LESSONS.');
    }

    render(<App />);
    const caesarCard = screen
      .getByRole('heading', { name: 'Caesar und der Rubikon' })
      .closest('article');
    if (!caesarCard) {
      throw new Error('Caesar-Karte fehlt auf Start.');
    }
    fireEvent.click(
      within(caesarCard).getByRole('button', {
        name: /Weiterlernen|Erneut öffnen/i,
      }),
    );

    for (let i = 0; i < caesarLesson.briefingCards.length - 1; i += 1) {
      fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    }
    fireEvent.click(screen.getByRole('button', { name: 'Zu den Fragen' }));

    // Frage 1 falsch beantworten
    fireEvent.click(
      screen.getByRole('radio', {
        name: /Er zitiert ausführlich eine göttliche Erscheinung am Flussufer/i,
      }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 2 richtig
    fireEvent.click(screen.getByRole('button', { name: 'Mythos' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 3 richtig
    fireEvent.click(
      screen.getByRole('button', { name: /Beginn des Gallischen Krieges/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Belagerung und Fall von Alesia/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Überschreitung des Rubikon/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Ermordung Caesars/i }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 4 richtig
    const slider = screen.getByRole('slider', { name: 'Jahr auswählen' });
    fireEvent.change(slider, {
      target: { value: String(historicalYearToSliderValue(-49)) },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 5 richtig
    const causeEffectQuestion = caesarLesson.questions[4];
    if (causeEffectQuestion.type !== 'cause_effect') {
      throw new Error('Erwartete cause_effect-Frage als Frage 5.');
    }
    for (const pair of causeEffectQuestion.pairs) {
      fireEvent.click(screen.getByRole('button', { name: pair.cause }));
      fireEvent.click(screen.getByRole('button', { name: pair.effect }));
    }
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen (4/4)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Fragen 6 & 7: Bildfragen (image_choice) richtig beantworten
    const q6 = caesarLesson.questions[5];
    if (q6.type !== 'image_choice') {
      throw new Error('Erwartete image_choice-Frage als Frage 6.');
    }
    const q6Correct = q6.options.find((opt) => opt.id === q6.correctOptionId)!;
    fireEvent.click(screen.getByRole('radio', { name: new RegExp(q6Correct.text.slice(0, 20), 'i') }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    const q7 = caesarLesson.questions[6];
    if (q7.type !== 'image_choice') {
      throw new Error('Erwartete image_choice-Frage als Frage 7.');
    }
    const q7Correct = q7.options.find((opt) => opt.id === q7.correctOptionId)!;
    fireEvent.click(screen.getByRole('radio', { name: new RegExp(q7Correct.text.slice(0, 20), 'i') }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 8: Lückentext (cloze_chips) richtig
    const q8Wordbank = screen.getByRole('group', { name: 'Wortbank' });
    fireEvent.click(within(q8Wordbank).getByRole('button', { name: 'Bellum Civile' }));
    fireEvent.click(within(q8Wordbank).getByRole('button', { name: 'Sueton' }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 9: Zwei-Körbe-Sortierung (two_bucket_sort) richtig
    const q9 = caesarLesson.questions[8];
    if (q9.type !== 'two_bucket_sort') {
      throw new Error('Erwartete two_bucket_sort-Frage als Frage 9.');
    }
    for (let i = 0; i < q9.items.length; i += 1) {
      const cardText = screen.getByTestId('two-bucket-active-card').textContent;
      const item = q9.items.find((entry) => entry.text === cardText)!;
      const bucket = q9.buckets.find((b) => b.id === item.bucketId)!;
      fireEvent.click(screen.getByRole('button', { name: bucket.label }));
    }
    fireEvent.click(screen.getByRole('button', { name: `Prüfen (${q9.items.length}/${q9.items.length})` }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 10: Paare verbinden (pair_matching) fehlerfrei
    const q10 = caesarLesson.questions[9];
    if (q10.type !== 'pair_matching') {
      throw new Error('Erwartete pair_matching-Frage als Frage 10.');
    }
    for (const pair of q10.pairs) {
      fireEvent.click(screen.getByRole('button', { name: pair.left }));
      fireEvent.click(screen.getByRole('button', { name: pair.right }));
    }
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // In-Session-Retry von Frage 1 (ohne Extra-XP; Erstfehler bleibt für morgen vorgemerkt)
    expect(screen.getByText(/Wiederholung · 1 von 1/i)).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('radio', {
        name: /Er erwähnt weder den Namen des Flusses noch den Ausspruch/i,
      }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Abschließen' }));

    fireEvent.click(
      screen.getByRole('button', { name: 'Zurück zur Übersicht' }),
    );
    expect(
      screen.getByText('Nächste Wiederholung: morgen (1)'),
    ).toBeInTheDocument();
  });

  it('führt /daily-challenge aus, schließt die 60s-Runde ab und erhöht den Streak auf 1', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 3, 10, 10, 0, 0));
    seedOnboardedState();
    window.location.hash = '#/daily-challenge';

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Starten' }));

    expect(screen.getByText('60 s')).toBeInTheDocument();

    // Beantwortet die erste angezeigte Frage unabhängig vom tagesbasierten Rotations-Offset
    const faktButton = screen.queryByRole('button', { name: 'Fakt' });
    const radios = screen.queryAllByRole('radio');
    const yearSlider = screen.queryByRole('slider', { name: 'Jahr auswählen' });
    if (faktButton) {
      fireEvent.click(faktButton);
    } else if (radios.length > 0) {
      fireEvent.click(radios[0]);
      fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    } else if (yearSlider) {
      fireEvent.change(yearSlider, { target: { value: '0' } });
      fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    } else {
      // cause_effect oder timeline_order: gezielt über Kontext + Frage lösen
      const heading = screen.getByRole('heading', { level: 2 }).textContent ?? '';
      const matched = LESSONS.flatMap((l) =>
        l.questions.map((q) => ({ lesson: l, question: q })),
      ).find(
        ({ lesson, question }) =>
          question.prompt === heading &&
          screen.queryByText(lesson.title) !== null,
      )?.question;
      if (matched?.type === 'cause_effect') {
        for (const pair of matched.pairs) {
          fireEvent.click(screen.getByRole('button', { name: pair.cause }));
          fireEvent.click(screen.getByRole('button', { name: pair.effect }));
        }
        fireEvent.click(
          screen.getByRole('button', {
            name: `Prüfen (${matched.pairs.length}/${matched.pairs.length})`,
          }),
        );
      } else if (matched?.type === 'timeline_order') {
        for (const id of matched.correctOrderIds) {
          const item = matched.items.find((entry) => entry.id === id);
          if (item) {
            fireEvent.click(screen.getByRole('button', { name: item.label }));
          }
        }
        fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
      } else if (matched?.type === 'cloze_chips') {
        const wordbank = screen.getByRole('group', { name: 'Wortbank' });
        for (const gap of matched.gaps) {
          const chip = matched.chips.find((c) => c.id === gap.correctChipId);
          if (chip) {
            fireEvent.click(within(wordbank).getByRole('button', { name: chip.text }));
          }
        }
        fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
      } else if (matched?.type === 'two_bucket_sort') {
        for (let i = 0; i < matched.items.length; i += 1) {
          const cardText = screen.getByTestId('two-bucket-active-card').textContent;
          const item = matched.items.find((entry) => entry.text === cardText);
          const bucket = matched.buckets.find((b) => b.id === item?.bucketId);
          if (bucket) {
            fireEvent.click(screen.getByRole('button', { name: bucket.label }));
          }
        }
        fireEvent.click(
          screen.getByRole('button', {
            name: `Prüfen (${matched.items.length}/${matched.items.length})`,
          }),
        );
      } else if (matched?.type === 'pair_matching') {
        for (const pair of matched.pairs) {
          fireEvent.click(screen.getByRole('button', { name: pair.left }));
          fireEvent.click(screen.getByRole('button', { name: pair.right }));
        }
      }
    }

    expect(screen.getByRole('button', { name: 'Nächste Frage' })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(60_000);
    });

    expect(
      screen.getByRole('heading', { level: 1, name: 'Auswertung' }),
    ).toBeInTheDocument();
    const resultRegion = screen.getByRole('region', {
      name: 'Ergebnis der Daily Challenge',
    });
    expect(within(resultRegion).getByText('Beantwortet').previousElementSibling).toHaveTextContent('1');

    const persisted = loadAppState();
    expect(persisted.profiles[0].progress.currentStreak).toBe(1);
    expect(persisted.profiles[0].progress.completedDailyChallenges).toContain(
      '2026-04-10',
    );
  });

  it('verdrahtet lokale MP3 in AudioNarrationBar samt Fallback auf Web Speech und öffnet/schließt AiChatDrawer per Escape', () => {
    seedOnboardedState();
    const { container } = render(<App />);

    const caesarCard = screen
      .getByRole('heading', { name: 'Caesar und der Rubikon' })
      .closest('article');
    if (!caesarCard) {
      throw new Error('Caesar-Karte fehlt auf Start.');
    }
    fireEvent.click(
      within(caesarCard).getByRole('button', {
        name: /Weiterlernen|Erneut öffnen/i,
      }),
    );

    const audioRegion = screen.getByRole('region', { name: 'Vorlesen' });
    expect(audioRegion).toBeInTheDocument();
    const audioElement = container.querySelector('audio');
    expect(audioElement).not.toBeNull();
    expect(audioElement?.getAttribute('src') ?? '').toContain(
      'audio/caesar-card-1.mp3',
    );
    expect(
      within(audioRegion).getByRole('slider', { name: 'Wiedergabeposition' }),
    ).toBeInTheDocument();

    // Bei MP3-Ladefehler fällt die Leiste sauber auf Web Speech zurück
    fireEvent.error(audioElement!);
    expect(within(audioRegion).queryByRole('slider')).not.toBeInTheDocument();
    expect(
      within(audioRegion).queryByRole('button', { name: 'Pause' }),
    ).not.toBeInTheDocument();

    const askButton = screen.getByRole('button', { name: 'KI fragen' });
    expect(askButton).toBeInTheDocument();

    fireEvent.click(askButton);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('startet Caesar und der Rubikon mit gekapseltem Theme data-theme="rom" ohne Hauptnavigation', () => {
    seedOnboardedState();
    render(<App />);

    const caesarCard = screen
      .getByRole('heading', { name: 'Caesar und der Rubikon' })
      .closest('article');
    if (!caesarCard) {
      throw new Error('Caesar-Karte fehlt auf Start.');
    }
    fireEvent.click(
      within(caesarCard).getByRole('button', {
        name: /Weiterlernen|Erneut öffnen/i,
      }),
    );

    const themedContainer = document.querySelector('.lesson-theme-scope');
    expect(themedContainer).toHaveAttribute('data-theme', 'rom');
    expect(
      screen.queryByRole('navigation', { name: 'Hauptnavigation' }),
    ).not.toBeInTheDocument();
  });

  it('zeigt bei unbekannter Lektions-ID eine ruhige Fehlermeldung mit Rückweg', () => {
    seedOnboardedState();
    window.location.hash = '#/lektion/nicht-vorhanden';
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Lektion nicht gefunden' }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Zurück zur Übersicht' }),
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'Willkommen, Clara' }),
    ).toBeInTheDocument();
  });

  it('zeigt „Heute wiederholen (1)“, führt ReviewSession aus und erhöht XP samt Abschlussansicht', () => {
    seedOnboardedState({
      reviewQuestionId: 'caesar-q-2',
      reviewLessonId: 'caesar-rubikon',
    });
    render(<App />);

    const reviewButton = screen.getByRole('button', {
      name: /Heute wiederholen \(1\)/i,
    });
    fireEvent.click(reviewButton);

    expect(
      screen.queryByRole('navigation', { name: 'Hauptnavigation' }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Aufgabe 1 von 1')).toBeInTheDocument();
    expect(screen.getByText('Caesar und der Rubikon')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Mythos' }));
    fireEvent.click(screen.getByRole('button', { name: 'Abschließen' }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'Erinnerung gefestigt' }),
    ).toBeInTheDocument();
    expect(screen.getByText('+15')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Zurück zur Übersicht' }),
    );

    expect(screen.getByText('15 / 50 XP')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Keine Wiederholungen fällig',
      }),
    ).toBeInTheDocument();
  });

  it('zeigt auf /wiederholen ohne fällige Fragen die leere redaktionelle Ansicht', () => {
    seedOnboardedState();
    window.location.hash = '#/wiederholen';
    render(<App />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Keine Wiederholungen fällig',
      }),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: 'Zurück zur Übersicht' }),
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'Willkommen, Clara' }),
    ).toBeInTheDocument();
  });

  it('erhöht XP und markiert die Lektion nach vollständigem Durchspielen von Caesar und der Rubikon', () => {
    seedOnboardedState();
    const caesarLesson = LESSONS.find((lesson) => lesson.id === 'caesar-rubikon');
    if (!caesarLesson) {
      throw new Error('Caesar-Lektion fehlt in LESSONS.');
    }

    render(<App />);
    const caesarCard = screen
      .getByRole('heading', { name: 'Caesar und der Rubikon' })
      .closest('article');
    if (!caesarCard) {
      throw new Error('Caesar-Karte fehlt auf Start.');
    }
    fireEvent.click(
      within(caesarCard).getByRole('button', {
        name: /Weiterlernen|Erneut öffnen/i,
      }),
    );

    // Briefing-Karten durchklicken
    for (let i = 0; i < caesarLesson.briefingCards.length - 1; i += 1) {
      fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    }
    fireEvent.click(screen.getByRole('button', { name: 'Zu den Fragen' }));

    // Frage 1: Multiple Choice (+20 XP)
    fireEvent.click(
      screen.getByRole('radio', {
        name: /Er erwähnt weder den Namen des Flusses noch den Ausspruch/i,
      }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 2: Fakt oder Mythos (+15 XP)
    fireEvent.click(screen.getByRole('button', { name: 'Mythos' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 3: Zeitstrahl ordnen (+25 XP)
    fireEvent.click(
      screen.getByRole('button', { name: /Beginn des Gallischen Krieges/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Belagerung und Fall von Alesia/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Überschreitung des Rubikon/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Ermordung Caesars/i }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 4: Jahr schätzen (-49 = 49 v. Chr., +25 XP)
    const slider = screen.getByRole('slider', { name: 'Jahr auswählen' });
    fireEvent.change(slider, {
      target: { value: String(historicalYearToSliderValue(-49)) },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 5: Ursache & Wirkung (+30 XP)
    const causeEffectQuestion = caesarLesson.questions[4];
    if (causeEffectQuestion.type !== 'cause_effect') {
      throw new Error('Erwartete cause_effect-Frage als Frage 5.');
    }
    for (const pair of causeEffectQuestion.pairs) {
      fireEvent.click(screen.getByRole('button', { name: pair.cause }));
      fireEvent.click(screen.getByRole('button', { name: pair.effect }));
    }
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen (4/4)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 6: Bildfrage Elefanten-Denar (+20 XP)
    const q6 = caesarLesson.questions[5];
    if (q6.type !== 'image_choice') {
      throw new Error('Erwartete image_choice-Frage als Frage 6.');
    }
    const q6Correct = q6.options.find((opt) => opt.id === q6.correctOptionId)!;
    fireEvent.click(screen.getByRole('radio', { name: new RegExp(q6Correct.text.slice(0, 20), 'i') }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 7: Bildfrage Tusculum-Porträt (+20 XP)
    const q7 = caesarLesson.questions[6];
    if (q7.type !== 'image_choice') {
      throw new Error('Erwartete image_choice-Frage als Frage 7.');
    }
    const q7Correct = q7.options.find((opt) => opt.id === q7.correctOptionId)!;
    fireEvent.click(screen.getByRole('radio', { name: new RegExp(q7Correct.text.slice(0, 20), 'i') }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 8: Lückentext (+20 XP)
    const q8Wordbank = screen.getByRole('group', { name: 'Wortbank' });
    fireEvent.click(within(q8Wordbank).getByRole('button', { name: 'Bellum Civile' }));
    fireEvent.click(within(q8Wordbank).getByRole('button', { name: 'Sueton' }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 9: Zwei-Körbe-Sortierung (+20 XP)
    const q9 = caesarLesson.questions[8];
    if (q9.type !== 'two_bucket_sort') {
      throw new Error('Erwartete two_bucket_sort-Frage als Frage 9.');
    }
    for (let i = 0; i < q9.items.length; i += 1) {
      const cardText = screen.getByTestId('two-bucket-active-card').textContent;
      const item = q9.items.find((entry) => entry.text === cardText)!;
      const bucket = q9.buckets.find((b) => b.id === item.bucketId)!;
      fireEvent.click(screen.getByRole('button', { name: bucket.label }));
    }
    fireEvent.click(screen.getByRole('button', { name: `Prüfen (${q9.items.length}/${q9.items.length})` }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 10: Paare verbinden (+25 XP)
    const q10 = caesarLesson.questions[9];
    if (q10.type !== 'pair_matching') {
      throw new Error('Erwartete pair_matching-Frage als Frage 10.');
    }
    for (const pair of q10.pairs) {
      fireEvent.click(screen.getByRole('button', { name: pair.left }));
      fireEvent.click(screen.getByRole('button', { name: pair.right }));
    }
    fireEvent.click(screen.getByRole('button', { name: 'Abschließen' }));

    expect(screen.getByText('+220')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Zurück zur Übersicht' }),
    );
    expect(screen.getByText('220 / 50 XP')).toBeInTheDocument();
    expect(screen.getByText('Abgeschlossen')).toBeInTheDocument();

    const persisted = loadAppState();
    expect(persisted.profiles[0].progress.totalXp).toBe(220);
    expect(
      persisted.profiles[0].progress.completedLessons['caesar-rubikon'],
    ).toBeDefined();
  });

  it('zeigt bei QuotaExceededError einen nicht blockierenden Hinweisbanner mit Schließen-Button', () => {
    const originalSetItem = Storage.prototype.setItem;
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (
      this: Storage,
      key: string,
      value: string,
    ) {
      if (key === CHRONOS_STORAGE_KEYS.APP_STATE) {
        throw new DOMException('Quota exceeded', 'QuotaExceededError');
      }
      originalSetItem.call(this, key, value);
    });

    render(<App />);

    expect(
      screen.getByText(/Der lokale Gerätespeicher ist voll/i),
    ).toBeInTheDocument();

    // App bleibt weiter nutzbar
    fireEvent.click(screen.getByRole('button', { name: 'Als Gast starten' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Willkommen, Gast' }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Speicherhinweis schließen' }),
    );
    expect(
      screen.queryByText(/Der lokale Gerätespeicher ist voll/i),
    ).not.toBeInTheDocument();
  });

  it('rendert ab Desktop-Breite (>= 768px) die linke Sidebar statt Bottom-Tab-Bar', () => {
    seedOnboardedState();
    const restoreDesktop = mockMatchMedia(true);

    try {
      render(<App />);
      const nav = screen.getByRole('navigation', { name: 'Hauptnavigation' });
      expect(nav.closest('aside')).not.toBeNull();
      expect(screen.getByRole('link', { name: 'KI' })).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: 'Kurse' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: 'Zeitachse' }),
      ).toBeInTheDocument();
    } finally {
      restoreDesktop();
    }
  });

  it('wertet #/pfade?land=italien als aktiven Länderfilter aus und behält das barrierefreie Label Zeitachse', () => {
    seedOnboardedState();
    window.location.hash = '#/pfade?land=italien';

    render(<App />);

    expect(
      screen.getByRole('link', { name: 'Zeitachse' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Italien', pressed: true }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Italien: Geschichte, Kirchen & Kunst/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Das Römische Reich/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', {
        name: /Ur- und Frühgeschichte der Menschheit/i,
      }),
    ).not.toBeInTheDocument();
  });

  it('öffnet das 85-Sekunden-Erklärvideo aus dem Profil ohne Autoplay und mit preload="none"', () => {
    seedOnboardedState();
    window.location.hash = '#/profil';

    render(<App />);

    const openBtn = screen.getByRole('button', {
      name: /Chronos kennenlernen \(ca\. 85 Sek\.\)/i,
    });
    fireEvent.click(openBtn);

    const dialog = screen.getByRole('dialog', {
      name: 'Chronos Vorstellungsvideo',
    });
    expect(
      within(dialog).getByText('Chronos kennenlernen (ca. 85 Sek.)'),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(
        /Erklärvideo \(KI-Stimme & KI-Szenen \+ echte App-Ansichten\)/i,
      ),
    ).toBeInTheDocument();
    const videoEl = dialog.querySelector('video');
    expect(videoEl).not.toBeNull();
    expect(videoEl?.getAttribute('preload')).toBe('none');
    expect(videoEl?.hasAttribute('autoplay')).toBe(false);
  });
});
