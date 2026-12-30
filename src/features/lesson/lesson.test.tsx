import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type {
  BriefingCard,
  CauseEffectQuestion,
  ClozeChipsQuestion,
  FactOrMythQuestion,
  ImageChoiceQuestion,
  Lesson,
  LessonResult,
  MultipleChoiceQuestion,
  OddOneOutQuestion,
  PairMatchingQuestion,
  QuestionEvaluation,
  QuoteDetectiveQuestion,
  ReviewResult,
  SourceReference,
  TimelineOrderQuestion,
  TwoBucketSortQuestion,
  YearSliderQuestion,
} from '../../types/index.ts';
import { getTodayLocalDate } from '../../utils/localDate.ts';
import { yearDistance } from '../../utils/yearMath.ts';
import {
  BriefingDeck,
  CauseEffectView,
  ClozeChipsView,
  evaluateYearSlider,
  FactOrMythView,
  getShuffledChoiceOptions,
  historicalYearToSliderValue,
  ImageChoiceView,
  LessonSession,
  MultipleChoiceView,
  OddOneOutView,
  PairMatchingView,
  QuestionRenderer,
  QuoteDetectiveView,
  ReviewSession,
  sliderValueToHistoricalYear,
  TimelineOrderView,
  triggerHaptic,
  TwoBucketSortView,
  YearSliderView,
} from './index.ts';

const SAMPLE_SOURCES: readonly SourceReference[] = [
  {
    id: 'src-caesar',
    author: 'Gaius Iulius Caesar',
    title: 'Commentarii de bello civili',
    passage: 'Buch I, 7–8',
    yearOrPeriod: '49 v. Chr.',
    note: 'Zeitgenössische Eigendarstellung.',
  },
  {
    id: 'src-sueton',
    author: 'Sueton',
    title: 'De vita Caesarum',
    passage: 'Divus Iulius, 31–33',
    yearOrPeriod: 'um 120 n. Chr.',
  },
];

const SAMPLE_MC: MultipleChoiceQuestion = {
  id: 'q-mc-1',
  lessonId: 'les-rom-1',
  type: 'multiple_choice',
  prompt: 'Welchen Fluss überquerte Caesar im Jahr 49 v. Chr.?',
  options: [
    { id: 'opt-a', text: 'Po' },
    { id: 'opt-b', text: 'Rubikon' },
    { id: 'opt-c', text: 'Tiber' },
  ],
  correctOptionId: 'opt-b',
  explanation: 'Der Rubikon bildete die Grenze zwischen Gallia Cisalpina und Italien.',
  sourceIds: ['src-sueton'],
  xpReward: 15,
};

const SAMPLE_FM: FactOrMythQuestion = {
  id: 'q-fm-1',
  lessonId: 'les-rom-1',
  type: 'fact_or_myth',
  prompt: 'Prüfe die folgende Aussage zur römischen Republik.',
  statement: 'Die römische Republik hatte zwei Konsuln an der Spitze.',
  isFact: true,
  explanation: 'Die Annuität und Kollegialität zweier Konsuln sollten Alleinherrschaft verhindern.',
  sourceIds: ['src-caesar'],
  xpReward: 10,
};

const SAMPLE_TIMELINE: TimelineOrderQuestion = {
  id: 'q-tl-1',
  lessonId: 'les-rom-1',
  type: 'timeline_order',
  prompt: 'Ordne die Ereignisse chronologisch.',
  items: [
    { id: 'ev-1', label: 'Zwölftafelgesetz', year: -450, yearLabel: 'um 450 v. Chr.' },
    { id: 'ev-2', label: 'Überschreitung des Rubikon', year: -49 },
    { id: 'ev-3', label: 'Prinzipat unter Augustus', year: -27 },
  ],
  correctOrderIds: ['ev-1', 'ev-2', 'ev-3'],
  explanation: 'Die Zwölftafeln stammen aus der frühen Republik, der Rubikon-Übergang markiert den Bürgerkrieg, Augustus begründet das Prinzipat.',
  sourceIds: ['src-caesar'],
  xpReward: 20,
};

const SAMPLE_SLIDER: YearSliderQuestion = {
  id: 'q-ys-1',
  lessonId: 'les-rom-1',
  type: 'year_slider',
  prompt: 'Wann überschritt Caesar den Rubikon?',
  minYear: -55,
  maxYear: -43,
  correctYear: -49,
  exactTolerance: 0,
  partialTolerance: 2,
  explanation: 'Die Überschreitung erfolgte im Januar 49 v. Chr.',
  sourceIds: ['src-caesar', 'src-sueton'],
  uncertainty: {
    summary: 'Das genaue Tagesdatum im Januar ist in der Forschung umstritten.',
  },
  xpReward: 20,
};

const SAMPLE_BOUNDARY_SLIDER: YearSliderQuestion = {
  id: 'q-ys-boundary',
  lessonId: 'les-rom-1',
  type: 'year_slider',
  prompt: 'Schätze den Epochenübergang.',
  minYear: -3,
  maxYear: 3,
  correctYear: 1,
  exactTolerance: 0,
  partialTolerance: 1,
  explanation: 'Auf 1 v. Chr. folgt unmittelbar 1 n. Chr.; ein Jahr 0 existiert nicht.',
  sourceIds: [],
  xpReward: 15,
};

const SAMPLE_CAUSE_EFFECT: CauseEffectQuestion = {
  id: 'q-ce-1',
  lessonId: 'les-rom-1',
  type: 'cause_effect',
  prompt: 'Ordne Ursachen und Wirkungen zu.',
  pairs: [
    { id: 'ce-a', cause: 'Senatsbeschluss gegen Caesar', effect: 'Marsch über den Rubikon' },
    { id: 'ce-b', cause: 'Ermordung Caesars', effect: 'Neuer Bürgerkrieg' },
    { id: 'ce-c', cause: 'Sieg bei Actium', effect: 'Alleinherrschaft des Octavian' },
  ],
  explanation: 'Jeder politische Einschnitt löste eine direkte Gegenreaktion aus.',
  sourceIds: ['src-sueton'],
  xpReward: 20,
};

const SAMPLE_BRIEFING: readonly BriefingCard[] = [
  {
    id: 'b-1',
    yearLabel: '49 v. Chr.',
    title: 'Der Weg an den Rubikon',
    body: 'Im Winter 49 v. Chr. spitzte sich der Konflikt zwischen Caesar und dem Senat zu.',
    keyTakeaway: 'Die Grenze galt als rechtliches Symbol der Republik.',
    uncertainty: {
      summary: 'Die berühmten Worte sollen erst später literarisch verdichtet worden sein.',
      details: 'Antike Autoren zitieren den Ausspruch leicht unterschiedlich.',
    },
    sourceIds: ['src-caesar', 'src-sueton'],
  },
  {
    id: 'b-2',
    yearLabel: '44 v. Chr.',
    title: 'Iden des März',
    body: 'Die Verschwörung gegen Caesar beendete die Diktatur, stellte die alte Ordnung aber nicht wieder her.',
    sourceIds: ['src-sueton'],
  },
];

const SAMPLE_LESSON: Lesson = {
  id: 'les-rom-1',
  civilizationId: 'civ-rom',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 1,
  title: 'Der Übergang zur Monarchie',
  subtitle: 'Von der Krise der späten Republik bis zum Rubikon.',
  periodLabel: '50–27 v. Chr.',
  estimatedMinutes: 6,
  briefingCards: SAMPLE_BRIEFING,
  questions: [SAMPLE_MC, SAMPLE_FM],
  sources: SAMPLE_SOURCES,
};

const originalVibrateDescriptor = Object.getOwnPropertyDescriptor(
  navigator,
  'vibrate',
);

afterEach(() => {
  if (originalVibrateDescriptor) {
    Object.defineProperty(navigator, 'vibrate', originalVibrateDescriptor);
  } else {
    Reflect.deleteProperty(navigator, 'vibrate');
  }
  vi.restoreAllMocks();
});

describe('haptics', () => {
  it('respektiert enabled=false und wirft nicht bei fehlender oder werfender vibrate-API', () => {
    const vibrateMock = vi.fn(() => true);
    Object.defineProperty(navigator, 'vibrate', {
      value: vibrateMock,
      configurable: true,
    });

    triggerHaptic('success', false);
    expect(vibrateMock).not.toHaveBeenCalled();

    triggerHaptic('success', true);
    expect(vibrateMock).toHaveBeenCalledTimes(1);

    Object.defineProperty(navigator, 'vibrate', {
      value: undefined,
      configurable: true,
    });
    expect(() => triggerHaptic('error', true)).not.toThrow();

    Object.defineProperty(navigator, 'vibrate', {
      value: () => {
        throw new Error('Blocked');
      },
      configurable: true,
    });
    expect(() => triggerHaptic('tap', true)).not.toThrow();
  });
});

describe('yearSliderScoring', () => {
  it('schließt das Jahr 0 mathematisch aus und berechnet korrekte Abstände', () => {
    expect(yearDistance(-1, 1)).toBe(1);
    expect(historicalYearToSliderValue(1)).toBe(1);
    expect(historicalYearToSliderValue(-1)).toBe(0);
    expect(sliderValueToHistoricalYear(1)).toBe(1);
    expect(sliderValueToHistoricalYear(0)).toBe(-1);
    expect(sliderValueToHistoricalYear(-0.2)).toBe(-1);
    expect(sliderValueToHistoricalYear(-1)).toBe(-2);

    for (let astro = -5; astro <= 5; astro += 1) {
      expect(sliderValueToHistoricalYear(astro)).not.toBe(0);
    }
  });

  it('bewertet exakt, teilweise (0.5) und falsch', () => {
    expect(evaluateYearSlider(SAMPLE_SLIDER, -49)).toMatchObject({
      questionId: 'q-ys-1',
      isCorrect: true,
      scoreRatio: 1,
      earnedXp: 20,
    });

    expect(evaluateYearSlider(SAMPLE_SLIDER, -47)).toMatchObject({
      questionId: 'q-ys-1',
      isCorrect: true,
      scoreRatio: 0.5,
      earnedXp: 10,
    });

    expect(evaluateYearSlider(SAMPLE_SLIDER, -43)).toMatchObject({
      questionId: 'q-ys-1',
      isCorrect: false,
      scoreRatio: 0,
      earnedXp: 0,
    });

    expect(
      evaluateYearSlider(SAMPLE_BOUNDARY_SLIDER, -1),
    ).toMatchObject({
      isCorrect: true,
      scoreRatio: 0.5,
      earnedXp: 8,
    });
  });
});

describe('5 Fragekomponenten', () => {
  it('MultipleChoiceView prüft ausgewählte Option und meldet Evaluation', () => {
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(<MultipleChoiceView question={SAMPLE_MC} onAnswer={onAnswer} />);

    const submitBtn = screen.getByRole('button', { name: 'Prüfen' });
    expect(submitBtn).toBeDisabled();

    fireEvent.click(screen.getByRole('radio', { name: /Rubikon/ }));
    expect(submitBtn).toBeEnabled();
    fireEvent.click(submitBtn);

    expect(onAnswer).toHaveBeenCalledTimes(1);
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-mc-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 15,
      }),
    );
  });

  it('FactOrMythView schützt gegen Zurück-Geste und unterstützt explizite Buttons', () => {
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(<FactOrMythView question={SAMPLE_FM} onAnswer={onAnswer} />);

    const card = screen.getByTestId('fact-or-myth-card');
    expect(card.style.touchAction).toBe('pan-y');

    fireEvent.click(screen.getByRole('button', { name: 'Fakt' }));
    expect(onAnswer).toHaveBeenCalledTimes(1);
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-fm-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 10,
        userSummary: 'Fakt',
      }),
    );
  });

  it('TimelineOrderView ordnet Ereignisse per Tippen, erlaubt Entfernen und prüft Reihenfolge', () => {
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(
      <TimelineOrderView question={SAMPLE_TIMELINE} onAnswer={onAnswer} />,
    );

    // Entfernen & Zurücksetzen testen
    fireEvent.click(screen.getByRole('button', { name: /Überschreitung des Rubikon/ }));
    fireEvent.click(
      screen.getByRole('button', { name: /Position 1: Überschreitung des Rubikon entfernen/ }),
    );

    // Korrekte Reihenfolge setzen
    fireEvent.click(screen.getByRole('button', { name: /Zwölftafelgesetz/ }));
    fireEvent.click(screen.getByRole('button', { name: /Überschreitung des Rubikon/ }));
    fireEvent.click(screen.getByRole('button', { name: /Prinzipat unter Augustus/ }));

    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    expect(onAnswer).toHaveBeenCalledTimes(1);
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-tl-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 20,
      }),
    );
  });

  it('YearSliderView überspringt Jahr 0 bei Range und -1/+1 Buttons', () => {
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(
      <YearSliderView
        question={SAMPLE_BOUNDARY_SLIDER}
        onAnswer={onAnswer}
      />,
    );

    const slider = screen.getByRole('slider', { name: 'Jahr auswählen' });
    const display = screen.getByTestId('year-slider-display');

    // Astronomisch 0 = 1 v. Chr.
    fireEvent.change(slider, { target: { value: '0' } });
    expect(display).toHaveTextContent('1 v. Chr.');

    // +1 springt direkt auf 1 n. Chr. (kein Jahr 0)
    fireEvent.click(screen.getByRole('button', { name: '1 Jahr später' }));
    expect(display).toHaveTextContent('1 n. Chr.');

    // -1 springt direkt zurück auf 1 v. Chr.
    fireEvent.click(screen.getByRole('button', { name: '1 Jahr früher' }));
    expect(display).toHaveTextContent('1 v. Chr.');

    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-ys-boundary',
        isCorrect: true,
        scoreRatio: 0.5,
        earnedXp: 8,
      }),
    );
    expect(screen.getByText(/Teilpunkte/)).toBeInTheDocument();
  });

  it('CauseEffectView koppelt Paare per Tippen, löst wieder auf und wertet korrekt', () => {
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(
      <CauseEffectView
        question={SAMPLE_CAUSE_EFFECT}
        onAnswer={onAnswer}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Senatsbeschluss gegen Caesar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Marsch über den Rubikon/ }));

    fireEvent.click(screen.getByRole('button', { name: /Ermordung Caesars/ }));
    fireEvent.click(screen.getByRole('button', { name: /Neuer Bürgerkrieg/ }));

    fireEvent.click(screen.getByRole('button', { name: /Sieg bei Actium/ }));
    fireEvent.click(screen.getByRole('button', { name: /Alleinherrschaft des Octavian/ }));

    fireEvent.click(screen.getByRole('button', { name: /Prüfen/ }));
    expect(onAnswer).toHaveBeenCalledTimes(1);
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-ce-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 20,
      }),
    );
  });
});

describe('QuestionRenderer', () => {
  it('zeigt Erklärung, Unsicherheit, Quellen-Badge und löst Haptik aus', () => {
    const vibrateMock = vi.fn(() => true);
    Object.defineProperty(navigator, 'vibrate', {
      value: vibrateMock,
      configurable: true,
    });
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();

    render(
      <QuestionRenderer
        question={SAMPLE_SLIDER}
        sources={SAMPLE_SOURCES}
        hapticsEnabled
        onAnswer={onAnswer}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));

    expect(vibrateMock).toHaveBeenCalledTimes(1);
    expect(screen.getByText(SAMPLE_SLIDER.explanation)).toBeInTheDocument();
    expect(screen.getByText(SAMPLE_SLIDER.uncertainty!.summary)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Quellen \(2\)/ })).toBeInTheDocument();
  });
});

describe('BriefingDeck', () => {
  it('zeigt Unsicherheit und Quellen-Badge, schützt Wischgeste und navigiert per Buttons', () => {
    const onComplete = vi.fn();
    render(
      <BriefingDeck
        cards={SAMPLE_BRIEFING}
        sources={SAMPLE_SOURCES}
        onComplete={onComplete}
      />,
    );

    expect(screen.getByText('Karte 1 von 2')).toBeInTheDocument();
    expect(screen.getByTestId('briefing-card').style.touchAction).toBe('pan-y');
    expect(
      screen.getByText(SAMPLE_BRIEFING[0].uncertainty!.summary),
    ).toBeInTheDocument();

    const sourceBadge = screen.getByRole('button', { name: /Quellen \(2\)/ });
    fireEvent.click(sourceBadge);
    expect(screen.getByText(/Commentarii de bello civili/)).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Zurück' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    expect(screen.getByText('Karte 2 von 2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Zurück' }));
    expect(screen.getByText('Karte 1 von 2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    fireEvent.click(screen.getByRole('button', { name: 'Zu den Fragen' }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

describe('LessonSession', () => {
  it('kapselt data-theme und liefert genau einmal ein LessonResult', () => {
    const onComplete = vi.fn<(result: LessonResult) => void>();
    const onExit = vi.fn();

    render(
      <LessonSession
        lesson={SAMPLE_LESSON}
        hapticsEnabled={false}
        onComplete={onComplete}
        onExit={onExit}
      />,
    );

    const themedRoot = document.querySelector('.lesson-theme-scope');
    expect(themedRoot).toHaveAttribute('data-theme', 'rom');

    // Briefing durchklicken
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    fireEvent.click(screen.getByRole('button', { name: 'Zu den Fragen' }));

    // Frage 1 korrekt (15 XP)
    fireEvent.click(screen.getByRole('radio', { name: /Rubikon/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // Frage 2 falsch (0 XP) -> hängt einmalige Wiederholung ans Rundenende
    fireEvent.click(screen.getByRole('button', { name: 'Mythos' }));
    expect(onComplete).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));

    // In-Session-Retry: Wiederholung ohne Extra-XP
    expect(screen.getByText(/Wiederholung · 1 von 1/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Wiederholung aus dieser Runde · Jetzt nochmal \(0 Extra-XP\)/i),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Fakt' }));
    fireEvent.click(screen.getByRole('button', { name: 'Abschließen' }));

    expect(onComplete).toHaveBeenCalledTimes(1);
    const result = onComplete.mock.calls[0]?.[0];
    expect(result).toEqual(
      expect.objectContaining({
        lessonId: 'les-rom-1',
        civilizationId: 'civ-rom',
        correctQuestionIds: ['q-mc-1'],
        wrongQuestionIds: ['q-fm-1'],
        earnedXp: 15,
        completedDate: getTodayLocalDate(),
      }),
    );

    const summary = screen.getByRole('region', { name: 'Lektionsergebnis' });
    expect(within(summary).getByText('+15')).toBeInTheDocument();
    expect(within(summary).getByText('1/2')).toBeInTheDocument();
    expect(
      screen.getByText(/Im zweiten Versuch gelöst · zur Wiederholung vorgemerkt/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Zurück zur Übersicht' }));
    expect(onExit).toHaveBeenCalledTimes(1);
  });
});

describe('ReviewSession', () => {
  it('nutzt neutrales Theme ohne lesson-theme-scope und liefert ReviewResult', () => {
    const onComplete = vi.fn<(result: ReviewResult) => void>();
    const onExit = vi.fn();

    render(
      <ReviewSession
        items={[
          {
            question: SAMPLE_FM,
            lessonTitle: 'Der Übergang zur Monarchie',
            sources: SAMPLE_SOURCES,
          },
        ]}
        hapticsEnabled={false}
        onComplete={onComplete}
        onExit={onExit}
      />,
    );

    expect(document.querySelector('.lesson-theme-scope')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Fakt' }));
    fireEvent.click(screen.getByRole('button', { name: 'Abschließen' }));

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith(
      expect.objectContaining({
        results: [{ questionId: 'q-fm-1', isCorrect: true }],
        earnedXp: 10,
        completedDate: getTodayLocalDate(),
      }),
    );

    fireEvent.click(screen.getByRole('button', { name: 'Zurück zur Übersicht' }));
    expect(onExit).toHaveBeenCalledTimes(1);
  });
});

describe('ImageChoiceView & Bildfrage im QuestionRenderer', () => {
  const SAMPLE_IMAGE_QUESTION: ImageChoiceQuestion = {
    id: 'q-img-1',
    lessonId: 'les-rom-1',
    type: 'image_choice',
    prompt: 'Welches Bauwerk oder Objekt ist hier abgebildet?',
    imageSrc: 'images/caesar-tusculum.webp',
    imageAlt: 'Marmorbüste von Gaius Iulius Caesar aus Tusculum',
    imageCaption: 'Tusculum-Porträt (1. Jh. v. Chr.)',
    imageAttribution: {
      credit: 'Wikimedia Commons',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Example.jpg',
    },
    options: [
      { id: 'a', text: 'Gaius Iulius Caesar' },
      { id: 'b', text: 'Karl der Große' },
      { id: 'c', text: 'Perikles' },
    ],
    correctOptionId: 'a',
    explanation: 'Das Tusculum-Porträt gilt als einziges erhaltenes zeitgenössisches Caesar-Bildnis.',
    sourceIds: ['src-sueton'],
    xpReward: 20,
  };

  it('rendert Bild, Lizenzhinweis, Zoom-Lightbox mit CloseWatcher/Escape und wertet Antworten aus', () => {
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();

    render(
      <QuestionRenderer
        question={SAMPLE_IMAGE_QUESTION}
        sources={SAMPLE_SOURCES}
        hapticsEnabled={false}
        onAnswer={onAnswer}
      />,
    );

    expect(screen.getByText('Bildfrage')).toBeInTheDocument();
    expect(screen.getByText(/Wikimedia Commons · Public domain/i)).toBeInTheDocument();

    // Zoom öffnen und per Button schließen
    fireEvent.click(screen.getByRole('button', { name: 'Bild vergrößern' }));
    const dialog = screen.getByRole('dialog', { name: 'Bildansicht' });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Quelle öffnen/i })).toHaveAttribute(
      'href',
      'https://commons.wikimedia.org/wiki/File:Example.jpg',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Bildansicht schließen' }));
    expect(screen.queryByRole('dialog', { name: 'Bildansicht' })).not.toBeInTheDocument();

    // Zoom öffnen und per Escape schließen
    fireEvent.click(screen.getByRole('button', { name: 'Bild vergrößern' }));
    expect(screen.getByRole('dialog', { name: 'Bildansicht' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: 'Bildansicht' })).not.toBeInTheDocument();

    // Antwort prüfen
    fireEvent.click(screen.getByRole('radio', { name: /Gaius Iulius Caesar/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-img-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 20,
      }),
    );
    expect(screen.getByText(/Tusculum-Porträt gilt als einziges/i)).toBeInTheDocument();
  });

  it('schließt Zoom-Lightbox per CloseWatcher (Android-Zurück-Taste)', () => {
    let triggerClose: (() => void) | undefined;
    const prevCw: unknown = Reflect.get(window, 'CloseWatcher');
    class FakeCloseWatcher {
      addEventListener(_type: 'close', cb: () => void) {
        triggerClose = cb;
      }
      removeEventListener() {
        triggerClose = undefined;
      }
      destroy() {}
    }
    Object.defineProperty(window, 'CloseWatcher', {
      configurable: true,
      writable: true,
      value: FakeCloseWatcher,
    });

    try {
      render(
        <ImageChoiceView
          question={SAMPLE_IMAGE_QUESTION}
          hapticsEnabled={false}
          onAnswer={vi.fn()}
        />,
      );
      fireEvent.click(screen.getByRole('button', { name: 'Bild vergrößern' }));
      expect(screen.getByRole('dialog', { name: 'Bildansicht' })).toBeInTheDocument();
      act(() => {
        triggerClose?.();
      });
      expect(screen.queryByRole('dialog', { name: 'Bildansicht' })).not.toBeInTheDocument();
    } finally {
      Object.defineProperty(window, 'CloseWatcher', {
        configurable: true,
        writable: true,
        value: prevCw,
      });
    }
  });
});

describe('Seeded Shuffle & 3 neue Übungstypen', () => {
  it('verknüpft Buchstabenlabels A–D in MultipleChoiceView & ImageChoiceView mit der gemischten Reihenfolge', () => {
    const mcQ: MultipleChoiceQuestion = {
      id: 'shuffle-check-mc',
      lessonId: 'les-rom-1',
      type: 'multiple_choice',
      prompt: 'Prüfe gemischte Reihenfolge.',
      options: [
        { id: 'a', text: 'Erste Rohoption' },
        { id: 'b', text: 'Zweite Rohoption' },
        { id: 'c', text: 'Dritte Rohoption' },
        { id: 'd', text: 'Vierte Rohoption' },
      ],
      correctOptionId: 'a',
      explanation: 'Test.',
      sourceIds: ['src-caesar'],
      xpReward: 10,
    };
    const expectedOrder = getShuffledChoiceOptions(mcQ.options, mcQ.id);
    const { unmount } = render(
      <MultipleChoiceView question={mcQ} onAnswer={vi.fn()} />,
    );
    const radios = screen.getAllByRole('radio');
    expect(radios.map((el) => el.textContent?.slice(1))).toEqual(
      expectedOrder.map((opt) => opt.text),
    );
    expect(radios[0].textContent?.[0]).toBe('A');
    expect(radios[1].textContent?.[0]).toBe('B');
    expect(radios[2].textContent?.[0]).toBe('C');
    expect(radios[3].textContent?.[0]).toBe('D');
    unmount();

    const imgQ: ImageChoiceQuestion = {
      id: 'shuffle-check-img',
      lessonId: 'les-rom-1',
      type: 'image_choice',
      prompt: 'Prüfe gemischte Bildfrage.',
      imageSrc: 'images/caesar-tusculum.webp',
      imageAlt: 'Porträt',
      imageAttribution: {
        credit: 'Wikimedia Commons',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Example.jpg',
      },
      options: mcQ.options,
      correctOptionId: 'a',
      explanation: 'Test.',
      sourceIds: ['src-caesar'],
      xpReward: 10,
    };
    const expectedImgOrder = getShuffledChoiceOptions(imgQ.options, imgQ.id);
    render(<ImageChoiceView question={imgQ} onAnswer={vi.fn()} />);
    const imgRadios = screen.getAllByRole('radio');
    expect(imgRadios.map((el) => el.textContent?.slice(1))).toEqual(
      expectedImgOrder.map((opt) => opt.text),
    );
  });

  it('ClozeChipsView setzt Chips per Tippen ein/aus und wertet richtig & falsch', () => {
    const q: ClozeChipsQuestion = {
      id: 'q-cloze-1',
      lessonId: 'les-rom-1',
      type: 'cloze_chips',
      prompt: 'Fülle den Lückentext.',
      segments: ['Caesar überquerte ', ' und zog nach ', '.'],
      gaps: [
        { id: 'g1', correctChipId: 'c-rubikon' },
        { id: 'g2', correctChipId: 'c-ariminum' },
      ],
      chips: [
        { id: 'c-rubikon', text: 'den Rubikon' },
        { id: 'c-ariminum', text: 'Ariminum' },
        { id: 'c-po', text: 'den Po' },
        { id: 'c-rom', text: 'Rom' },
      ],
      explanation: 'Erklärtext.',
      sourceIds: ['src-caesar'],
      xpReward: 20,
    };
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(<ClozeChipsView question={q} onAnswer={onAnswer} />);

    const submitBtn = screen.getByRole('button', { name: 'Prüfen' });
    expect(submitBtn).toBeDisabled();

    // Einsetzen und wieder entfernen
    const wordbank = screen.getByRole('group', { name: 'Wortbank' });
    fireEvent.click(within(wordbank).getByRole('button', { name: 'den Po' }));
    fireEvent.click(
      screen.getByRole('button', { name: /Lücke 1: den Po entfernen/i }),
    );
    fireEvent.click(within(wordbank).getByRole('button', { name: 'den Rubikon' }));
    fireEvent.click(within(wordbank).getByRole('button', { name: 'Ariminum' }));

    expect(submitBtn).toBeEnabled();
    fireEvent.click(submitBtn);
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-cloze-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 20,
      }),
    );
  });

  it('TwoBucketSortView sortiert per Buttons, erlaubt Zurücklegen und wertet aus', () => {
    const q: TwoBucketSortQuestion = {
      id: 'q-sort-1',
      lessonId: 'les-rom-1',
      type: 'two_bucket_sort',
      prompt: 'Ordne die Aussagen ein.',
      buckets: [
        { id: 'links', label: 'Belegt' },
        { id: 'rechts', label: 'Später' },
      ],
      items: [
        { id: 'i1', text: 'Ariminum', bucketId: 'links' },
        { id: 'i2', text: 'Denar RRC 443/1', bucketId: 'links' },
        { id: 'i3', text: 'Sueton um 120 n. Chr.', bucketId: 'rechts' },
        { id: 'i4', text: 'Plutarch', bucketId: 'rechts' },
      ],
      explanation: 'Erklärtext.',
      sourceIds: ['src-caesar'],
      xpReward: 20,
    };
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(<TwoBucketSortView question={q} onAnswer={onAnswer} />);

    // Jede Karte in den korrekten Korb legen
    for (let i = 0; i < q.items.length; i += 1) {
      const cardText = screen.getByTestId('two-bucket-active-card').textContent;
      const item = q.items.find((entry) => entry.text === cardText)!;
      const targetLabel = item.bucketId === 'links' ? 'Belegt' : 'Später';
      fireEvent.click(screen.getByRole('button', { name: targetLabel }));
    }

    // Ein Eintrag kurz zurücklegen und wieder einsortieren
    fireEvent.click(
      screen.getByRole('button', { name: /Ariminum aus Belegt zurücklegen/i }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Belegt' }));

    fireEvent.click(screen.getByRole('button', { name: 'Prüfen (4/4)' }));
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-sort-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 20,
      }),
    );
  });

  it('PairMatchingView sperrt korrekte Paare sofort und vergibt bei Fehlversuch 0 XP', () => {
    const q: PairMatchingQuestion = {
      id: 'q-match-1',
      lessonId: 'les-rom-1',
      type: 'pair_matching',
      prompt: 'Verbinde die Paare.',
      leftLabel: 'Quelle',
      rightLabel: 'Einordnung',
      pairs: [
        { id: 'p1', left: 'Bellum Civile', right: 'Ohne Zitat' },
        { id: 'p2', left: 'Sueton', right: 'Latein' },
        { id: 'p3', left: 'Plutarch', right: 'Griechisch' },
        { id: 'p4', left: 'Fiumicino', right: '1933' },
      ],
      explanation: 'Erklärtext.',
      sourceIds: ['src-caesar'],
      xpReward: 25,
    };
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(<PairMatchingView question={q} onAnswer={onAnswer} />);

    // 1 absichtlicher Fehlversuch
    fireEvent.click(screen.getByRole('button', { name: 'Bellum Civile' }));
    fireEvent.click(screen.getByRole('button', { name: 'Latein' }));
    expect(
      screen.getByText(/Passt nicht zusammen/i),
    ).toBeInTheDocument();

    // Alle 4 Paare korrekt verbinden
    for (const pair of q.pairs) {
      fireEvent.click(screen.getByRole('button', { name: pair.left }));
      fireEvent.click(screen.getByRole('button', { name: pair.right }));
    }

    expect(onAnswer).toHaveBeenCalledTimes(1);
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-match-1',
        isCorrect: false,
        scoreRatio: 0,
        earnedXp: 0,
      }),
    );
  });

  it('OddOneOutView mischt deterministisch, markiert Ausreißer & Geschwister und wertet aus', () => {
    const q: OddOneOutQuestion = {
      id: 'q-odd-1',
      lessonId: 'les-rom-1',
      type: 'odd_one_out',
      prompt: 'Welcher Begriff passt nicht dazu?',
      categoryHint: 'Architektur der Gotik',
      options: [
        { id: 'a', text: 'Spitzbogen' },
        { id: 'b', text: 'Kreuzrippengewölbe' },
        { id: 'c', text: 'Strebewerk' },
        { id: 'd', text: 'Stahlbeton-Skelettbau' },
      ],
      oddOptionId: 'd',
      explanation: 'Stahlbeton gehört in die Moderne.',
      sourceIds: ['src-caesar'],
      xpReward: 20,
    };
    const expectedOrder = getShuffledChoiceOptions(q.options, q.id);
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();

    render(
      <QuestionRenderer
        question={q}
        sources={SAMPLE_SOURCES}
        hapticsEnabled={false}
        onAnswer={onAnswer}
      />,
    );

    expect(screen.getByText('Wer passt nicht?')).toBeInTheDocument();
    expect(screen.getByText('Architektur der Gotik')).toBeInTheDocument();
    const radios = screen.getAllByRole('radio');
    expect(radios.map((el) => el.textContent?.slice(1))).toEqual(
      expectedOrder.map((opt) => opt.text),
    );

    fireEvent.click(screen.getByRole('radio', { name: /Stahlbeton-Skelettbau/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));

    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-odd-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 20,
      }),
    );
    expect(screen.getByText('Passt nicht dazu')).toBeInTheDocument();
    expect(screen.getAllByText('Gehört zusammen')).toHaveLength(3);
  });

  it('OddOneOutView vergibt bei falscher Wahl 0 XP und zeigt Ausreißer trotzdem', () => {
    const q: OddOneOutQuestion = {
      id: 'q-odd-2',
      lessonId: 'les-rom-1',
      type: 'odd_one_out',
      prompt: 'Was fällt heraus?',
      options: [
        { id: 'a', text: 'Saturn V' },
        { id: 'b', text: 'Eagle' },
        { id: 'c', text: 'Mare Tranquillitatis' },
        { id: 'd', text: 'ISS' },
      ],
      oddOptionId: 'd',
      explanation: 'ISS kam erst ab 1998.',
      sourceIds: ['src-caesar'],
      xpReward: 20,
    };
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(<OddOneOutView question={q} onAnswer={onAnswer} />);

    fireEvent.click(screen.getByRole('radio', { name: /Saturn V/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-odd-2',
        isCorrect: false,
        scoreRatio: 0,
        earnedXp: 0,
      }),
    );
    expect(screen.getByText('Passt nicht dazu')).toBeInTheDocument();
  });

  it('QuoteDetectiveView rendert Zitat-Block, mischt A–D deterministisch und wertet über QuestionRenderer', () => {
    const q: QuoteDetectiveQuestion = {
      id: 'q-quote-1',
      lessonId: 'les-rom-1',
      type: 'quote_detective',
      prompt: 'Aus welchem Dokument stammt dieser Satz?',
      quote: 'Le Congrès ne marche pas, il danse.',
      quoteContext: 'Überliefertes Bonmot, 1814',
      options: [
        { id: 'a', text: 'Charles-Joseph de Ligne' },
        { id: 'b', text: 'Otto von Bismarck' },
        { id: 'c', text: 'Napoleon Bonaparte' },
        { id: 'd', text: 'Heinrich von Gagern' },
      ],
      correctOptionId: 'a',
      explanation: 'De Ligne prägte das spöttische Wort über die Wiener Bälle.',
      uncertainty: {
        summary: 'Kein stenografischer Erstbeleg erhalten.',
      },
      sourceIds: ['src-caesar'],
      xpReward: 20,
    };
    const expectedOrder = getShuffledChoiceOptions(q.options, q.id);
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();

    render(
      <QuestionRenderer
        question={q}
        sources={SAMPLE_SOURCES}
        hapticsEnabled={false}
        onAnswer={onAnswer}
      />,
    );

    expect(screen.getByText('Zitat-Detektiv')).toBeInTheDocument();
    expect(screen.getByText('Überliefertes Bonmot, 1814')).toBeInTheDocument();
    expect(
      screen.getByText('„Le Congrès ne marche pas, il danse.“'),
    ).toBeInTheDocument();

    const radios = screen.getAllByRole('radio');
    expect(radios.map((el) => el.textContent?.slice(1))).toEqual(
      expectedOrder.map((opt) => opt.text),
    );

    fireEvent.click(screen.getByRole('radio', { name: /Charles-Joseph de Ligne/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-quote-1',
        isCorrect: true,
        scoreRatio: 1,
        earnedXp: 20,
      }),
    );
    expect(
      screen.getByText('Kein stenografischer Erstbeleg erhalten.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Quellen \(1\)/ })).toBeInTheDocument();
  });

  it('QuoteDetectiveView wertet falsche Auswahl mit 0 XP', () => {
    const q: QuoteDetectiveQuestion = {
      id: 'q-quote-2',
      lessonId: 'les-rom-1',
      type: 'quote_detective',
      prompt: 'Wer sprach diesen Satz?',
      quote: 'That’s one small step for [a] man, one giant leap for mankind.',
      options: [
        { id: 'a', text: 'Neil Armstrong' },
        { id: 'b', text: 'John F. Kennedy' },
        { id: 'c', text: 'Juri Gagarin' },
      ],
      correctOptionId: 'a',
      explanation: 'Armstrong am 21. Juli 1969.',
      sourceIds: ['src-caesar'],
      xpReward: 20,
    };
    const onAnswer = vi.fn<(evaluation: QuestionEvaluation) => void>();
    render(<QuoteDetectiveView question={q} onAnswer={onAnswer} />);

    fireEvent.click(screen.getByRole('radio', { name: /Juri Gagarin/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Prüfen' }));
    expect(onAnswer).toHaveBeenCalledWith(
      expect.objectContaining({
        questionId: 'q-quote-2',
        isCorrect: false,
        scoreRatio: 0,
        earnedXp: 0,
      }),
    );
  });
});
