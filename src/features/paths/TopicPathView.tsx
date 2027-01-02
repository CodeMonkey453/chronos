import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Landmark,
  Share2,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  Artifact,
  Lesson,
  LessonCompletion,
  TopicMediaPack,
  TopicPath,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { buildShareUrl, shareOrCopyLink } from '../../utils/shareLink.ts';
import { TopicMediaPlayer } from '../audio/index.ts';

export interface TopicPathViewProps {
  path: TopicPath;
  lessonsById: ReadonlyMap<string, Lesson>;
  artifactsById: ReadonlyMap<string, Artifact>;
  completedLessons: Readonly<Record<string, LessonCompletion>>;
  completedDilemmaIds?: readonly string[];
  bossMixCompleted?: boolean;
  linkedOverviewMedia?: TopicMediaPack;
  onBack: () => void;
  onStartStation: (lessonId: string) => void;
  onOpenCompactLesson: (lessonId: string) => void;
  onStartBossMix: (pathId: string) => void;
  onOpenMuseum: () => void;
}

/**
 * Visueller Duolingo-Schach-Stationen-Pfad (#/pfad/:pathId).
 * Große runde Meilenstein-Knoten verbunden durch eine klare Pfad-Linie;
 * Medien-Paket & Boss-Mix sauber am Pfad-Ende (niemals pro Einzelstation).
 */
export function TopicPathView({
  path,
  lessonsById,
  artifactsById,
  completedLessons,
  completedDilemmaIds = [],
  bossMixCompleted = false,
  linkedOverviewMedia,
  onBack,
  onStartStation,
  onOpenCompactLesson,
  onStartBossMix,
  onOpenMuseum,
}: TopicPathViewProps) {
  const [shareState, setShareState] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );
  const frame = getImageFrameSpec(path.coverImageSrc);

  const handleSharePath = async () => {
    const url = buildShareUrl(`/pfad/${encodeURIComponent(path.id)}`);
    const outcome = await shareOrCopyLink({
      title: `Chronos – ${path.title}`,
      text: path.subtitle,
      url,
    });
    if (outcome === 'copied' || outcome === 'shared') {
      setShareState('copied');
      window.setTimeout(() => setShareState('idle'), 2600);
    } else if (outcome === 'failed') {
      setShareState('error');
      window.setTimeout(() => setShareState('idle'), 3000);
    }
  };

  const completedStationCount = path.stations.filter((st) =>
    Object.hasOwn(completedLessons, st.lessonId),
  ).length;
  const totalStations = path.stations.length;
  const progressPercent =
    totalStations > 0
      ? Math.round((completedStationCount / totalStations) * 100)
      : 0;
  const nextRecommendedStation =
    path.stations.find((st) => !Object.hasOwn(completedLessons, st.lessonId)) ??
    path.stations[0];

  const pathArtifactIds = Array.from(
    new Set(path.stations.flatMap((st) => st.rewardArtifactIds)),
  );
  const pathArtifacts = pathArtifactIds
    .map((id) => artifactsById.get(id))
    .filter((item): item is Artifact => item !== undefined);

  const dilemmaDoneSet = new Set(completedDilemmaIds);
  const allStationsDone =
    totalStations > 0 && completedStationCount === totalStations;

  const totalMinutes = path.stations.reduce(
    (s, st) => s + (lessonsById.get(st.lessonId)?.estimatedMinutes ?? 6),
    0,
  );

  return (
    <div className="w-full min-w-0 space-y-10">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Alle Kurse</span>
        </button>
      </div>

      {/* Helle, ruhige Pfad-Kopfzeile */}
      <section className="grid grid-cols-1 gap-6 border-b border-hairline pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
        <div
          className={`aspect-[16/10] w-full overflow-hidden rounded-2xl ${frame.backdropClass}`}
        >
          <img
            src={resolveAssetUrl(path.coverImageSrc)}
            alt={path.coverImageAlt}
            className={frame.imgClass}
          />
        </div>

        <div className="min-w-0 space-y-4">
          <p className="text-[13px] font-semibold text-bronze">
            {path.periodLabel} · ca. {totalMinutes} Min.
          </p>

          <div className="space-y-2">
            <h1 className="break-words font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {path.title}
            </h1>
            <p className="text-[15px] leading-relaxed text-ink-muted sm:text-base">
              {path.summary}
            </p>
          </div>

          <div className="max-w-md space-y-2">
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-medium text-ink-muted">Fortschritt</span>
              <span className="font-semibold tabular-nums text-ink">
                {completedStationCount} / {totalStations} Stationen
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-stone-subtle"
              role="progressbar"
              aria-label="Pfad-Fortschritt"
              aria-valuemin={0}
              aria-valuemax={Math.max(totalStations, 1)}
              aria-valuenow={completedStationCount}
            >
              <div
                className="h-full rounded-full bg-navy transition-[width] duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {nextRecommendedStation ? (
              <button
                type="button"
                onClick={() => onStartStation(nextRecommendedStation.lessonId)}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-navy px-6 py-3 text-[15px] font-semibold text-paper transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>
                  {allStationsDone
                    ? 'Erneut starten'
                    : `Weiter mit Station ${
                        path.stations.indexOf(nextRecommendedStation) + 1
                      }`}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-gold-bright"
                  aria-hidden="true"
                />
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => {
                void handleSharePath();
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {shareState === 'copied' ? (
                <Check className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
              ) : (
                <Share2 className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
              )}
              <span>
                {shareState === 'copied'
                  ? 'Link kopiert'
                  : shareState === 'error'
                    ? 'Nicht kopierbar'
                    : 'Kurs teilen'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Visueller Stationen-Pfad mit runden Meilenstein-Knoten */}
      <section aria-label="Etappen-Route" className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Dein Lernpfad
          </h2>
          <p className="text-[15px] text-ink-muted">
            Alle Stationen sind frei wählbar — tippe direkt auf deinen nächsten
            Meilenstein.
          </p>
        </div>

        <ol className="relative space-y-5 before:pointer-events-none before:absolute before:bottom-10 before:left-7 before:top-10 before:w-0.5 before:bg-hairline sm:before:left-7">
          {path.stations.map((station, idx) => {
            const lesson = lessonsById.get(station.lessonId);
            if (!lesson) {
              return null;
            }
            const isCompleted = Object.hasOwn(
              completedLessons,
              station.lessonId,
            );
            const isCurrent =
              !allStationsDone &&
              nextRecommendedStation?.lessonId === station.lessonId;
            const hasDilemma = Boolean(station.dilemma);
            const dilemmaDone = station.dilemma
              ? dilemmaDoneSet.has(station.dilemma.id)
              : false;
            const stFrame = getImageFrameSpec(lesson.imageSrc);

            return (
              <li
                key={station.lessonId}
                className="relative min-w-0"
              >
                {station.chapterTitle ? (
                  <div
                    className={[
                      'relative z-10 mb-4 bg-paper pb-1.5',
                      idx > 0 ? 'mt-3 pt-4' : 'pt-1',
                    ].join(' ')}
                  >
                    <h3 className="border-b border-hairline pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-bronze">
                      {station.chapterTitle}
                    </h3>
                  </div>
                ) : null}

                <div className="flex min-w-0 items-start gap-4 sm:gap-6">
                {/* Runder Meilenstein-Knoten */}
                <button
                  type="button"
                  onClick={() => onStartStation(station.lessonId)}
                  aria-label={`Station ${idx + 1}: ${
                    station.stationTitle ?? lesson.title
                  } öffnen`}
                  className={[
                    'relative z-10 mt-3 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 text-lg font-semibold tabular-nums transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                    isCompleted
                      ? 'border-gold bg-navy text-gold-bright shadow-sm'
                      : isCurrent
                        ? 'border-gold bg-gold text-navy-deep shadow-[0_6px_18px_rgba(200,162,74,0.35)] ring-4 ring-gold/25'
                        : 'border-navy/35 bg-surface text-navy shadow-xs',
                  ].join(' ')}
                >
                  {isCompleted ? (
                    <Check className="h-6 w-6" strokeWidth={2.5} />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </button>

                {/* Klare Etappen-Karte */}
                <article
                  className={[
                    'min-w-0 flex-1 overflow-hidden rounded-2xl border bg-surface transition-shadow',
                    isCurrent
                      ? 'border-gold shadow-[0_8px_24px_rgba(200,162,74,0.16)]'
                      : 'border-hairline shadow-[0_2px_10px_rgba(21,24,33,0.03)]',
                  ].join(' ')}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)]">
                    {lesson.imageSrc ? (
                      <div
                        className={`aspect-[16/10] w-full overflow-hidden sm:aspect-auto ${stFrame.backdropClass}`}
                      >
                        <img
                          src={resolveAssetUrl(lesson.imageSrc)}
                          alt={lesson.imageAlt ?? lesson.title}
                          className={stFrame.imgClass}
                        />
                      </div>
                    ) : null}

                    <div className="flex min-w-0 flex-col gap-2.5 p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-medium">
                        <span className="text-ink-muted">
                          {lesson.questions.length} Aufgaben · ~
                          {lesson.estimatedMinutes} Min.
                        </span>
                        <span
                          className={
                            isCompleted
                              ? 'font-semibold text-bronze'
                              : isCurrent
                                ? 'font-semibold text-navy'
                                : 'text-ink-muted'
                          }
                        >
                          {isCompleted
                            ? 'Abgeschlossen'
                            : isCurrent
                              ? 'Aktuell'
                              : 'Offen'}
                        </span>
                      </div>

                      <h3 className="break-words font-serif text-xl font-semibold leading-snug text-ink sm:text-2xl">
                        {station.stationTitle ?? lesson.title}
                      </h3>

                      <p className="text-[15px] leading-relaxed text-ink-muted">
                        {station.teaser}
                      </p>

                      {hasDilemma ? (
                        <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-bronze">
                          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {dilemmaDone
                              ? 'Entscheidungsszene gespielt'
                              : 'Inkl. „Was hättest du getan?“'}
                          </span>
                        </p>
                      ) : null}

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => onStartStation(station.lessonId)}
                          className={[
                            'inline-flex min-h-12 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                            isCurrent
                              ? 'bg-navy text-paper hover:bg-navy-soft'
                              : 'border border-navy/25 bg-paper text-navy hover:bg-stone-subtle',
                          ].join(' ')}
                        >
                          <span>
                            {isCompleted
                              ? 'Erneut spielen'
                              : isCurrent
                                ? 'Weiter'
                                : 'Station starten'}
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenCompactLesson(station.lessonId)}
                          className="inline-flex min-h-11 items-center gap-1.5 px-1 text-[13px] font-medium text-ink-muted underline underline-offset-4 transition-colors hover:text-ink"
                        >
                          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Kompakt-Überblick</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Artefakt-Meilensteine */}
      {pathArtifacts.length > 0 ? (
        <section
          aria-label="Artefakt-Meilensteine"
          className="space-y-4 border-t border-hairline pt-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-ink">
              <Landmark className="h-5 w-5 text-bronze" aria-hidden="true" />
              <span>Fundstücke zum Pfad</span>
            </h2>
            <button
              type="button"
              onClick={onOpenMuseum}
              className="text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink"
            >
              Ins Museum
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pathArtifacts.map((artifact) => {
              const artFrame = getImageFrameSpec(artifact.imageSrc);
              return (
                <article
                  key={artifact.id}
                  className="flex min-w-0 items-center gap-3.5 rounded-2xl border border-hairline bg-surface p-3"
                >
                  {artifact.imageSrc ? (
                    <div
                      className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl ${artFrame.backdropClass}`}
                    >
                      <img
                        src={resolveAssetUrl(artifact.imageSrc)}
                        alt={artifact.imageAlt ?? artifact.title}
                        className={artFrame.imgClass}
                      />
                    </div>
                  ) : null}
                  <div className="min-w-0 space-y-0.5">
                    <h3 className="font-serif text-base font-semibold leading-snug text-ink">
                      {artifact.title}
                    </h3>
                    <p className="text-[13px] text-ink-muted">
                      {artifact.dateLabel}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Boss-Mix ganz unten */}
      <section
        aria-label="Kapitel-Boss-Mix"
        className="flex flex-col gap-5 rounded-3xl border border-gold/40 bg-navy-deep p-6 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-7"
      >
        <div className="flex min-w-0 items-start gap-4">
          <span className="mt-0.5 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-gold-bright">
            <Trophy className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-1">
            <p className="text-[13px] font-semibold text-gold-bright">
              Kapitel-Abschluss
            </p>
            <h2 className="font-serif text-2xl font-semibold leading-tight text-paper">
              Boss-Mix: {path.bossMixQuestionCount} gemischte Fragen
            </h2>
            <p className="text-[15px] text-paper/80">
              {bossMixCompleted
                ? 'Bereits abgeschlossen — jederzeit erneut spielbar.'
                : allStationsDone
                  ? 'Alle Stationen geschafft — bereit für deine Abschlussrunde!'
                  : 'Ohne neue Texte: quer durch alle Stationen dieses Pfads.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStartBossMix(path.id)}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-[15px] font-semibold text-navy-deep transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <span>
            {bossMixCompleted ? 'Erneut spielen' : 'Boss-Mix starten'}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </section>

      {/* Medien-Paket ganz unten — ausschließlich auf Pfad-Ebene */}
      {path.media ? (
        <TopicMediaPlayer pack={path.media} onStartQuiz={onStartBossMix} />
      ) : linkedOverviewMedia ? (
        <div className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Passendes Hör- &amp; Video-Paket
          </h2>
          <TopicMediaPlayer
            pack={linkedOverviewMedia}
            onStartQuiz={onStartBossMix}
          />
        </div>
      ) : null}
    </div>
  );
}
