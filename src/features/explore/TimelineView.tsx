import { useId } from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { getCivilizationLessonStates } from '../learning/index.ts';
import type { LessonUnlockStatus } from '../learning/index.ts';
import type {
  Civilization,
  Epoch,
  Lesson,
  LessonCompletion,
} from '../../types/index.ts';

export interface TimelineViewProps {
  epochs: readonly Epoch[];
  civilizations: readonly Civilization[];
  lessons: readonly Lesson[];
  completedLessons: Readonly<Record<string, LessonCompletion>>;
  onOpenLesson: (lessonId: string) => void;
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
}: TimelineViewProps) {
  const headingPrefix = useId();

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
    <div className="w-full min-w-0 space-y-8">
      <header className="space-y-1.5">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
          Zeitachse
        </p>
        <h1 className="break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-ink">
          Weltgeschichte im Überblick
        </h1>
        <p className="text-sm leading-relaxed text-ink-muted">
          Von den frühen Schriftkulturen bis zum 20. Jahrhundert — gegliedert in sechs Epochen.
        </p>
      </header>

      <ol className="relative space-y-6 border-l border-hairline pl-6">
        {sortedEpochs.map((epoch) => {
          const headingId = `${headingPrefix}-${epoch.id}`;
          const epochLessons = lessons.filter(
            (lesson) => lesson.epochId === epoch.id,
          );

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

          return (
            <li
              key={epoch.id}
              data-epoch-id={epoch.id}
              className="relative min-w-0"
            >
              <span
                aria-hidden="true"
                className={[
                  'absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border ring-4 ring-paper',
                  hasLessons
                    ? 'border-bronze bg-bronze'
                    : 'border-hairline bg-stone-subtle',
                ].join(' ')}
              />

              <article
                aria-labelledby={headingId}
                className={[
                  'min-w-0 rounded-2xl border p-5',
                  hasLessons
                    ? 'border-hairline bg-surface shadow-[0_1px_2px_rgba(24,23,21,0.04)]'
                    : 'border-hairline/80 bg-surface/75',
                ].join(' ')}
              >
                <header className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums text-bronze">
                      {epoch.periodLabel}
                    </p>
                    {!hasLessons ? (
                      <span className="inline-flex items-center rounded-full border border-hairline bg-stone-subtle px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                        Bald verfügbar
                      </span>
                    ) : null}
                  </div>

                  <h2
                    id={headingId}
                    className="break-words font-serif text-xl font-semibold leading-snug text-ink"
                  >
                    {epoch.name}
                  </h2>

                  <p className="text-sm leading-relaxed text-ink-muted">
                    {epoch.summary}
                  </p>
                </header>

                {hasLessons ? (
                  <div className="mt-5 space-y-5 border-t border-hairline pt-4">
                    {civilizationIdsInEpoch.map((civilizationId) => {
                      const civilization =
                        civilizationById.get(civilizationId);
                      const allCivLessons =
                        lessonsByCivilization.get(civilizationId) ?? [];
                      const lessonStates = getCivilizationLessonStates(
                        allCivLessons,
                        completedLessons,
                      ).filter((entry) => entry.lesson.epochId === epoch.id);
                      const completedCount = lessonStates.filter(
                        (entry) => entry.status === 'completed',
                      ).length;

                      return (
                        <section
                          key={civilizationId}
                          className="min-w-0 space-y-2.5"
                          aria-label={civilization?.name ?? civilizationId}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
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
                            <span className="text-xs tabular-nums text-ink-muted">
                              {completedCount} / {lessonStates.length}
                            </span>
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
                                      'flex min-h-12 w-full min-w-0 flex-col gap-1.5 rounded-xl border px-3.5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                                      isLocked
                                        ? 'cursor-not-allowed border-hairline/70 bg-stone-subtle/50 text-ink-muted'
                                        : isCompleted
                                          ? 'border-hairline bg-paper/70 text-ink hover:bg-stone-subtle/70'
                                          : 'border-hairline bg-surface text-ink hover:border-bronze/50 hover:bg-paper',
                                    ].join(' ')}
                                  >
                                    <span className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                                      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                                        {lesson.periodLabel} · {lesson.estimatedMinutes} Min.
                                      </span>
                                      <span
                                        className={[
                                          'inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em]',
                                          isCompleted
                                            ? 'text-bronze'
                                            : isLocked
                                              ? 'text-ink-muted'
                                              : 'text-ink',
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
                                      <span className="min-w-0 flex-1 break-words text-sm font-medium leading-snug">
                                        {lesson.title}
                                      </span>
                                      {!isLocked ? (
                                        <ArrowRight
                                          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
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
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
