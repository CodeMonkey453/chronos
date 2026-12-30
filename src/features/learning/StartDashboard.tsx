import { ArrowRight, Check, Flame, Lock, RotateCcw, Sparkles } from 'lucide-react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  Civilization,
  EpochId,
  Lesson,
  LocalDateString,
  TopicMediaPack,
  TopicPath,
  UserProfile,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { TopicPathsSection } from '../paths/TopicPathsSection.tsx';
import { getDailyGoalStatus } from './engine.ts';
import {
  getDueReviewItems,
  getNextUpcomingReviewSummary,
} from './spacedRepetition.ts';
import { getEffectiveCurrentStreak } from './streak.ts';
import {
  getCivilizationLessonStates,
  type CivilizationLessonState,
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
  onStartDailyChallenge?: () => void;
  paths?: readonly TopicPath[];
  overviewMedia?: TopicMediaPack;
  onOpenPath?: (pathId: string) => void;
  onOpenPathBossMix?: (pathId: string) => void;
  onOpenTimeline?: () => void;
}

const STATUS_LABELS: Record<LessonUnlockStatus, string> = {
  completed: 'Abgeschlossen',
  unlocked: 'Offen',
  locked: 'Gesperrt',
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

function pickFeaturedLesson(
  allStates: readonly CivilizationLessonState[],
  interests: readonly EpochId[],
): CivilizationLessonState | null {
  const interestSet = new Set<EpochId>(interests);
  const matchingOpen = allStates.find(
    (entry) =>
      entry.status === 'unlocked' && interestSet.has(entry.lesson.epochId),
  );
  if (matchingOpen) {
    return matchingOpen;
  }
  const anyOpen = allStates.find((entry) => entry.status === 'unlocked');
  if (anyOpen) {
    return anyOpen;
  }
  return allStates.find((entry) => entry.status !== 'locked') ?? null;
}

export function StartDashboard({
  profile,
  civilizations,
  lessons,
  today,
  onOpenLesson,
  onStartReview,
  onOpenAi,
  onStartDailyChallenge,
  paths,
  overviewMedia,
  onOpenPath,
  onOpenPathBossMix,
  onOpenTimeline,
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
  const dailyChallengeDone =
    profile.progress.completedDailyChallenges.includes(today);

  const statesByCivilization = new Map<string, CivilizationLessonState[]>();
  const allLessonStates: CivilizationLessonState[] = [];
  const civilizationById = new Map<string, Civilization>();

  for (const civilization of civilizations) {
    civilizationById.set(civilization.id, civilization);
    const civLessons = lessons.filter(
      (lesson) => lesson.civilizationId === civilization.id,
    );
    const states = getCivilizationLessonStates(
      civLessons,
      profile.progress.completedLessons,
    );
    statesByCivilization.set(civilization.id, states);
    allLessonStates.push(...states);
  }

  const featuredEntry = pickFeaturedLesson(allLessonStates, profile.interests);
  const featuredCiv = featuredEntry
    ? civilizationById.get(featuredEntry.lesson.civilizationId)
    : undefined;

  return (
    <div className="w-full min-w-0 space-y-10">
      {/* Kompakte Nachtblau-Statusleiste */}
      <section
        aria-label="Übersicht"
        className="relative overflow-hidden rounded-3xl bg-navy-deep px-6 py-6 text-paper shadow-[0_16px_38px_rgba(14,21,37,0.2)] sm:px-8 sm:py-7"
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
              className="h-full w-full object-cover opacity-20"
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
              className="h-full w-full object-cover opacity-18"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy/85 to-navy-soft/88" />
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center">
          <div className="min-w-0 space-y-4">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                Lernübersicht
              </p>
              <h1 className="break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-paper sm:text-4xl">
                Willkommen, {profile.name}
              </h1>
            </div>

            <div className="max-w-md space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-paper/65">
                  Tagesziel
                </span>
                <span className="text-sm font-semibold tabular-nums text-gold-bright">
                  {dailyGoal.earnedToday} / {dailyGoal.goalXp} XP
                </span>
              </div>
              <div
                className="h-1.5 w-full overflow-hidden rounded-full bg-white/15"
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
          </div>

          <div className="grid grid-cols-2 divide-x divide-white/15 border-t border-white/12 pt-4 lg:border-t-0 lg:border-l lg:border-white/15 lg:pl-6 lg:pt-0">
            <div className="min-w-0 pr-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-paper/60">
                Streak
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-paper sm:text-3xl">
                {formatStreakLabel(streakDays)}
              </p>
            </div>
            <div className="min-w-0 pl-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-paper/60">
                Gesamt-XP
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-gold-bright sm:text-3xl">
                {formattedTotalXp} XP
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetrisches Magazin-Feature: Leit-Lektion + offene Aktionsspalte */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
        {featuredEntry ? (
          (() => {
            const visual = EPOCH_VISUALS[featuredEntry.lesson.epochId];
            const frame = getImageFrameSpec(featuredEntry.lesson.imageSrc);
            const imgUrl = featuredEntry.lesson.imageSrc
              ? resolveAssetUrl(featuredEntry.lesson.imageSrc)
              : resolveAssetUrl(visual.motifPath);

            return (
              <article
                aria-label="Empfohlene Lektion"
                className="group min-w-0 space-y-4"
              >
                <div
                  className={`aspect-[16/10] w-full overflow-hidden rounded-2xl ${frame.backdropClass}`}
                >
                  <img
                    src={imgUrl}
                    alt={
                      featuredEntry.lesson.imageAlt ??
                      featuredEntry.lesson.title
                    }
                    className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`}
                  />
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] ${visual.badgeClass}`}
                    >
                      {visual.label}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {featuredCiv?.name ?? featuredEntry.lesson.civilizationId} ·{' '}
                      {featuredEntry.lesson.periodLabel} ·{' '}
                      {featuredEntry.lesson.estimatedMinutes} Min.
                    </span>
                  </div>

                  <h2 className="break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-ink">
                    {featuredEntry.lesson.title}
                  </h2>

                  <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {featuredEntry.lesson.subtitle}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(featuredEntry.lesson.id)}
                      className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-gold-bright shadow-[0_8px_20px_rgba(14,21,37,0.18)] transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <span>
                        {featuredEntry.status === 'completed'
                          ? 'Erneut vertiefen'
                          : 'Weiterlernen'}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })()
        ) : null}

        <div className="flex min-w-0 flex-col divide-y divide-hairline border-t border-b border-hairline">
          <section aria-label="Wiederholungen" className="space-y-3 py-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  1 / 3 / 7 Wiederholung
                </p>
                <h2 className="font-serif text-xl font-semibold leading-snug text-ink">
                  {dueItems.length > 0
                    ? 'Fällige Auffrischung'
                    : 'Keine Wiederholungen fällig'}
                </h2>
              </div>
              <RotateCcw
                className="mt-1 h-4 w-4 shrink-0 text-bronze"
                aria-hidden="true"
              />
            </div>

            {dueItems.length > 0 ? (
              <div className="space-y-3.5">
                <p className="text-sm leading-relaxed text-ink-muted">
                  {dueItems.length === 1
                    ? 'Eine Frage aus vergangenen Lektionen steht heute zur Wiederholung bereit.'
                    : `${dueItems.length} Fragen aus vergangenen Lektionen stehen heute zur Wiederholung bereit.`}
                </p>
                <button
                  type="button"
                  onClick={onStartReview}
                  className="inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-navy-deep shadow-[0_6px_16px_rgba(200,162,74,0.28)] transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span>Heute wiederholen ({dueItems.length})</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm leading-relaxed text-ink-muted">
                  Alle fälligen Fragen wurden bearbeitet. Neue Aufgaben erscheinen
                  automatisch nach dem 1/3/7-Tage-Rhythmus.
                </p>
                {upcomingReview ? (
                  <p className="text-xs font-semibold text-bronze">
                    {upcomingReview.daysUntil === 1
                      ? `Nächste Wiederholung: morgen (${upcomingReview.countAtNextDate})`
                      : `Nächste Wiederholung: in ${upcomingReview.daysUntil} Tagen (${upcomingReview.countAtNextDate})`}
                  </p>
                ) : null}
              </div>
            )}
          </section>

          {onStartDailyChallenge ? (
            <button
              type="button"
              onClick={onStartDailyChallenge}
              className="group flex min-h-12 w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-stone-subtle/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="flex min-w-0 items-start gap-3.5">
                <Flame
                  className="mt-1 h-5 w-5 shrink-0 text-bronze"
                  aria-hidden="true"
                />
                <span className="min-w-0 space-y-0.5">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                    Daily Challenge · 60 Sek.
                  </span>
                  <span className="block font-serif text-lg font-semibold leading-snug text-ink">
                    Tägliche Kurzrunde
                  </span>
                  <span className="block text-xs text-ink-muted">
                    {dailyChallengeDone
                      ? 'Heute bereits erledigt — erneut spielen'
                      : 'Gemischte Fragen · zählt für deinen Streak'}
                  </span>
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-bronze transition-transform motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ) : null}

          {onOpenAi ? (
            <button
              type="button"
              onClick={onOpenAi}
              className="group flex min-h-12 w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-stone-subtle/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="flex min-w-0 items-start gap-3.5">
                <Sparkles
                  className="mt-1 h-5 w-5 shrink-0 text-bronze"
                  aria-hidden="true"
                />
                <span className="min-w-0 space-y-0.5">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                    KI-Seite · Erklärungen &amp; Zeitzeugen
                  </span>
                  <span className="block font-serif text-lg font-semibold leading-snug text-ink">
                    Fragen an den KI-Begleiter stellen
                  </span>
                  <span className="block text-xs text-ink-muted">
                    Epochen-Überblick, Quellenfragen und Perspektiven
                  </span>
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-bronze transition-transform motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ) : null}
        </div>
      </section>

      {/* Universelle Themen-Pfade (Duolingo-Schach-Modus für alle Themen) */}
      {paths && paths.length > 0 && onOpenPath && onOpenPathBossMix && onOpenTimeline ? (
        <TopicPathsSection
          paths={paths}
          completedLessons={profile.progress.completedLessons}
          completedPathBossMixes={profile.progress.completedPathBossMixes}
          overviewMedia={overviewMedia}
          onOpenPath={onOpenPath}
          onOpenPathBossMix={onOpenPathBossMix}
          onOpenTimeline={onOpenTimeline}
        />
      ) : null}

      {/* Offene Lektionspfade ohne Karton-in-Karton */}
      <section className="space-y-6 border-t border-hairline pt-8" aria-label="Lektionspfade">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
            Lektionspfade
          </p>
          <h2 className="font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl">
            Epochen &amp; Kulturen
          </h2>
        </div>

        {civilizations.length === 0 ? (
          <p className="text-sm leading-relaxed text-ink-muted">
            Aktuell sind noch keine Lektionspfade hinterlegt.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-2">
            {civilizations.map((civilization) => {
              const visual = EPOCH_VISUALS[civilization.epochId];
              const lessonStates =
                statesByCivilization.get(civilization.id) ?? [];
              const completedCount = lessonStates.filter(
                (entry) => entry.status === 'completed',
              ).length;
              const completionPercent =
                lessonStates.length > 0
                  ? Math.round((completedCount / lessonStates.length) * 100)
                  : 0;
              const leadPhoto = lessonStates[0]?.lesson.imageSrc;
              const leadFrame = getImageFrameSpec(leadPhoto);
              const headerImgUrl = leadPhoto
                ? resolveAssetUrl(leadPhoto)
                : resolveAssetUrl(visual.motifPath);

              return (
                <article
                  key={civilization.id}
                  className={`min-w-0 space-y-4 border-t-2 ${visual.chapterRuleClass} pt-5`}
                >
                  <header className="flex items-start gap-4">
                    <div
                      className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl ${leadFrame.backdropClass}`}
                    >
                      <img
                        src={headerImgUrl}
                        alt=""
                        aria-hidden="true"
                        className={leadFrame.imgClass}
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${visual.accentTextClass}`}
                        >
                          {visual.label}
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
                      className="h-1 w-full overflow-hidden rounded-full bg-stone-subtle"
                      aria-hidden="true"
                    >
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${visual.bandClass} transition-[width] duration-300`}
                        style={{ width: `${completionPercent}%` }}
                      />
                    </div>
                  ) : null}

                  {lessonStates.length === 0 ? (
                    <p className="text-sm text-ink-muted">
                      Für dieses Volk sind noch keine Lektionen verfügbar.
                    </p>
                  ) : (
                    <ol className="divide-y divide-hairline border-t border-b border-hairline">
                      {lessonStates.map(
                        ({ lesson, status, unlockingLessonTitle }) => {
                          const isLocked = status === 'locked';
                          const isCompleted = status === 'completed';

                          const hintId =
                            isLocked && unlockingLessonTitle
                              ? `start-unlock-hint-${lesson.id}`
                              : undefined;

                          return (
                            <li key={lesson.id} className="min-w-0 py-3.5">
                              <button
                                type="button"
                                disabled={isLocked}
                                aria-describedby={hintId}
                                onClick={() => onOpenLesson(lesson.id)}
                                className={[
                                  'group flex min-h-12 w-full min-w-0 items-start gap-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                                  isLocked
                                    ? 'cursor-not-allowed text-ink-muted opacity-80'
                                    : 'text-ink hover:bg-stone-subtle/35',
                                ].join(' ')}
                              >
                                <span
                                  aria-hidden="true"
                                  className={[
                                    'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs',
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
                                    <Lock className="h-3 w-3" />
                                  ) : (
                                    <span className="tabular-nums">
                                      {lesson.orderInCivilization}
                                    </span>
                                  )}
                                </span>

                                <span className="min-w-0 flex-1 space-y-1">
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
                                            : visual.accentTextClass,
                                      ].join(' ')}
                                    >
                                      {STATUS_LABELS[status]}
                                    </span>
                                  </span>

                                  <span className="block break-words font-serif text-base font-semibold leading-snug">
                                    {lesson.title}
                                  </span>
                                </span>

                                {!isLocked ? (
                                  <ArrowRight
                                    className="mt-1.5 h-3.5 w-3.5 shrink-0 text-bronze transition-transform motion-safe:group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                ) : null}
                              </button>
                              {hintId && unlockingLessonTitle ? (
                                <p
                                  id={hintId}
                                  className="mt-0.5 pl-10.5 text-xs font-medium text-ink-muted"
                                >
                                  Nach „{unlockingLessonTitle}“
                                </p>
                              ) : null}
                            </li>
                          );
                        },
                      )}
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
