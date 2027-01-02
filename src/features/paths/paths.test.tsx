import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ARTIFACTS, ANTIKE_OVERVIEW_MEDIA, LESSONS, TOPIC_PATHS, getLessonById, getTopicPathById } from '../../data/index.ts';
import { TopicMediaPlayer } from '../audio/TopicMediaPlayer.tsx';
import { CoursesHubView } from './CoursesHubView.tsx';
import { DilemmaSceneCard } from './DilemmaSceneCard.tsx';
import { buildGuidedBeats, selectBossMixQuestions } from './guidedFlow.ts';
import { GuidedLessonSession } from './GuidedLessonSession.tsx';
import { LanguagePhraseList } from './LanguagePhraseList.tsx';
import { PathBossMixSession } from './PathBossMixSession.tsx';
import { TopicPathView } from './TopicPathView.tsx';

describe('src/features/paths — Universeller Duolingo-Schach-Modus & Media-Player', () => {
  it('verwebt bestehende Lektionen (Caesar & Karl) automatisch in Impulse → Aufgaben', () => {
    const caesar = getLessonById('caesar-rubikon')!;
    const karl = getLessonById('karl-der-grosse')!;

    const caesarBeats = buildGuidedBeats(caesar);
    expect(caesarBeats[0]?.kind).toBe('impulse');
    expect(caesarBeats[1]?.kind).toBe('question');
    expect(caesarBeats.filter((b) => b.kind === 'impulse')).toHaveLength(
      caesar.briefingCards.length,
    );
    expect(caesarBeats.filter((b) => b.kind === 'question')).toHaveLength(
      caesar.questions.length,
    );

    const karlBeats = buildGuidedBeats(karl);
    expect(karlBeats[0]?.kind).toBe('impulse');
    expect(karlBeats[1]?.kind).toBe('question');
  });

  it('wählt für den Kapitel-Boss-Mix abwechslungsreiche Aufgaben quer durch den Pfad', () => {
    const rome = getTopicPathById('roemisches-reich')!;
    const lessonsById = new Map(
      rome.stations.map((s) => [s.lessonId, getLessonById(s.lessonId)!]),
    );
    const items = selectBossMixQuestions(rome, lessonsById);
    expect(items).toHaveLength(rome.bossMixQuestionCount);
    const uniqueLessons = new Set(items.map((item) => item.lessonId));
    expect(uniqueLessons.size).toBeGreaterThanOrEqual(4);
    const uniqueTypes = new Set(items.map((item) => item.question.type));
    expect(uniqueTypes.size).toBeGreaterThanOrEqual(5);
  });

  it('bewertet DilemmaSceneCard bewusst ohne Falsch-Wertung und zeigt historische Einordnung + Quelle', () => {
    const rome = getTopicPathById('roemisches-reich')!;
    const scene = rome.stations[0].dilemma!;
    const onContinue = vi.fn();

    render(<DilemmaSceneCard scene={scene} onContinue={onContinue} />);

    expect(screen.getByText(scene.title)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: scene.options[0].label }));

    expect(
      screen.getByText(/Historische Einordnung \(keine Falsch-Wertung\)/i),
    ).toBeInTheDocument();
    expect(screen.getByText(scene.options[0].perspective)).toBeInTheDocument();
    expect(screen.getByText(scene.historicalContext)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    expect(onContinue).toHaveBeenCalledWith(scene.options[0].id);
  });

  it('zeigt im TopicMediaPlayer bei in_preparation keinen toten Play-Button', () => {
    render(
      <TopicMediaPlayer
        pack={{
          id: 'prep-pack',
          title: 'Folge in Arbeit',
          subtitle: 'Kurze Vorschau',
          status: 'in_preparation',
          preparationNote: 'Hörfolge in Vorbereitung',
          summaryBullets: [],
          sources: [],
          quizPathId: 'roemisches-reich',
          aiDisclosure:
            'KI-produziert auf Basis der Chronos-Quellen (kein historisches Originaldokument)',
        }}
        onStartQuiz={vi.fn()}
      />,
    );

    expect(screen.getByText(/Hörfolge in Vorbereitung/i)).toBeInTheDocument();
    expect(
      screen.getByText(/KI-produziert auf Basis der Chronos-Quellen/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /abspielen/i }),
    ).not.toBeInTheDocument();
  });

  it('rendert im TopicMediaPlayer bei status=available Audio/Video mit preload="none", KI-Label & Gehörtes-testen-CTA', () => {
    const onStartQuiz = vi.fn();
    const { container } = render(
      <TopicMediaPlayer
        pack={{
          id: 'test-pack',
          title: 'Antike Test-Folge',
          subtitle: 'Kurze Einordnung',
          status: 'available',
          audio: {
            src: 'audio/podcasts/antike-ueberblick.mp3',
            durationLabel: '6:07',
            fileSizeLabel: '2,9 MB',
          },
          video: {
            src: 'media/antike-ueberblick.mp4',
            durationLabel: '6:52',
            fileSizeLabel: '9,4 MB',
            posterSrc: 'images/chronos-intro-poster.webp',
          },
          summaryBullets: ['Punkt 1'],
          sources: [{ id: 's1', author: 'Sueton', title: 'Divus Iulius' }],
          quizPathId: 'roemisches-reich',
          aiDisclosure:
            'KI-produziert auf Basis der Chronos-Quellen (kein historisches Originaldokument)',
        }}
        onStartQuiz={onStartQuiz}
      />,
    );

    const audioEl = container.querySelector('audio');
    expect(audioEl).not.toBeNull();
    expect(audioEl?.getAttribute('preload')).toBe('none');
    expect(
      screen.getByText(/KI-produziert auf Basis der Chronos-Quellen/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Gehörtes testen/i }));
    expect(onStartQuiz).toHaveBeenCalledWith('roemisches-reich');

    fireEvent.click(screen.getByRole('tab', { name: /Video/i }));
    const videoEl = container.querySelector('video');
    expect(videoEl).not.toBeNull();
    expect(videoEl?.getAttribute('preload')).toBe('none');
  });

  it('rendert TopicPathView ohne Zwangssperren innerhalb des Pfads und zeigt Boss-Mix', () => {
    const rome = getTopicPathById('roemisches-reich')!;
    const lessonsById = new Map(
      rome.stations.map((s) => [s.lessonId, getLessonById(s.lessonId)!]),
    );
    const artifactsById = new Map(ARTIFACTS.map((a) => [a.id, a]));
    const onStartStation = vi.fn();
    const onStartBossMix = vi.fn();

    render(
      <TopicPathView
        path={rome}
        lessonsById={lessonsById}
        artifactsById={artifactsById}
        completedLessons={{}}
        onBack={vi.fn()}
        onStartStation={onStartStation}
        onOpenCompactLesson={vi.fn()}
        onStartBossMix={onStartBossMix}
        onOpenMuseum={vi.fn()}
      />,
    );

    const startButtons = screen.getAllByRole('button', {
      name: /^(Weiter|Station starten)$/i,
    });
    expect(startButtons).toHaveLength(6);
    for (const btn of startButtons) {
      expect(btn).toBeEnabled();
    }

    fireEvent.click(screen.getByRole('button', { name: /Boss-Mix starten/i }));
    expect(onStartBossMix).toHaveBeenCalledWith('roemisches-reich');
  });

  it('startet GuidedLessonSession auf einem kurzen Impuls und wechselt direkt zur ersten Aufgabe', () => {
    const rome = getTopicPathById('roemisches-reich')!;
    const station = rome.stations[0];
    const lesson = getLessonById(station.lessonId)!;

    render(
      <GuidedLessonSession
        path={rome}
        station={station}
        stationNumber={1}
        lesson={lesson}
        rewardArtifacts={[]}
        hapticsEnabled={false}
        onCompleteLesson={vi.fn()}
        onCompleteDilemma={vi.fn()}
        onExitToPath={vi.fn()}
        onOpenBossMix={vi.fn()}
        onOpenCompactOverview={vi.fn()}
        onOpenMuseum={vi.fn()}
      />,
    );

    expect(screen.getByText(/Impuls 1 von 4/i)).toBeInTheDocument();
    expect(screen.getByText(lesson.briefingCards[0].title)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Direkt anwenden/i }));
    expect(screen.getByText(/Aufgabe 1 von/i)).toBeInTheDocument();
  });

  it('startet PathBossMixSession ohne neue Textkarten', () => {
    const mittelalter = getTopicPathById('mittelalter')!;
    const lessonsById = new Map(
      mittelalter.stations.map((s) => [s.lessonId, getLessonById(s.lessonId)!]),
    );
    const items = selectBossMixQuestions(mittelalter, lessonsById).slice(0, 2);

    render(
      <PathBossMixSession
        path={mittelalter}
        items={items}
        hapticsEnabled={false}
        onComplete={vi.fn()}
        onExit={vi.fn()}
      />,
    );

    expect(screen.getByText(/Boss-Mix · Mittelalter/i)).toBeInTheDocument();
    expect(screen.getByText(/Aufgabe 1 von 2/i)).toBeInTheDocument();
  });

  it('rendert CoursesHubView (#/pfade) mit allen 9 Kursen, Länder-Filter und Antike-Player', () => {
    const lessonsById = new Map(LESSONS.map((l) => [l.id, l]));
    const onOpenPath = vi.fn();
    const onChangeCountry = vi.fn();

    const { rerender } = render(
      <CoursesHubView
        paths={TOPIC_PATHS}
        lessonsById={lessonsById}
        completedLessons={{}}
        overviewMedia={ANTIKE_OVERVIEW_MEDIA}
        onOpenPath={onOpenPath}
        onOpenPathBossMix={vi.fn()}
        onOpenTimeline={vi.fn()}
        onChangeCountry={onChangeCountry}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /Kurse & Themen-Pfade/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Das Römische Reich')).toBeInTheDocument();
    expect(screen.getByText('Italien: Geschichte, Kirchen & Kunst')).toBeInTheDocument();
    expect(screen.getByText(/Antike im Überblick/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Italien' }));
    expect(onChangeCountry).toHaveBeenCalledWith('italien');

    rerender(
      <CoursesHubView
        paths={TOPIC_PATHS}
        lessonsById={lessonsById}
        completedLessons={{}}
        overviewMedia={ANTIKE_OVERVIEW_MEDIA}
        selectedCountry="italien"
        onOpenPath={onOpenPath}
        onOpenPathBossMix={vi.fn()}
        onOpenTimeline={vi.fn()}
        onChangeCountry={onChangeCountry}
      />,
    );

    expect(screen.getByText('Italien: Geschichte, Kirchen & Kunst')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Filter-Link teilen/i })).toBeInTheDocument();
    expect(screen.queryByText('Altes Ägypten & Griechenland')).not.toBeInTheDocument();
  });

  it('rendert Kurs-Teilen-Button im Italien-Pfad und Sprach-Häppchen mit Aussprachehilfe', () => {
    const italy = getTopicPathById('italien-kultur')!;
    const lessonsById = new Map(LESSONS.map((l) => [l.id, l]));
    const artifactsById = new Map(ARTIFACTS.map((a) => [a.id, a]));

    render(
      <TopicPathView
        path={italy}
        lessonsById={lessonsById}
        artifactsById={artifactsById}
        completedLessons={{}}
        onBack={vi.fn()}
        onStartStation={vi.fn()}
        onOpenCompactLesson={vi.fn()}
        onStartBossMix={vi.fn()}
        onOpenMuseum={vi.fn()}
      />,
    );
    expect(screen.getByRole('button', { name: /Kurs teilen/i })).toBeInTheDocument();
    expect(screen.getByText('Kapitel 1 · Antikes Rom')).toBeInTheDocument();
    expect(
      screen.getByText('Kapitel 2 · Kunst, Kirchen & Einigung'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Kapitel 3 · Sprache für unterwegs'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Station 12:.*öffnen/i }),
    ).toBeInTheDocument();

    const itLesson = getLessonById('italien-sprache-kultur')!;
    const phrases = itLesson.briefingCards[0].phrases ?? [];
    render(<LanguagePhraseList phrases={phrases} />);
    expect(screen.getByText('il duomo')).toBeInTheDocument();
    expect(screen.getByText(/il du-O-mo/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /il duomo auf Italienisch anhören/i }),
    ).toBeInTheDocument();
  });
});
