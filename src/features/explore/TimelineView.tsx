import { useId } from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  Civilization,
  Epoch,
  Lesson,
  LessonCompletion,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { AudioCapsule } from '../audio/index.ts';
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

interface EpochLessonEntry {
  lesson: Lesson;
  civilizationName: string;
  status: LessonUnlockStatus;
  unlockingLessonTitle?: string;
}

function StatusBadge({
  status,
  accentTextClass,
}: {
  status: LessonUnlockStatus;
  accentTextClass: string;
}) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-bronze">
        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {STATUS_LABELS.completed}
      </span>
    );
  }
  if (status === 'locked') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
        {STATUS_LABELS.locked}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.1em] ${accentTextClass}`}
    >
      {STATUS_LABELS.unlocked}
    </span>
  );
}

/**
 * Durchlaufender chronologischer Zeitstrahl im Geschichtsmagazin-Stil:
 * atmosphärischer Hero mit HashRouter-sicherer Sprungleiste, 6 farblich
 * unterschiedene Kapitel ohne verschachtelte Karton-Raster und asymmetrische
 * Leit-/Zeilen-Rhythmen.
 */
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

  const completedTotal = lessons.filter((lesson) =>
    Object.hasOwn(completedLessons, lesson.id),
  ).length;

  const scrollToEpoch = (epochId: string) => {
    document
      .getElementById(`epoch-section-${epochId}`)
      ?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full min-w-0 space-y-10">
      <header className="relative overflow-hidden rounded-3xl bg-navy-deep px-6 py-7 text-paper shadow-[0_18px_42px_rgba(14,21,37,0.2)] sm:px-8 sm:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={resolveAssetUrl('images/hero-astrolabe-poster.webp')}
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy-deep/90 via-navy/82 to-navy-soft/88" />
        </div>

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                Zeitachse · I – VI
              </p>
              <h1 className="break-words font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-paper sm:text-4xl lg:text-[2.65rem]">
                Weltgeschichte im Überblick
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-paper/75 sm:text-[15px]">
                Ein chronologischer Rundgang durch sechs Epochen — mit großen
                Bildtafeln, kurzen Audio-Intros und klaren Quellenverweisen.
              </p>
            </div>

            <div className="shrink-0 border-l border-gold/35 pl-4 text-left sm:text-right sm:border-l-0 sm:border-r sm:pl-0 sm:pr-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-paper/60">
                Gesamtfortschritt
              </p>
              <p className="mt-0.5 font-serif text-2xl font-semibold tabular-nums text-gold-bright">
                {completedTotal} / {lessons.length}
              </p>
            </div>
          </div>

          <nav
            aria-label="Epochen-Navigation"
            className="border-t border-white/12 pt-4"
          >
            <ul className="flex flex-wrap gap-2">
              {sortedEpochs.map((epoch) => {
                const visual = EPOCH_VISUALS[epoch.id];
                const epochLessons = lessons.filter(
                  (lesson) => lesson.epochId === epoch.id,
                );
                const doneCount = epochLessons.filter((lesson) =>
                  Object.hasOwn(completedLessons, lesson.id),
                ).length;
                const allDone =
                  epochLessons.length > 0 && doneCount === epochLessons.length;
                const started = doneCount > 0 && !allDone;

                return (
                  <li key={epoch.id}>
                    <button
                      type="button"
                      onClick={() => scrollToEpoch(epoch.id)}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-2 text-xs font-medium text-paper/90 transition-colors hover:border-gold/55 hover:bg-white/12 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
                    >
                      <span className="font-serif text-sm font-semibold text-gold-bright">
                        {visual.roman}
                      </span>
                      <span className="whitespace-nowrap">
                        {epoch.shortName}
                      </span>
                      <span
                        aria-hidden="true"
                        className={[
                          'h-2 w-2 shrink-0 rounded-full',
                          allDone
                            ? 'bg-gold-bright'
                            : started
                              ? 'border border-gold-bright bg-gold-bright/35'
                              : 'bg-white/25',
                        ].join(' ')}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      <ol className="relative space-y-12 md:space-y-16 md:before:pointer-events-none md:before:absolute md:before:bottom-4 md:before:left-[7.25rem] md:before:top-4 md:before:w-px md:before:bg-hairline">
        {sortedEpochs.map((epoch, epochIndex) => {
          const visual = EPOCH_VISUALS[epoch.id];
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
            if (orderA !== undefined) return -1;
            if (orderB !== undefined) return 1;
            return a.localeCompare(b);
          });

          const epochLessonEntries: EpochLessonEntry[] = [];
          for (const civilizationId of civilizationIdsInEpoch) {
            const civilization = civilizationById.get(civilizationId);
            const allCivLessons =
              lessonsByCivilization.get(civilizationId) ?? [];
            const states = getCivilizationLessonStates(
              allCivLessons,
              completedLessons,
            ).filter((entry) => entry.lesson.epochId === epoch.id);

            for (const entry of states) {
              epochLessonEntries.push({
                lesson: entry.lesson,
                civilizationName: civilization?.name ?? civilizationId,
                status: entry.status,
                unlockingLessonTitle: entry.unlockingLessonTitle,
              });
            }
          }

          const hasLessons = epochLessonEntries.length > 0;
          const leadEntry = epochLessonEntries[0];
          const secondaryEntries = epochLessonEntries.slice(1);
          const isReversed = epochIndex % 2 === 1;

          return (
            <li
              key={epoch.id}
              id={`epoch-section-${epoch.id}`}
              data-epoch-id={epoch.id}
              className="relative min-w-0 scroll-mt-6 md:grid md:grid-cols-[7.25rem_minmax(0,1fr)] md:gap-8"
            >
              <div className="hidden md:flex md:flex-col md:items-end md:pr-5 md:pt-5">
                <span
                  className={`font-serif text-2xl font-semibold leading-none ${visual.accentTextClass}`}
                >
                  {visual.roman}
                </span>
                <span className="mt-2 text-right text-[11px] font-semibold uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                  {visual.displayYear}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute left-[7.25rem] top-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 ring-4 ring-paper ${
                    hasLessons
                      ? visual.nodeClass
                      : 'border-hairline bg-stone-subtle'
                  }`}
                />
              </div>

              <article
                aria-labelledby={headingId}
                className="min-w-0 space-y-6"
              >
                <div
                  className={`relative overflow-hidden rounded-2xl border-t-2 ${visual.chapterRuleClass} ${visual.chapterWashClass} px-5 py-5 sm:px-7 sm:py-6`}
                >
                  <img
                    src={resolveAssetUrl(visual.texturePath)}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14] mix-blend-multiply"
                  />
                  <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1.5">
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums ${visual.accentTextClass}`}
                      >
                        <span className="mr-2 whitespace-nowrap md:hidden">
                          Kapitel {visual.roman} ·
                        </span>
                        <span className="whitespace-nowrap">
                          {epoch.periodLabel}
                        </span>
                      </p>
                      <h2
                        id={headingId}
                        className="break-words font-serif text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl"
                      >
                        {epoch.name}
                      </h2>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`hidden font-serif text-5xl font-semibold leading-none select-none sm:block ${visual.numeralClass}`}
                      >
                        {visual.roman}
                      </span>
                      {!hasLessons ? (
                        <span className="inline-flex items-center rounded-full border border-hairline bg-surface/80 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                          Bald verfügbar
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums ${visual.badgeClass}`}
                        >
                          {completedInEpoch} / {epochLessonEntries.length}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                    {epoch.summary}
                  </p>

                  {epoch.audioSrc ? (
                    <div className="mt-4">
                      <AudioCapsule
                        label="Intro"
                        text={`${epoch.name}, ${epoch.periodLabel}. ${epoch.summary}`}
                        audioSrc={resolveAssetUrl(epoch.audioSrc)}
                        playbackRate={audioPlaybackRate}
                        onPlaybackRateChange={onPlaybackRateChange}
                      />
                    </div>
                  ) : null}
                  </div>
                </div>

                {hasLessons && leadEntry ? (
                  secondaryEntries.length === 0 ? (
                    (() => {
                      const frame = getImageFrameSpec(leadEntry.lesson.imageSrc);
                      const isLocked = leadEntry.status === 'locked';
                      const imgUrl = leadEntry.lesson.imageSrc
                        ? resolveAssetUrl(leadEntry.lesson.imageSrc)
                        : resolveAssetUrl(visual.motifPath);

                      const hintId =
                        isLocked && leadEntry.unlockingLessonTitle
                          ? `unlock-hint-${leadEntry.lesson.id}`
                          : undefined;

                      return (
                        <div className="min-w-0 space-y-1.5">
                          <button
                            type="button"
                            disabled={isLocked}
                            aria-describedby={hintId}
                            onClick={() => onOpenLesson(leadEntry.lesson.id)}
                            className={[
                              'group grid w-full min-w-0 grid-cols-1 gap-5 text-left sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:items-center sm:gap-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
                              isLocked ? 'cursor-not-allowed opacity-80' : '',
                            ].join(' ')}
                          >
                            <div
                              className={`aspect-[16/10] w-full overflow-hidden rounded-2xl ${frame.backdropClass}`}
                            >
                              <img
                                src={imgUrl}
                                alt=""
                                aria-hidden="true"
                                className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 ${
                                  isLocked
                                    ? 'grayscale-[35%]'
                                    : 'motion-safe:group-hover:scale-[1.03]'
                                }`}
                              />
                            </div>

                            <div className="min-w-0 space-y-2.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                                  {leadEntry.civilizationName} ·{' '}
                                  <span className="whitespace-nowrap">
                                    {leadEntry.lesson.estimatedMinutes} Min.
                                  </span>
                                </span>
                                <StatusBadge
                                  status={leadEntry.status}
                                  accentTextClass={visual.accentTextClass}
                                />
                              </div>

                              <p
                                className={`font-serif text-lg font-medium tabular-nums ${visual.accentTextClass}`}
                              >
                                {leadEntry.lesson.periodLabel}
                              </p>

                              <h3 className="break-words font-serif text-2xl font-semibold leading-snug text-ink transition-colors group-hover:text-navy">
                                {leadEntry.lesson.title}
                              </h3>

                              <p className="text-sm leading-relaxed text-ink-muted">
                                {leadEntry.lesson.subtitle}
                              </p>

                              {!isLocked ? (
                                <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-[0.1em] text-navy">
                                  <span>
                                    {leadEntry.status === 'completed'
                                      ? 'Erneut öffnen'
                                      : 'Lektion starten'}
                                  </span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                </span>
                              ) : null}
                            </div>
                          </button>
                          {hintId && leadEntry.unlockingLessonTitle ? (
                            <p
                              id={hintId}
                              className="text-xs font-medium text-ink-muted"
                            >
                              Nach „{leadEntry.unlockingLessonTitle}“
                            </p>
                          ) : null}
                        </div>
                      );
                    })()
                  ) : (
                    <div
                      className={`grid grid-cols-1 gap-7 lg:items-start ${
                        isReversed
                          ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]'
                          : 'lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]'
                      }`}
                    >
                      {(() => {
                        const frame = getImageFrameSpec(
                          leadEntry.lesson.imageSrc,
                        );
                        const isLocked = leadEntry.status === 'locked';
                        const imgUrl = leadEntry.lesson.imageSrc
                          ? resolveAssetUrl(leadEntry.lesson.imageSrc)
                          : resolveAssetUrl(visual.motifPath);

                        const hintId =
                          isLocked && leadEntry.unlockingLessonTitle
                            ? `unlock-hint-${leadEntry.lesson.id}`
                            : undefined;

                        return (
                          <div
                            className={`flex min-w-0 flex-col gap-1.5 ${
                              isReversed ? 'lg:order-2' : 'lg:order-1'
                            }`}
                          >
                            <button
                              type="button"
                              disabled={isLocked}
                              aria-describedby={hintId}
                              onClick={() => onOpenLesson(leadEntry.lesson.id)}
                              className={[
                                'group flex w-full min-w-0 flex-col gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
                                isLocked ? 'cursor-not-allowed opacity-80' : '',
                              ].join(' ')}
                            >
                              <div
                                className={`aspect-[16/10] w-full overflow-hidden rounded-2xl ${frame.backdropClass}`}
                              >
                                <img
                                  src={imgUrl}
                                  alt=""
                                  aria-hidden="true"
                                  className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 ${
                                    isLocked
                                      ? 'grayscale-[35%]'
                                      : 'motion-safe:group-hover:scale-[1.03]'
                                  }`}
                                />
                              </div>

                              <div className="min-w-0 space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                                    {leadEntry.civilizationName} ·{' '}
                                    <span className="whitespace-nowrap">
                                      {leadEntry.lesson.periodLabel}
                                    </span>{' '}
                                    ·{' '}
                                    <span className="whitespace-nowrap">
                                      {leadEntry.lesson.estimatedMinutes} Min.
                                    </span>
                                  </span>
                                  <StatusBadge
                                    status={leadEntry.status}
                                    accentTextClass={visual.accentTextClass}
                                  />
                                </div>

                                <h3 className="break-words font-serif text-2xl font-semibold leading-snug text-ink transition-colors group-hover:text-navy sm:text-[1.7rem]">
                                  {leadEntry.lesson.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-ink-muted">
                                  {leadEntry.lesson.subtitle}
                                </p>

                                {!isLocked ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy">
                                    <span>
                                      {leadEntry.status === 'completed'
                                        ? 'Erneut öffnen'
                                        : 'Lektion starten'}
                                    </span>
                                    <ArrowRight
                                      className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:translate-x-0.5"
                                      aria-hidden="true"
                                    />
                                  </span>
                                ) : null}
                              </div>
                            </button>
                            {hintId && leadEntry.unlockingLessonTitle ? (
                              <p
                                id={hintId}
                                className="text-xs font-medium text-ink-muted"
                              >
                                Nach „{leadEntry.unlockingLessonTitle}“
                              </p>
                            ) : null}
                          </div>
                        );
                      })()}

                      <ul
                        className={`divide-y divide-hairline border-t border-b border-hairline ${
                          isReversed ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        {secondaryEntries.map((entry) => {
                          const frame = getImageFrameSpec(entry.lesson.imageSrc);
                          const isLocked = entry.status === 'locked';
                          const imgUrl = entry.lesson.imageSrc
                            ? resolveAssetUrl(entry.lesson.imageSrc)
                            : resolveAssetUrl(visual.motifPath);

                          const hintId =
                            isLocked && entry.unlockingLessonTitle
                              ? `unlock-hint-${entry.lesson.id}`
                              : undefined;

                          return (
                            <li key={entry.lesson.id} className="min-w-0 py-4">
                              <button
                                type="button"
                                disabled={isLocked}
                                aria-describedby={hintId}
                                onClick={() => onOpenLesson(entry.lesson.id)}
                                className={[
                                  'group flex min-h-12 w-full min-w-0 items-start gap-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                                  isLocked
                                    ? 'cursor-not-allowed text-ink-muted opacity-80'
                                    : 'text-ink hover:bg-stone-subtle/35',
                                ].join(' ')}
                              >
                                <div
                                  className={`aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl sm:w-28 ${frame.backdropClass}`}
                                >
                                  <img
                                    src={imgUrl}
                                    alt=""
                                    aria-hidden="true"
                                    className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 ${
                                      isLocked
                                        ? 'grayscale-[45%]'
                                        : 'motion-safe:group-hover:scale-[1.04]'
                                    }`}
                                  />
                                </div>

                                <div className="min-w-0 flex-1 space-y-1">
                                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                                      {entry.civilizationName} ·{' '}
                                      <span className="whitespace-nowrap">
                                        {entry.lesson.estimatedMinutes} Min.
                                      </span>
                                    </span>
                                    <StatusBadge
                                      status={entry.status}
                                      accentTextClass={visual.accentTextClass}
                                    />
                                  </div>

                                  <p className="break-words font-serif text-lg font-semibold leading-snug text-ink">
                                    {entry.lesson.title}
                                  </p>

                                  <p className="text-xs tabular-nums text-ink-muted">
                                    {entry.lesson.periodLabel}
                                  </p>
                                </div>

                                {!isLocked ? (
                                  <ArrowRight
                                    className="mt-1 h-4 w-4 shrink-0 text-bronze transition-transform motion-safe:group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                ) : null}
                              </button>
                              {hintId && entry.unlockingLessonTitle ? (
                                <p
                                  id={hintId}
                                  className="mt-1 pl-28 text-xs font-medium text-ink-muted sm:pl-32"
                                >
                                  Nach „{entry.unlockingLessonTitle}“
                                </p>
                              ) : null}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )
                ) : null}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
