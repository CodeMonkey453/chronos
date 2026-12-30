import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App.tsx';
import { LESSONS } from './data/index.ts';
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

describe('App Integration (Phase 1)', () => {
  beforeEach(() => {
    localStorage.clear();
    window.location.hash = '#/';
  });

  afterEach(() => {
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

    const tabLabels = ['Start', 'Timeline', 'Völker', 'Museum', 'Profil'];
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
    expect(persisted.profiles).toHaveLength(2);
    expect(activeProfile?.name).toBe('Elena');
    expect(activeProfile?.isGuest).toBe(false);
    expect(activeProfile?.onboardingCompleted).toBe(true);
    expect(activeProfile?.preferences.dailyGoalXp).toBe(80);
    expect(activeProfile?.progress.dailyGoalXp).toBe(80);
  });

  it('navigiert zwischen Timeline, Museum und Profil (ProfileView)', () => {
    seedOnboardedState();
    render(<App />);

    fireEvent.click(screen.getByRole('link', { name: 'Timeline' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Timeline' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Museum' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Museum' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Profil' }));
    expect(
      screen.getByRole('region', { name: 'Aktives Profil' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Datensicherung' }),
    ).toBeInTheDocument();
  });

  it('startet Caesar und der Rubikon mit gekapseltem Theme data-theme="rom" ohne Hauptnavigation', () => {
    seedOnboardedState();
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: /Caesar und der Rubikon/i }),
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
        level: 2,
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
    fireEvent.click(
      screen.getByRole('button', { name: /Caesar und der Rubikon/i }),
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
    fireEvent.click(screen.getByRole('button', { name: 'Abschließen' }));

    expect(screen.getByText('+115')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Zurück zur Übersicht' }),
    );
    expect(screen.getByText('115 / 50 XP')).toBeInTheDocument();
    expect(screen.getByText('Abgeschlossen')).toBeInTheDocument();

    const persisted = loadAppState();
    expect(persisted.profiles[0].progress.totalXp).toBe(115);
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
});
