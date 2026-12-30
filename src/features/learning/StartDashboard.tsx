import { ArrowRight, Check, Lock, RotateCcw } from 'lucide-react';
import type {
  Civilization,
  EpochId,
  Lesson,
  LocalDateString,
  UserProfile,
} from '../../types/index.ts';
import { getDailyGoalStatus } from './engine.ts';
import {
  getDueReviewItems,
  getNextUpcomingReviewSummary,
} from './spacedRepetition.ts';
import { getEffectiveCurrentStreak } from './streak.ts';
import {
  getCivilizationLessonStates,
  type LessonUnlockStatus,
} from './unlocking.ts';

export interface StartDashboardProps {
  profile: UserProfile;
  civilizations: readonly Civilization[];
  lessons: readonly Lesson[];
  today: LocalDateString;
  onOpenLesson: (lessonId: string) => void;
  onStartReview: () => void;
}

const STATUS_LABELS: Record<LessonUnlockStatus, string> = {
  completed: 'Abgeschlossen',
  unlocked: 'Offen',
  locked: 'Gesperrt',
};

const EPOCH_LABELS: Record<EpochId, string> = {
  fruehgeschichte: 'Frühgeschichte',
  antike: 'Antike',
  mittelalter: 'Mittelalter',
  fruehe_neuzeit: 'Frühe Neuzeit',
  jh19: '19. Jahrhundert',
  jh20: '20. Jahrhundert',
};

function formatStreakLabel(streakDays: number): string {
  return `${streakDays} ${streakDays === 1 ? 'Tag' : 'Tage'}`;
}

export function StartDashboard({
  profile,
  civilizations,
  lessons,
  today,
  onOpenLesson,
  onStartReview,
}: StartDashboardProps) {
  const dailyGoal = getDailyGoalStatus(profile.progress, today);
  const streakDays = getEffectiveCurrentStreak(profile.progress, today);
  const dueItems = getDueReviewItems(profile.progress.reviewQueue, today);
  const upcoming =
    dueItems.length === 0
      ? getNextUpcomingReviewSummary(profile.progress.reviewQueue, today)
      : null;
  const progressPercent = Math.round(dailyGoal.ratio * 100);
  const formattedTotalXp = profile.progress.totalXp.toLocaleString('de-DE');

  return (
    <div className="w-full min-w-0 space-y-8">
      <section className="space-y-5" aria-label="Übersicht">
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
            Lernübersicht
          </p>
          <h1 className="break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-ink">
            Willkommen, {profile.name}
          </h1>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface p-5 shadow-[0_1px_2px_rgba(24,23,21,0.04)]">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Tagesziel
              </span>
              <span className="text-sm font-medium tabular-nums text-ink">
                {dailyGoal.earnedToday} / {dailyGoal.goalXp} XP
              </span>
            </div>

            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-stone-subtle"
              role="progressbar"
              aria-label="Tagesziel"
              aria-valuemin={0}
              aria-valuemax={Math.max(dailyGoal.goalXp, 0)}
              aria-valuenow={Math.min(
                Math.max(dailyGoal.earnedToday, 0),
                Math.max(dailyGoal.goalXp, 0),
              )}
            >
              <div
                className="h-full rounded-full bg-bronze transition-[width] duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {dailyGoal.isCompleted ? (
              <p className="text-xs font-medium text-bronze">
                Tagesziel erreicht
              </p>
            ) : null}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 border-t border-hairline pt-4">
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Streak
              </p>
              <p className="font-serif text-xl font-semibold tabular-nums text-ink">
                {formatStreakLabel(streakDays)}
              </p>
            </div>
            <div className="min-w-0 space-y-0.5 border-l border-hairline pl-4">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Gesamt-XP
              </p>
              <p className="font-serif text-xl font-semibold tabular-nums text-ink">
                {formattedTotalXp} XP
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="rounded-2xl border border-hairline bg-surface p-5 shadow-[0_1px_2px_rgba(24,23,21,0.04)]"
        aria-label="Wiederholungen"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              1 / 3 / 7 Wiederholung
            </p>
            <h2 className="font-serif text-xl font-semibold leading-snug text-ink">
              {dueItems.length > 0
                ? 'Fällige Auffrischung'
                : 'Keine Wiederholungen fällig'}
            </h2>
          </div>
          <RotateCcw
            className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
            aria-hidden="true"
          />
        </div>

        {dueItems.length > 0 ? (
          <div className="mt-4 space-y-4">
            <p className="text-sm leading-relaxed text-ink-muted">
              {dueItems.length === 1
                ? 'Eine Frage aus vergangenen Lektionen steht heute zur Wiederholung bereit.'
                : `${dueItems.length} Fragen aus vergangenen Lektionen stehen heute zur Wiederholung bereit.`}
            </p>
            <button
              type="button"
              onClick={onStartReview}
              className="inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              <span>Heute wiederholen ({dueItems.length})</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="mt-2 space-y-2">
            <p className="text-sm leading-relaxed text-ink-muted">
              Alle fälligen Fragen wurden bearbeitet. Neue Aufgaben erscheinen automatisch nach dem 1/3/7-Tage-Rhythmus.
            </p>
            {upcoming !== null ? (
              <p className="text-xs font-medium tabular-nums text-bronze">
                {upcoming.daysUntil === 1
                  ? `Nächste Wiederholung: morgen (${upcoming.countAtNextDate})`
                  : `Nächste Wiederholung: in ${upcoming.daysUntil} Tagen (${upcoming.countAtNextDate})`}
              </p>
            ) : null}
          </div>
        )}
      </section>

      <section className="space-y-6" aria-label="Lektionspfade">
        <div className="space-y-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
            Lektionspfade
          </p>
          <h2 className="font-serif text-2xl font-semibold leading-tight text-ink">
            Epochen &amp; Kulturen
          </h2>
        </div>

        {civilizations.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Aktuell sind noch keine Lektionspfade hinterlegt.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {civilizations.map((civilization) => {
              const civilizationLessons = lessons.filter(
                (lesson) => lesson.civilizationId === civilization.id,
              );
              const lessonStates = getCivilizationLessonStates(
                civilizationLessons,
                profile.progress.completedLessons,
              );
              const completedCount = lessonStates.filter(
                (entry) => entry.status === 'completed',
              ).length;

              return (
                <article
                  key={civilization.id}
                  className="rounded-2xl border border-hairline bg-surface p-5 shadow-[0_1px_2px_rgba(24,23,21,0.04)]"
                >
                  <header className="space-y-1.5 border-b border-hairline pb-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
                        {EPOCH_LABELS[civilization.epochId]} · {civilization.periodLabel}
                      </p>
                      <span className="text-xs tabular-nums text-ink-muted">
                        {completedCount} / {lessonStates.length}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold leading-snug text-ink">
                      {civilization.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {civilization.subtitle}
                    </p>
                  </header>

                  {lessonStates.length === 0 ? (
                    <p className="pt-4 text-sm text-ink-muted">
                      Für dieses Volk sind noch keine Lektionen verfügbar.
                    </p>
                  ) : (
                    <ol className="relative mt-4 space-y-2.5 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-px before:bg-hairline">
                      {lessonStates.map(({ lesson, status }) => {
                        const isLocked = status === 'locked';
                        const isCompleted = status === 'completed';

                        return (
                          <li key={lesson.id} className="relative pl-10">
                            <span
                              aria-hidden="true"
                              className={[
                                'absolute left-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border text-xs',
                                isCompleted
                                  ? 'border-bronze bg-bronze text-paper'
                                  : isLocked
                                    ? 'border-hairline bg-stone-subtle text-ink-muted'
                                    : 'border-ink bg-surface text-ink',
                              ].join(' ')}
                            >
                              {isCompleted ? (
                                <Check className="h-3.5 w-3.5" />
                              ) : isLocked ? (
                                <Lock className="h-3.5 w-3.5" />
                              ) : (
                                <span className="tabular-nums font-medium">
                                  {lesson.orderInCivilization}
                                </span>
                              )}
                            </span>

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
                                    'text-[11px] font-medium uppercase tracking-[0.08em]',
                                    isCompleted
                                      ? 'text-bronze'
                                      : isLocked
                                        ? 'text-ink-muted'
                                        : 'text-ink',
                                  ].join(' ')}
                                >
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
                    </ol>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
