import { useId, useState } from 'react';
import { ArrowRight, Check, Lock, Volume2 } from 'lucide-react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import type {
  Civilization,
  Epoch,
  Lesson,
  LessonCompletion,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { AudioNarrationBar } from '../audio/index.ts';
import { getCivilizationLessonStates } from '../learning/index.ts';
import type { LessonUnlockStatus } from '../learning/index.ts';

export interface TimelineViewProps {
  epochs: readonly Epoch[];
  civilizations: readonly Civilization[];
  lessons: readonly Lesson[];
  completedLessons: Readonly<Record<string, LessonCompletion>>;
  onOpenLesson: (lessonId: string) => void;
  audioPlaybackRate?: number;
  onPlaybackRateChange?: (rate: number) => void;
}

const STATUS_LABELS: Record<LessonUnlockStatus, string> = {
  completed: 'Abgeschlossen',
  unlocked: 'Offen',
  locked: 'Gesperrt',
};

export function TimelineView({
  epochs,
  civilizations,
  lessons,
  completedLessons,
  onOpenLesson,
  audioPlaybackRate = 1,
  onPlaybackRateChange = () => undefined,
}: TimelineViewProps) {
  const headingPrefix = useId();
  const [activeAudioEpochId, setActiveAudioEpochId] = useState<string | null>(
    null,
  );

  const sortedEpochs = [...epochs].sort(
    (a, b) => a.order - b.order || a.id.localeCompare(b.id),
  );

  const civilizationById = new Map<string, Civilization>();
  const civilizationOrderById = new Map<string, number>();
  civilizations.forEach((civilization, index) => {
    civilizationById.set(civilization.id, civilization);
    civilizationOrderById.set(civilization.id, index);
  });

  const lessonsByCivilization = new Map<string, Lesson[]>();
  for (const lesson of lessons) {
    const group = lessonsByCivilization.get(lesson.civilizationId);
    if (group) {
      group.push(lesson);
    } else {
      lessonsByCivilization.set(lesson.civilizationId, [lesson]);
    }
  }

  return (
    <div className="w-full min-w-0 space-y-6">
      <header className="rounded-3xl border border-gold/25 bg-gradient-to-br from-navy-deep via-navy to-navy-soft p-6 text-paper shadow-[0_12px_32px_rgba(14,21,37,0.18)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
          Zeitachse
        </p>
        <h1 className="mt-1.5 break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-paper">
          Weltgeschichte im Überblick
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/75">
          Von den frühen Schriftkulturen bis zum 20. Jahrhundert — gegliedert in sechs Epochen.
        </p>
      </header>

      <ol className="relative space-y-5 border-l-2 border-gold/30 pl-6 lg:grid lg:grid-cols-2 lg:gap-5 lg:space-y-0 lg:border-l-0 lg:pl-0">
        {sortedEpochs.map((epoch) => {
          const visual = EPOCH_VISUALS[epoch.id];
          const motifUrl = resolveAssetUrl(visual.motifPath);
          const headingId = `${headingPrefix}-${epoch.id}`;
          const epochLessons = lessons.filter(
            (lesson) => lesson.epochId === epoch.id,
          );
          const completedInEpoch = epochLessons.filter((lesson) =>
            Object.hasOwn(completedLessons, lesson.id),
          ).length;

          const civilizationIdsInEpoch: string[] = [];
          const seenCivilizations = new Set<string>();
          for (const lesson of epochLessons) {
            if (!seenCivilizations.has(lesson.civilizationId)) {
              seenCivilizations.add(lesson.civilizationId);
              civilizationIdsInEpoch.push(lesson.civilizationId);
            }
          }

          civilizationIdsInEpoch.sort((a, b) => {
            const orderA = civilizationOrderById.get(a);
            const orderB = civilizationOrderById.get(b);
            if (orderA !== undefined && orderB !== undefined) {
              return orderA - orderB;
            }
            if (orderA !== undefined) {
              return -1;
            }
            if (orderB !== undefined) {
              return 1;
            }
            return a.localeCompare(b);
          });

          const hasLessons = epochLessons.length > 0;
          const progressPercent = hasLessons
            ? Math.round((completedInEpoch / epochLessons.length) * 100)
            : 0;

          return (
            <li
              key={epoch.id}
              data-epoch-id={epoch.id}
              className="relative min-w-0"
            >
              <span
                aria-hidden="true"
                className={[
                  'absolute -left-[30px] top-6 h-3 w-3 rounded-full border-2 ring-4 ring-paper md:hidden',
                  hasLessons
                    ? 'border-gold bg-navy'
                    : 'border-hairline bg-stone-subtle',
                ].join(' ')}
              />

              <article
                aria-labelledby={headingId}
                className={[
                  'flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-surface',
                  hasLessons
                    ? 'border-hairline shadow-[0_6px_22px_rgba(18,24,38,0.07)]'
                    : 'border-hairline/80 shadow-[0_2px_10px_rgba(18,24,38,0.04)]',
                ].join(' ')}
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${visual.bandClass}`}
                />

                <div className="flex flex-1 flex-col p-5">
                  <header className="flex items-start gap-4">
                    <img
                      src={motifUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-14 w-20 shrink-0 rounded-xl border border-hairline/70 object-cover shadow-xs"
                    />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] tabular-nums text-bronze">
                          {epoch.periodLabel}
                        </p>
                        {!hasLessons ? (
                          <span className="inline-flex items-center rounded-full border border-hairline bg-stone-subtle px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                            Bald verfügbar
                          </span>
                        ) : (
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold tabular-nums ${visual.badgeClass}`}
                          >
                            {completedInEpoch} / {epochLessons.length}
                          </span>
                        )}
                      </div>

                      <h2
                        id={headingId}
                        className="break-words font-serif text-xl font-semibold leading-snug text-ink"
                      >
                        {epoch.name}
                      </h2>
                    </div>
                  </header>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {epoch.summary}
                  </p>

                  {epoch.audioSrc ? (
                    <div className="mt-3 space-y-2.5">
                      <button
                        type="button"
                        aria-expanded={activeAudioEpochId === epoch.id}
                        onClick={() =>
                          setActiveAudioEpochId((prev) =>
                            prev === epoch.id ? null : epoch.id,
                          )
                        }
                        className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-paper px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-gold/60 hover:bg-gold-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <Volume2
                          className="h-4 w-4 shrink-0 text-bronze"
                          aria-hidden="true"
                        />
                        <span>
                          {activeAudioEpochId === epoch.id
                            ? 'Audio ausblenden'
                            : 'Intro anhören'}
                        </span>
                      </button>

                      {activeAudioEpochId === epoch.id ? (
                        <AudioNarrationBar
                          text={`${epoch.name}, ${epoch.periodLabel}. ${epoch.summary}`}
                          audioSrc={resolveAssetUrl(epoch.audioSrc)}
                          playbackRate={audioPlaybackRate}
                          onPlaybackRateChange={onPlaybackRateChange}
                        />
                      ) : null}
                    </div>
                  ) : null}

                  {hasLessons ? (
                    <div className="mt-4 space-y-4 border-t border-hairline pt-4">
                      <div
                        className="h-1.5 w-full overflow-hidden rounded-full bg-stone-subtle"
                        aria-hidden="true"
                      >
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${visual.bandClass} transition-[width] duration-300`}
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>

                      {civilizationIdsInEpoch.map((civilizationId) => {
                        const civilization =
                          civilizationById.get(civilizationId);
                        const allCivLessons =
                          lessonsByCivilization.get(civilizationId) ?? [];
                        const lessonStates = getCivilizationLessonStates(
                          allCivLessons,
                          completedLessons,
                        ).filter((entry) => entry.lesson.epochId === epoch.id);

                        return (
                          <section
                            key={civilizationId}
                            className="min-w-0 space-y-2.5"
                            aria-label={civilization?.name ?? civilizationId}
                          >
                            <div className="min-w-0">
                              <h3 className="break-words font-serif text-base font-semibold leading-snug text-ink">
                                {civilization?.name ?? civilizationId}
                              </h3>
                              {civilization ? (
                                <p className="text-xs text-ink-muted">
                                  {civilization.periodLabel}
                                </p>
                              ) : null}
                            </div>

                            <ul className="space-y-2">
                              {lessonStates.map(({ lesson, status }) => {
                                const isLocked = status === 'locked';
                                const isCompleted = status === 'completed';

                                return (
                                  <li key={lesson.id} className="min-w-0">
                                    <button
                                      type="button"
                                      disabled={isLocked}
                                      onClick={() => {
                                        onOpenLesson(lesson.id);
                                      }}
                                      className={[
                                        'flex min-h-12 w-full min-w-0 flex-col gap-1.5 rounded-xl border px-3.5 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                                        isLocked
                                          ? 'cursor-not-allowed border-hairline/70 bg-stone-subtle/50 text-ink-muted'
                                          : isCompleted
                                            ? 'border-gold/35 bg-gold-soft/40 text-ink hover:bg-gold-soft/65'
                                            : 'border-hairline bg-paper text-ink hover:border-navy/40 hover:bg-surface',
                                      ].join(' ')}
                                    >
                                      <span className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                                        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                                          {lesson.periodLabel} ·{' '}
                                          {lesson.estimatedMinutes} Min.
                                        </span>
                                        <span
                                          className={[
                                            'inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em]',
                                            isCompleted
                                              ? 'text-bronze'
                                              : isLocked
                                                ? 'text-ink-muted'
                                                : 'text-navy',
                                          ].join(' ')}
                                        >
                                          {isCompleted ? (
                                            <Check
                                              className="h-3 w-3 shrink-0"
                                              aria-hidden="true"
                                            />
                                          ) : isLocked ? (
                                            <Lock
                                              className="h-3 w-3 shrink-0"
                                              aria-hidden="true"
                                            />
                                          ) : null}
                                          {STATUS_LABELS[status]}
                                        </span>
                                      </span>

                                      <span className="flex w-full min-w-0 items-center justify-between gap-3">
                                        {lesson.imageSrc ? (
                                          <img
                                            src={resolveAssetUrl(lesson.imageSrc)}
                                            alt=""
                                            aria-hidden="true"
                                            className="h-10 w-12 shrink-0 rounded-lg border border-hairline/70 object-cover"
                                          />
                                        ) : null}
                                        <span className="min-w-0 flex-1 break-words text-sm font-semibold leading-snug">
                                          {lesson.title}
                                        </span>
                                        {!isLocked ? (
                                          <ArrowRight
                                            className="h-3.5 w-3.5 shrink-0 text-bronze"
                                            aria-hidden="true"
                                          />
                                        ) : null}
                                      </span>
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          </section>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
