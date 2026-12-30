import {
  ArrowRight,
  Check,
  Compass,
  Flame,
  Headphones,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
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
import { getDailyGoalStatus } from './engine.ts';
import {
  getDueReviewItems,
  getNextUpcomingReviewSummary,
} from './spacedRepetition.ts';
import { getEffectiveCurrentStreak } from './streak.ts';
import {
  getCivilizationLessonStates,
  type CivilizationLessonState,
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
  onOpenCourses?: () => void;
  onOpenPath?: (pathId: string) => void;
  onOpenPathBossMix?: (pathId: string) => void;
  onOpenTimeline?: () => void;
}

function formatStreakLabel(streakDays: number): string {
  return `${streakDays} ${streakDays === 1 ? 'Tag' : 'Tage'}`;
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

/**
 * Kompaktes Tages-Dashboard (#/):
 * Ruhige helle Optik mit hohem Kontrast — Tagesziel, Streak, Heute dran,
 * Wiederholung, Daily Challenge und direkter Einstieg in „Kurse“.
 */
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
  onOpenCourses,
  onOpenPath,
  onOpenPathBossMix,
}: StartDashboardProps) {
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

  const allLessonStates: CivilizationLessonState[] = [];
  for (const civilization of civilizations) {
    const civLessons = lessons.filter(
      (lesson) => lesson.civilizationId === civilization.id,
    );
    allLessonStates.push(
      ...getCivilizationLessonStates(
        civLessons,
        profile.progress.completedLessons,
      ),
    );
  }

  const featuredEntry = pickFeaturedLesson(allLessonStates, profile.interests);
  const caesarEntry = allLessonStates.find(
    (entry) => entry.lesson.id === 'caesar-rubikon',
  );
  const quickLessons = [
    ...(featuredEntry ? [featuredEntry] : []),
    ...(caesarEntry && caesarEntry.lesson.id !== featuredEntry?.lesson.id
      ? [caesarEntry]
      : []),
  ];

  const featuredPaths = (paths ?? []).slice(0, 3);
  const romePath = paths?.find((p) => p.id === 'roemisches-reich');

  return (
    <div className="w-full min-w-0 space-y-9">
      {/* Offene Tages-Kopfzeile + kompakte Status-Kacheln */}
      <header className="space-y-5 border-b border-hairline pb-7">
        <div className="space-y-1">
          <h1 className="break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            Willkommen, {profile.name}
          </h1>
          <p className="text-[15px] text-ink-muted">
            Dein heutiger Überblick — kurz, ruhig und klar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-2 rounded-2xl border border-hairline bg-surface p-4">
            <div className="flex items-baseline justify-between gap-2 text-[13px]">
              <span className="font-medium text-ink-muted">Tagesziel</span>
              <span className="font-semibold tabular-nums text-ink">
                {dailyGoal.earnedToday} / {dailyGoal.goalXp} XP
              </span>
            </div>
            {dailyGoal.isCompleted ? (
              <p className="text-xs font-semibold text-bronze">
                Tagesziel erreicht
              </p>
            ) : null}
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-stone-subtle"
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
                className="h-full rounded-full bg-navy transition-[width] duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface p-4">
            <p className="text-[13px] font-medium text-ink-muted">Streak</p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-ink">
              {formatStreakLabel(streakDays)}
            </p>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface p-4">
            <p className="text-[13px] font-medium text-ink-muted">Gesamt-XP</p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-ink">
              {formattedTotalXp} XP
            </p>
          </div>
        </div>
      </header>

      {/* Heute dran: Haupt-Fokus + Wiederholung / Daily Challenge */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Heute dran
          </h2>

          {quickLessons.map((entry, idx) => {
            const frame = getImageFrameSpec(entry.lesson.imageSrc);
            const isCompleted = entry.status === 'completed';

            return (
              <article
                key={entry.lesson.id}
                className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_4px_16px_rgba(21,24,33,0.04)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-[170px_minmax(0,1fr)]">
                  {entry.lesson.imageSrc ? (
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden sm:aspect-auto ${frame.backdropClass}`}
                    >
                      <img
                        src={resolveAssetUrl(entry.lesson.imageSrc)}
                        alt={entry.lesson.imageAlt ?? entry.lesson.title}
                        className={frame.imgClass}
                      />
                    </div>
                  ) : null}

                  <div className="flex min-w-0 flex-col gap-2.5 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                      <span className="font-medium text-bronze">
                        {entry.lesson.periodLabel} ·{' '}
                        {entry.lesson.estimatedMinutes} Min.
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-bronze">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Abgeschlossen</span>
                        </span>
                      ) : null}
                    </div>

                    <h3 className="break-words font-serif text-xl font-semibold leading-snug text-ink sm:text-2xl">
                      {entry.lesson.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-ink-muted">
                      {entry.lesson.subtitle}
                    </p>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(entry.lesson.id)}
                        className={[
                          'inline-flex min-h-12 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                          idx === 0
                            ? 'bg-navy text-paper hover:bg-navy-soft'
                            : 'border border-navy/25 bg-paper text-navy hover:bg-stone-subtle',
                        ].join(' ')}
                      >
                        <span>
                          {isCompleted ? 'Erneut öffnen' : 'Weiterlernen'}
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Kurzrunden
          </h2>

          <section
            aria-label="Wiederholungen"
            className="space-y-3 rounded-2xl border border-hairline bg-surface p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <p className="text-[13px] font-semibold text-bronze">
                  1/3/7-Wiederholung
                </p>
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {dueItems.length > 0
                    ? 'Fällige Auffrischung'
                    : 'Keine Wiederholungen fällig'}
                </h3>
              </div>
              <RotateCcw className="mt-1 h-5 w-5 shrink-0 text-bronze" aria-hidden="true" />
            </div>

            {dueItems.length > 0 ? (
              <button
                type="button"
                onClick={onStartReview}
                className="inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Heute wiederholen ({dueItems.length})</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <div className="space-y-1.5 text-[14px] text-ink-muted">
                <p>Alles Aktuelle wurde bereits bearbeitet.</p>
                {upcomingReview ? (
                  <p className="text-[13px] font-semibold text-bronze">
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
              className="flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface p-5 text-left transition-colors hover:bg-stone-subtle/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="flex min-w-0 items-start gap-3">
                <Flame className="mt-0.5 h-5 w-5 shrink-0 text-bronze" aria-hidden="true" />
                <span className="min-w-0 space-y-0.5">
                  <span className="block font-serif text-lg font-semibold text-ink">
                    Tägliche Kurzrunde
                  </span>
                  <span className="block text-[13px] text-ink-muted">
                    {dailyChallengeDone
                      ? 'Heute erledigt — erneut spielen'
                      : '60 Sek. gemischte Fragen'}
                  </span>
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
            </button>
          ) : null}

          {onOpenAi ? (
            <button
              type="button"
              onClick={onOpenAi}
              className="flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface p-5 text-left transition-colors hover:bg-stone-subtle/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="flex min-w-0 items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-bronze" aria-hidden="true" />
                <span className="min-w-0 space-y-0.5">
                  <span className="block font-serif text-lg font-semibold text-ink">
                    KI-Begleiter fragen
                  </span>
                  <span className="block text-[13px] text-ink-muted">
                    Erklärungen, Quellen &amp; Zeitzeugen
                  </span>
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </section>

      {/* Schnellzugriff auf „Kurse“ & Medien-Überblick */}
      {paths && paths.length > 0 && onOpenPath ? (
        <section
          aria-label="Kurse Schnellzugriff"
          className="space-y-4 border-t border-hairline pt-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-ink">
              <Compass className="h-5 w-5 text-bronze" aria-hidden="true" />
              <span>Kurse im Überblick</span>
            </h2>
            {onOpenCourses ? (
              <button
                type="button"
                onClick={onOpenCourses}
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink"
              >
                <span>Alle {paths.length} Kurse öffnen</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featuredPaths.map((path) => {
              const done = path.stations.filter((st) =>
                Object.hasOwn(profile.progress.completedLessons, st.lessonId),
              ).length;
              const frame = getImageFrameSpec(path.coverImageSrc);

              return (
                <button
                  key={path.id}
                  type="button"
                  onClick={() => onOpenPath(path.id)}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-surface text-left transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <div
                    className={`aspect-[16/9] w-full overflow-hidden ${frame.backdropClass}`}
                  >
                    <img
                      src={resolveAssetUrl(path.coverImageSrc)}
                      alt={path.coverImageAlt}
                      className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="space-y-1 p-4">
                    <p className="text-[13px] font-medium tabular-nums text-ink-muted">
                      {done} / {path.stations.length} Stationen
                    </p>
                    <h3 className="font-serif text-lg font-semibold leading-snug text-ink">
                      {path.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {(overviewMedia || romePath) && onOpenPathBossMix ? (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {overviewMedia && onOpenCourses ? (
                <button
                  type="button"
                  onClick={onOpenCourses}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-stone-subtle"
                >
                  <Headphones className="h-4 w-4 text-bronze" aria-hidden="true" />
                  <span>Hörfolge &amp; Video: Antike im Überblick</span>
                </button>
              ) : null}
              {romePath ? (
                <button
                  type="button"
                  onClick={() => onOpenPath(romePath.id)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-stone-subtle"
                >
                  <span>Das Römische Reich öffnen</span>
                  <ArrowRight className="h-4 w-4 text-bronze" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
