import { useId, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ContentFilterBar } from '../../components/ContentFilterBar.tsx';
import {
  getAvailableCountries,
  getAvailableThemes,
  matchesContentFilter,
} from '../../data/taxonomy.ts';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  Civilization,
  ContentTheme,
  CountryId,
  Epoch,
  Lesson,
  LessonCompletion,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { AudioCapsule } from '../audio/index.ts';
import { getCivilizationLessonStates } from '../learning/index.ts';

export interface TimelineViewProps {
  epochs: readonly Epoch[];
  civilizations: readonly Civilization[];
  lessons: readonly Lesson[];
  completedLessons: Readonly<Record<string, LessonCompletion>>;
  onOpenLesson: (lessonId: string) => void;
  audioPlaybackRate?: number;
  onPlaybackRateChange?: (rate: number) => void;
}

interface EpochLessonEntry {
  lesson: Lesson;
  civilizationName: string;
  isCompleted: boolean;
  recommendedAfterTitle?: string;
}

/**
 * Redaktionelle Zeitachse (#/timeline):
 * - Offene, helle Kopfzeile mit unterstrichener HashRouter-sicherer Sprungleiste
 * - Keine doppelten römischen Ziffern, keine Pastellkästen, keine harten Sperrketten
 * - Harmonische Kartenraster und integrierte Audio-Kapsel mit WCAG-AA-Kontrast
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
  const [selectedCountry, setSelectedCountry] = useState<CountryId | 'alle'>(
    'alle',
  );
  const [selectedTheme, setSelectedTheme] = useState<ContentTheme | 'alle'>(
    'alle',
  );
  const availableCountries = getAvailableCountries(lessons);
  const availableThemes = getAvailableThemes(lessons);
  const filteredLessons = lessons.filter((lesson) =>
    matchesContentFilter(lesson, {
      country: selectedCountry,
      theme: selectedTheme,
    }),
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
      {/* Offene, ruhige Kopfzeile ohne dunklen Kasten */}
      <header className="space-y-6 border-b border-hairline pb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-1.5">
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
              Zeitachse
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Sechs Epochen im chronologischen Überblick — jede Station ist
              direkt und ohne Sperrkette zugänglich.
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold tabular-nums text-ink">
            {completedTotal} / {lessons.length} erledigt
          </p>
        </div>

        {/* Unterstrichene HashRouter-sichere Sprungleiste */}
        <nav aria-label="Epochen-Navigation" className="-mb-px overflow-x-auto">
          <ul className="flex min-w-max items-center gap-1 sm:gap-2">
            {sortedEpochs.map((epoch) => {
              const visual = EPOCH_VISUALS[epoch.id];
              return (
                <li key={epoch.id}>
                  <button
                    type="button"
                    onClick={() => scrollToEpoch(epoch.id)}
                    className="inline-flex min-h-12 items-center gap-1.5 border-b-2 border-transparent px-3 py-2 text-[13px] font-semibold text-ink-muted transition-colors hover:border-navy hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold sm:text-sm"
                  >
                    <span className={`font-serif ${visual.accentTextClass}`}>
                      {visual.roman}
                    </span>
                    <span className="whitespace-nowrap">{epoch.shortName}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <ContentFilterBar
        countries={availableCountries}
        themes={availableThemes}
        selectedCountry={selectedCountry}
        selectedTheme={selectedTheme}
        onChangeCountry={setSelectedCountry}
        onChangeTheme={setSelectedTheme}
        labelPrefix="Zeitachse"
      />

      {/* Chronologische Epochen ohne doppelte römische Ziffern */}
      <ol className="space-y-14">
        {sortedEpochs.map((epoch) => {
          const visual = EPOCH_VISUALS[epoch.id];
          const headingId = `${headingPrefix}-${epoch.id}`;
          const epochLessons = filteredLessons.filter(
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
                isCompleted: entry.status === 'completed',
                recommendedAfterTitle:
                  entry.status === 'locked'
                    ? entry.unlockingLessonTitle
                    : undefined,
              });
            }
          }

          const hasLessons = epochLessonEntries.length > 0;

          return (
            <li
              key={epoch.id}
              id={`epoch-section-${epoch.id}`}
              data-epoch-id={epoch.id}
              className="min-w-0 scroll-mt-6"
            >
              <article aria-labelledby={headingId} className="space-y-6">
                {/* Ruhiger Kapitelkopf auf Weiß mit klarer oberer Epochen-Linie */}
                <div
                  className={`flex flex-col gap-4 border-t-2 ${visual.chapterRuleClass} pt-5 sm:flex-row sm:items-start sm:justify-between`}
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface font-serif text-lg font-semibold ${visual.accentTextClass}`}
                    >
                      {visual.roman}
                    </span>
                    <div className="min-w-0 space-y-1.5">
                      <p className="text-[13px] font-semibold tabular-nums text-bronze">
                        {epoch.periodLabel}
                      </p>
                      <h2
                        id={headingId}
                        className="break-words font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl"
                      >
                        {epoch.name}
                      </h2>
                      <p className="max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                        {epoch.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3 pl-15 sm:flex-col sm:items-end sm:pl-0">
                    {!hasLessons ? (
                      <span className="inline-flex items-center rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-semibold text-ink-muted">
                        Bald verfügbar
                      </span>
                    ) : (
                      <span className="text-[13px] font-semibold tabular-nums text-ink">
                        {completedInEpoch} / {epochLessonEntries.length} erledigt
                      </span>
                    )}

                    {epoch.audioSrc ? (
                      <AudioCapsule
                        label="Intro"
                        text={`${epoch.name}, ${epoch.periodLabel}. ${epoch.summary}`}
                        audioSrc={resolveAssetUrl(epoch.audioSrc)}
                        playbackRate={audioPlaybackRate}
                        onPlaybackRateChange={onPlaybackRateChange}
                      />
                    ) : null}
                  </div>
                </div>

                {/* Gleichmäßiges, sauberes Karten-Raster ohne leere Löcher */}
                {hasLessons ? (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {epochLessonEntries.map(
                      ({
                        lesson,
                        isCompleted,
                        recommendedAfterTitle,
                      }) => {
                        const frame = getImageFrameSpec(lesson.imageSrc);
                        const imgUrl = lesson.imageSrc
                          ? resolveAssetUrl(lesson.imageSrc)
                          : resolveAssetUrl(visual.motifPath);

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => onOpenLesson(lesson.id)}
                            className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-surface text-left shadow-[0_3px_12px_rgba(21,24,33,0.04)] transition-shadow hover:shadow-[0_8px_22px_rgba(21,24,33,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            <div
                              className={`aspect-[16/10] w-full overflow-hidden ${frame.backdropClass}`}
                            >
                              <img
                                src={imgUrl}
                                alt=""
                                aria-hidden="true"
                                className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`}
                              />
                            </div>

                            <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-medium">
                                <span className="tabular-nums text-ink-muted">
                                  {lesson.periodLabel} · {lesson.estimatedMinutes} Min.
                                </span>
                                {isCompleted ? (
                                  <span className="inline-flex items-center gap-1 font-semibold text-bronze">
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Erledigt</span>
                                  </span>
                                ) : (
                                  <span className="font-semibold text-navy">
                                    Offen
                                  </span>
                                )}
                              </div>

                              <h3 className="break-words font-serif text-xl font-semibold leading-snug text-ink group-hover:text-navy">
                                {lesson.title}
                              </h3>

                              <p className="text-[14px] leading-relaxed text-ink-muted">
                                {lesson.subtitle}
                              </p>

                              {recommendedAfterTitle ? (
                                <p className="text-xs font-medium text-ink-muted">
                                  Empfohlen nach „{recommendedAfterTitle}“
                                </p>
                              ) : null}

                              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[13px] font-semibold text-navy">
                                <span>
                                  {isCompleted ? 'Erneut öffnen' : 'Öffnen'}
                                </span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 text-bronze transition-transform motion-safe:group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </span>
                            </div>
                          </button>
                        );
                      },
                    )}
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
