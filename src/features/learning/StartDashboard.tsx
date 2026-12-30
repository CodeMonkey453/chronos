import { ArrowRight, Check, Lock, RotateCcw, Sparkles } from 'lucide-react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import type {
  Civilization,
  EpochId,
  Lesson,
  LocalDateString,
  UserProfile,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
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
  onOpenAi?: () => void;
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

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function StartDashboard({
  profile,
  civilizations,
  lessons,
  today,
  onOpenLesson,
  onStartReview,
  onOpenAi,
}: StartDashboardProps) {
  const reduceMotion = prefersReducedMotion();
  const dailyGoal = getDailyGoalStatus(profile.progress, today);
  const streakDays = getEffectiveCurrentStreak(profile.progress, today);
  const dueItems = getDueReviewItems(profile.progress.reviewQueue, today);
  const upcomingReview =
    dueItems.length === 0
      ? getNextUpcomingReviewSummary(profile.progress.reviewQueue, today)
      : null;
  const progressPercent = Math.round(dailyGoal.ratio * 100);
  const formattedTotalXp = profile.progress.totalXp.toLocaleString('de-DE');

  return (
    <div className="w-full min-w-0 space-y-8">
      <section
        aria-label="Übersicht"
        className="relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-navy-deep via-navy to-navy-soft p-6 text-paper shadow-[0_16px_38px_rgba(14,21,37,0.22)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {!reduceMotion ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={resolveAssetUrl('images/hero-astrolabe-poster.webp')}
              className="h-full w-full object-cover opacity-25"
            >
              <source
                src={resolveAssetUrl('media/hero-astrolabe.mp4')}
                type="video/mp4"
              />
            </video>
          ) : (
            <img
              src={resolveAssetUrl('images/hero-astrolabe-poster.webp')}
              alt=""
              className="h-full w-full object-cover opacity-20"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-navy-deep/88 via-navy/82 to-navy-soft/88" />
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
          <div className="min-w-0 space-y-5">
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
                Lernübersicht
              </p>
              <h1 className="break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-paper md:text-4xl">
                Willkommen, {profile.name}
              </h1>
            </div>

            <div className="space-y-2.5 rounded-2xl border border-white/10 bg-white/6 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-paper/70">
                  Tagesziel
                </span>
                <span className="text-sm font-semibold tabular-nums text-gold-bright">
                  {dailyGoal.earnedToday} / {dailyGoal.goalXp} XP
                </span>
              </div>

              <div
                className="h-2 w-full overflow-hidden rounded-full bg-white/15"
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
                  className="h-full rounded-full bg-gradient-to-r from-gold to-gold-bright transition-[width] duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {dailyGoal.isCompleted ? (
                <p className="text-xs font-medium text-gold-bright">
                  Tagesziel erreicht
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="min-w-0 space-y-0.5 rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-paper/65">
                  Streak
                </p>
                <p className="font-serif text-2xl font-semibold tabular-nums text-paper">
                  {formatStreakLabel(streakDays)}
                </p>
              </div>
              <div className="min-w-0 space-y-0.5 rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-paper/65">
                  Gesamt-XP
                </p>
                <p className="font-serif text-2xl font-semibold tabular-nums text-gold-bright">
                  {formattedTotalXp} XP
                </p>
              </div>
            </div>
          </div>

          <section
            aria-label="Wiederholungen"
            className="flex flex-col justify-between gap-4 rounded-2xl border border-gold/25 bg-white/8 p-5 backdrop-blur-xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
                  1 / 3 / 7 Wiederholung
                </p>
                <h2 className="font-serif text-xl font-semibold leading-snug text-paper">
                  {dueItems.length > 0
                    ? 'Fällige Auffrischung'
                    : 'Keine Wiederholungen fällig'}
                </h2>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/15 text-gold-bright">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            {dueItems.length > 0 ? (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-paper/80">
                  {dueItems.length === 1
                    ? 'Eine Frage aus vergangenen Lektionen steht heute zur Wiederholung bereit.'
                    : `${dueItems.length} Fragen aus vergangenen Lektionen stehen heute zur Wiederholung bereit.`}
                </p>
                <button
                  type="button"
                  onClick={onStartReview}
                  className="inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-navy-deep shadow-[0_6px_18px_rgba(200,162,74,0.28)] transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
                >
                  <span>Heute wiederholen ({dueItems.length})</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <p className="text-sm leading-relaxed text-paper/75">
                  Alle fälligen Fragen wurden bearbeitet. Neue Aufgaben erscheinen automatisch nach dem 1/3/7-Tage-Rhythmus.
                </p>
                {upcomingReview ? (
                  <p className="inline-flex items-center rounded-lg border border-gold/30 bg-gold/14 px-3 py-1.5 text-xs font-medium text-gold-bright">
                    {upcomingReview.daysUntil === 1
                      ? `Nächste Wiederholung: morgen (${upcomingReview.countAtNextDate})`
                      : `Nächste Wiederholung: in ${upcomingReview.daysUntil} Tagen (${upcomingReview.countAtNextDate})`}
                  </p>
                ) : null}
              </div>
            )}
          </section>
        </div>
      </section>

      {onOpenAi ? (
        <section aria-label="KI-Begleiter">
          <button
            type="button"
            onClick={onOpenAi}
            className="flex min-h-12 w-full items-center justify-between gap-4 rounded-2xl border border-gold/35 bg-gradient-to-r from-gold-soft/90 via-surface to-surface p-4 text-left shadow-[0_4px_16px_rgba(18,24,38,0.06)] transition-all hover:border-gold hover:shadow-[0_8px_22px_rgba(18,24,38,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            <span className="flex min-w-0 items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold-bright shadow-[0_4px_10px_rgba(15,23,42,0.2)]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 space-y-0.5">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  KI-Seite · Erklärungen &amp; Zeitzeugen
                </span>
                <span className="block break-words font-serif text-lg font-semibold leading-snug text-ink">
                  Fragen an den KI-Begleiter stellen
                </span>
              </span>
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-bronze"
              aria-hidden="true"
            />
          </button>
        </section>
      ) : null}

      <section className="space-y-5" aria-label="Lektionspfade">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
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
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {civilizations.map((civilization) => {
              const visual = EPOCH_VISUALS[civilization.epochId];
              const motifUrl = resolveAssetUrl(visual.motifPath);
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
              const completionPercent =
                lessonStates.length > 0
                  ? Math.round((completedCount / lessonStates.length) * 100)
                  : 0;

              return (
                <article
                  key={civilization.id}
                  className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_6px_22px_rgba(18,24,38,0.07)]"
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${visual.bandClass}`}
                  />

                  <div className="p-5">
                    <header className="flex items-start gap-4 border-b border-hairline pb-4">
                      <img
                        src={motifUrl}
                        alt=""
                        aria-hidden="true"
                        className="h-14 w-20 shrink-0 rounded-xl border border-hairline/70 object-cover shadow-sm"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] ${visual.badgeClass}`}
                          >
                            {EPOCH_LABELS[civilization.epochId]}
                          </span>
                          <span className="text-xs font-medium tabular-nums text-ink-muted">
                            {completedCount} / {lessonStates.length}
                          </span>
                        </div>
                        <h3 className="break-words font-serif text-xl font-semibold leading-snug text-ink">
                          {civilization.name}
                        </h3>
                        <p className="text-xs text-ink-muted">
                          {civilization.periodLabel} · {civilization.subtitle}
                        </p>
                      </div>
                    </header>

                    {lessonStates.length > 0 ? (
                      <div
                        className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-subtle"
                        aria-hidden="true"
                      >
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${visual.bandClass} transition-[width] duration-300`}
                          style={{ width: `${completionPercent}%` }}
                        />
                      </div>
                    ) : null}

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
                                  'absolute left-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border text-xs shadow-xs',
                                  isCompleted
                                    ? 'border-gold bg-navy text-gold-bright'
                                    : isLocked
                                      ? 'border-hairline bg-stone-subtle text-ink-muted'
                                      : 'border-navy/30 bg-surface font-semibold text-navy',
                                ].join(' ')}
                              >
                                {isCompleted ? (
                                  <Check className="h-3.5 w-3.5" />
                                ) : isLocked ? (
                                  <Lock className="h-3.5 w-3.5" />
                                ) : (
                                  <span className="tabular-nums">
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
                                  'flex min-h-12 w-full min-w-0 flex-col gap-1.5 rounded-xl border px-3.5 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                                  isLocked
                                    ? 'cursor-not-allowed border-hairline/70 bg-stone-subtle/50 text-ink-muted'
                                    : isCompleted
                                      ? 'border-gold/35 bg-gold-soft/40 text-ink hover:bg-gold-soft/65'
                                      : 'border-hairline bg-paper text-ink hover:border-navy/40 hover:bg-surface hover:shadow-xs',
                                ].join(' ')}
                              >
                                <span className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                                  <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                                    {lesson.periodLabel} ·{' '}
                                    {lesson.estimatedMinutes} Min.
                                  </span>
                                  <span
                                    className={[
                                      'text-[11px] font-semibold uppercase tracking-[0.08em]',
                                      isCompleted
                                        ? 'text-bronze'
                                        : isLocked
                                          ? 'text-ink-muted'
                                          : 'text-navy',
                                    ].join(' ')}
                                  >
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
                      </ol>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
