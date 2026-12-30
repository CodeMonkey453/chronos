import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Headphones,
  Landmark,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  Artifact,
  Lesson,
  LessonCompletion,
  TopicMediaPack,
  TopicPath,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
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
 * Redaktionelle Etappen-Route für einen Themen-Pfad.
 * Ohne Zwangssperren innerhalb des Pfads; Medien erscheinen ausschließlich hier
 * auf Pfad-Ebene, niemals an einzelnen Stationen.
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
  const visual = EPOCH_VISUALS[path.epochId];
  const frame = getImageFrameSpec(path.coverImageSrc);

  const completedStationCount = path.stations.filter(
    (st) => Object.hasOwn(completedLessons, st.lessonId),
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

  return (
    <div className="w-full min-w-0 space-y-8">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Zurück zu den Themen-Pfaden</span>
        </button>
      </div>

      {/* Pfad-Header im Magazin-Stil */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
        <div
          className={`aspect-[16/10] w-full overflow-hidden rounded-3xl ${frame.backdropClass} shadow-[0_14px_34px_rgba(14,21,37,0.14)]`}
        >
          <img
            src={resolveAssetUrl(path.coverImageSrc)}
            alt={path.coverImageAlt}
            className={frame.imgClass}
          />
        </div>

        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] ${visual.badgeClass}`}
            >
              {path.periodLabel}
            </span>
            {path.expansionNote ? (
              <span className="inline-flex rounded-full border border-hairline bg-stone-subtle px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                {path.expansionNote}
              </span>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <h1 className="break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
              {path.title}
            </h1>
            <p className="text-sm font-medium text-bronze sm:text-[15px]">
              {path.subtitle}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {path.summary}
          </p>

          <div className="max-w-md space-y-2 pt-1">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Routen-Fortschritt
              </span>
              <span className="font-semibold tabular-nums text-ink">
                {completedStationCount} / {totalStations} Stationen
              </span>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-stone-subtle"
              role="progressbar"
              aria-label="Pfad-Fortschritt"
              aria-valuemin={0}
              aria-valuemax={Math.max(totalStations, 1)}
              aria-valuenow={completedStationCount}
            >
              <div
                className={`h-full rounded-full bg-gradient-to-r ${visual.bandClass} transition-[width] duration-300`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {nextRecommendedStation ? (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onStartStation(nextRecommendedStation.lessonId)}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-gold-bright shadow-[0_8px_20px_rgba(14,21,37,0.18)] transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>
                  {allStationsDone
                    ? 'Station 1 erneut spielen'
                    : `Weiter mit Station ${
                        path.stations.indexOf(nextRecommendedStation) + 1
                      }`}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </section>

      {/* Medien-Slot ausschließlich auf Pfad-Ebene */}
      {path.media ? (
        <TopicMediaPlayer pack={path.media} onStartQuiz={onStartBossMix} />
      ) : linkedOverviewMedia ? (
        <div className="space-y-2">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
            <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Übergeordnetes Themen-Paket zur Antike</span>
          </p>
          <TopicMediaPlayer
            pack={linkedOverviewMedia}
            onStartQuiz={onStartBossMix}
          />
        </div>
      ) : null}

      {/* Sichtbare Etappen-Route ohne Zwangssperren */}
      <section aria-label="Etappen-Route" className="space-y-5">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
            Etappen-Route · Schritt für Schritt
          </p>
          <h2 className="font-serif text-2xl font-semibold leading-tight text-ink">
            Kurze Impulse, direkt ausprobieren
          </h2>
          <p className="text-sm text-ink-muted">
            Jede Station ist frei wählbar — empfohlene Reihenfolge ohne
            Sperrkette.
          </p>
        </div>

        <ol className="relative space-y-0 border-l-2 border-hairline pl-6 sm:pl-8">
          {path.stations.map((station, idx) => {
            const lesson = lessonsById.get(station.lessonId);
            if (!lesson) {
              return null;
            }
            const isCompleted = Object.hasOwn(
              completedLessons,
              station.lessonId,
            );
            const isRecommended =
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
                className="relative border-b border-hairline py-6 first:pt-2 last:border-b-0"
              >
                <span
                  aria-hidden="true"
                  className={[
                    'absolute -left-[35px] top-7 flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold tabular-nums sm:-left-[43px]',
                    isCompleted
                      ? 'border-gold bg-navy text-gold-bright'
                      : isRecommended
                        ? 'border-gold bg-gold text-navy-deep shadow-[0_0_0_4px_rgba(200,162,74,0.2)]'
                        : 'border-hairline bg-paper text-ink',
                  ].join(' ')}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </span>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,140px)_minmax(0,1fr)] sm:items-start">
                  {lesson.imageSrc ? (
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden rounded-2xl ${stFrame.backdropClass}`}
                    >
                      <img
                        src={resolveAssetUrl(lesson.imageSrc)}
                        alt={lesson.imageAlt ?? lesson.title}
                        className={stFrame.imgClass}
                      />
                    </div>
                  ) : null}

                  <div className="min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.12em]">
                      <span className="text-ink-muted">
                        Station {idx + 1} · {lesson.periodLabel} ·{' '}
                        {lesson.estimatedMinutes} Min.
                      </span>
                      {isCompleted ? (
                        <span className="text-bronze">Abgeschlossen</span>
                      ) : isRecommended ? (
                        <span className="text-navy">Empfohlen als Nächstes</span>
                      ) : (
                        <span className="text-ink-muted">Frei wählbar</span>
                      )}
                    </div>

                    <h3 className="break-words font-serif text-xl font-semibold leading-snug text-ink sm:text-2xl">
                      {station.stationTitle ?? lesson.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-ink-muted">
                      {station.teaser}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-ink-muted">
                      <span className="rounded-full bg-stone-subtle px-2.5 py-0.5 tabular-nums">
                        {lesson.questions.length} Aufgaben
                      </span>
                      {hasDilemma ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-stone-subtle px-2.5 py-0.5">
                          <Compass className="h-3 w-3 text-bronze" aria-hidden="true" />
                          <span>
                            {dilemmaDone
                              ? 'Entscheidungsszene gespielt'
                              : '+ Entscheidungsszene'}
                          </span>
                        </span>
                      ) : null}
                      {station.everydayFact ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-stone-subtle px-2.5 py-0.5">
                          <Sparkles className="h-3 w-3 text-bronze" aria-hidden="true" />
                          <span>+ Alltagsfakt</span>
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => onStartStation(station.lessonId)}
                        className={[
                          'inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                          isRecommended
                            ? 'bg-navy text-gold-bright hover:bg-navy-soft'
                            : 'border border-navy/25 bg-surface text-navy hover:bg-stone-subtle/60',
                        ].join(' ')}
                      >
                        <span>
                          {isCompleted ? 'Erneut spielen' : 'Station starten'}
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenCompactLesson(station.lessonId)}
                        className="inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-medium text-ink-muted underline underline-offset-4 transition-colors hover:text-ink"
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Kompakt-Überblick</span>
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Kapitel-Boss-Mix */}
      <section
        aria-label="Kapitel-Boss-Mix"
        className="flex flex-col gap-4 rounded-3xl bg-navy-deep p-6 text-paper shadow-[0_14px_34px_rgba(14,21,37,0.18)] sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex min-w-0 items-start gap-3.5">
          <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-gold-bright">
            <Trophy className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
              Kapitel-Abschluss · Boss-Mix
            </p>
            <h2 className="font-serif text-2xl font-semibold leading-tight text-paper">
              {path.bossMixQuestionCount} gemischte Fragen aus diesem Pfad
            </h2>
            <p className="text-sm text-paper/75">
              {bossMixCompleted
                ? 'Bereits abgeschlossen — jederzeit erneut spielbar.'
                : allStationsDone
                  ? 'Alle Stationen geschafft — perfekt für deine Abschlussrunde!'
                  : 'Ohne neue Texte: prüft quer über alle Stationen dieses Pfads.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStartBossMix(path.id)}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <span>{bossMixCompleted ? 'Boss-Mix wiederholen' : 'Boss-Mix starten'}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </section>

      {/* Verknüpfte Museums-Artefakte */}
      {pathArtifacts.length > 0 ? (
        <section
          aria-label="Exponate dieses Themen-Pfads"
          className="space-y-4 border-t border-hairline pt-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verknüpfte Museumsobjekte</span>
              </p>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Fundstücke zum Pfad
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenMuseum}
              className="text-xs font-semibold text-bronze underline underline-offset-4 hover:text-ink"
            >
              Alle im Museum ansehen
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pathArtifacts.map((artifact) => {
              const artFrame = getImageFrameSpec(artifact.imageSrc);
              return (
                <article
                  key={artifact.id}
                  className="flex min-w-0 items-center gap-3.5 border-b border-hairline pb-4"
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
                    <p className="text-xs text-ink-muted">
                      {artifact.dateLabel} · {artifact.origin}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
