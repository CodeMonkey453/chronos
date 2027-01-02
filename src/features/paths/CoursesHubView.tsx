import { ArrowRight, Check, Clock, Trophy } from 'lucide-react';
import { ContentFilterBar } from '../../components/ContentFilterBar.tsx';
import {
  getAvailableCountries,
  getAvailableThemes,
  matchesContentFilter,
} from '../../data/taxonomy.ts';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  ContentTheme,
  CountryId,
  Lesson,
  LessonCompletion,
  TopicMediaPack,
  TopicPath,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { TopicMediaPlayer } from '../audio/index.ts';

export interface CoursesHubViewProps {
  paths: readonly TopicPath[];
  lessonsById: ReadonlyMap<string, Lesson>;
  completedLessons: Readonly<Record<string, LessonCompletion>>;
  completedPathBossMixes?: readonly string[];
  overviewMedia?: TopicMediaPack;
  selectedCountry?: CountryId | 'alle';
  selectedTheme?: ContentTheme | 'alle';
  onChangeCountry?: (country: CountryId | 'alle') => void;
  onChangeTheme?: (theme: ContentTheme | 'alle') => void;
  onOpenPath: (pathId: string) => void;
  onOpenPathBossMix: (pathId: string) => void;
  onOpenTimeline: () => void;
}

function getPathMinutes(
  path: TopicPath,
  lessonsById: ReadonlyMap<string, Lesson>,
): number {
  let sum = 0;
  for (const station of path.stations) {
    sum += lessonsById.get(station.lessonId)?.estimatedMinutes ?? 6;
  }
  return sum;
}

/**
 * Eigenes Haupt-Abteil „Kurse“ (#/pfade): das primäre Lern-Herzstück von Chronos.
 * Helle, ruhige Editorial-Optik mit hohem Kontrast, max. 2 Metadaten-Infos pro Karte
 * und direktem Start/Weiter ohne Sperrketten.
 */
export function CoursesHubView({
  paths,
  lessonsById,
  completedLessons,
  completedPathBossMixes = [],
  overviewMedia,
  selectedCountry = 'alle',
  selectedTheme = 'alle',
  onChangeCountry = () => undefined,
  onChangeTheme = () => undefined,
  onOpenPath,
  onOpenPathBossMix,
  onOpenTimeline,
}: CoursesHubViewProps) {
  const availableCountries = getAvailableCountries(paths);
  const availableThemes = getAvailableThemes(paths);
  const filteredPaths = paths.filter((p) =>
    matchesContentFilter(p, { country: selectedCountry, theme: selectedTheme }),
  );
  const featuredPath =
    filteredPaths.find((p) => p.isFeatured) ?? filteredPaths[0];
  const otherPaths = filteredPaths.filter((p) => p.id !== featuredPath?.id);
  const bossDoneSet = new Set(completedPathBossMixes);
  const shareHashPath =
    selectedCountry !== 'alle'
      ? `/pfade?land=${encodeURIComponent(selectedCountry)}${
          selectedTheme !== 'alle'
            ? `&thema=${encodeURIComponent(selectedTheme)}`
            : ''
        }`
      : undefined;

  const countDone = (path: TopicPath): number =>
    path.stations.filter((st) => Object.hasOwn(completedLessons, st.lessonId))
      .length;

  const totalStationsAll = paths.reduce((s, p) => s + p.stations.length, 0);
  const totalDoneAll = paths.reduce((s, p) => s + countDone(p), 0);

  return (
    <div className="w-full min-w-0 space-y-10">
      {/* Offene Kopfzeile ohne dunklen Kasten */}
      <header className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 space-y-2">
          <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            Kurse &amp; Themen-Pfade
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Wähle ein Thema frei — kurze Impulse wechseln sich sofort mit
            Aufgaben, Entscheidungsszenen und einem Boss-Mix ab.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
          <p className="text-sm font-semibold tabular-nums text-ink">
            {totalDoneAll} / {totalStationsAll} Stationen erledigt
          </p>
          <button
            type="button"
            onClick={onOpenTimeline}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-bronze underline underline-offset-4 transition-colors hover:text-ink"
          >
            <span>Zur Zeitachse</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </header>

      <ContentFilterBar
        countries={availableCountries}
        themes={availableThemes}
        selectedCountry={selectedCountry}
        selectedTheme={selectedTheme}
        onChangeCountry={onChangeCountry}
        onChangeTheme={onChangeTheme}
        shareHashPath={shareHashPath}
        shareTitle="Chronos – Kurse entdecken"
        labelPrefix="Kurse"
      />

      {filteredPaths.length === 0 ? (
        <div className="rounded-2xl border border-hairline bg-surface p-6 text-center">
          <p className="font-serif text-xl font-semibold text-ink">
            Keine Kurse für diese Auswahl
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Setze Land oder Schwerpunkt zurück, um alle Themen-Pfade zu sehen.
          </p>
        </div>
      ) : null}

      {/* Hervorgehobener Leit-Kurs */}
      {featuredPath ? (
        (() => {
          const done = countDone(featuredPath);
          const total = featuredPath.stations.length;
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;
          const mins = getPathMinutes(featuredPath, lessonsById);
          const frame = getImageFrameSpec(featuredPath.coverImageSrc);
          const bossDone = bossDoneSet.has(featuredPath.id);

          return (
            <article className="overflow-hidden rounded-3xl border border-hairline bg-surface shadow-[0_8px_28px_rgba(21,24,33,0.06)]">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                <button
                  type="button"
                  onClick={() => onOpenPath(featuredPath.id)}
                  className={`aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-[300px] ${frame.backdropClass} text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold`}
                >
                  <img
                    src={resolveAssetUrl(featuredPath.coverImageSrc)}
                    alt={featuredPath.coverImageAlt}
                    className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 hover:scale-[1.02]`}
                  />
                </button>

                <div className="flex min-w-0 flex-col justify-between gap-5 p-6 sm:p-8">
                  <div className="space-y-3">
                    <p className="text-[13px] font-semibold text-bronze">
                      {featuredPath.periodLabel} · ca. {mins} Min.
                    </p>
                    <h2 className="break-words font-serif text-3xl font-semibold leading-tight text-ink">
                      {featuredPath.title}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-ink-muted">
                      {featuredPath.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[13px] font-medium">
                        <span className="text-ink-muted">Fortschritt</span>
                        <span className="font-semibold tabular-nums text-ink">
                          {done} / {total} Stationen
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-subtle">
                        <div
                          className="h-full rounded-full bg-navy transition-[width] duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenPath(featuredPath.id)}
                        className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-navy px-6 py-3 text-[15px] font-semibold text-paper transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <span>{done > 0 ? 'Weiterlernen' : 'Kurs starten'}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-gold-bright" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenPathBossMix(featuredPath.id)}
                        className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-stone-subtle"
                      >
                        <Trophy className="h-4 w-4 text-bronze" aria-hidden="true" />
                        <span>{bossDone ? 'Boss-Mix erneut' : 'Boss-Mix'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })()
      ) : null}

      {/* Alle weiteren Kurse — klares, gleichmäßiges 2-Spalten-Raster */}
      {otherPaths.length > 0 ? (
      <section aria-label="Alle Kurse" className="space-y-5">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Alle Themen-Pfade
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {otherPaths.map((path) => {
            const done = countDone(path);
            const total = path.stations.length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            const mins = getPathMinutes(path, lessonsById);
            const visual = EPOCH_VISUALS[path.epochId];
            const frame = getImageFrameSpec(path.coverImageSrc);
            const bossDone = bossDoneSet.has(path.id);

            return (
              <article
                key={path.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_4px_16px_rgba(21,24,33,0.04)]"
              >
                <button
                  type="button"
                  onClick={() => onOpenPath(path.id)}
                  className={`aspect-[16/9] w-full overflow-hidden ${frame.backdropClass} text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold`}
                >
                  <img
                    src={resolveAssetUrl(path.coverImageSrc)}
                    alt={path.coverImageAlt}
                    className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 hover:scale-[1.02]`}
                  />
                </button>

                <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-medium">
                    <span className={visual.accentTextClass}>
                      {path.periodLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums text-ink-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>ca. {mins} Min.</span>
                    </span>
                  </div>

                  <h3 className="break-words font-serif text-2xl font-semibold leading-snug text-ink">
                    {path.title}
                  </h3>

                  <p className="text-[15px] leading-relaxed text-ink-muted">
                    {path.subtitle}
                  </p>

                  <div className="mt-auto space-y-3 pt-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="font-semibold tabular-nums text-ink">
                          {done} / {total} Stationen
                        </span>
                        {bossDone ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-bronze">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Boss-Mix</span>
                          </span>
                        ) : path.expansionNote ? (
                          <span className="text-ink-muted">
                            {path.expansionNote}
                          </span>
                        ) : null}
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-subtle">
                        <div
                          className="h-full rounded-full bg-navy transition-[width] duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenPath(path.id)}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-[15px] font-semibold text-paper transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <span>{done > 0 ? 'Weiter' : 'Starten'}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-gold-bright" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      ) : null}

      {/* Übergeordnetes Hör- & Video-Paket ausschließlich auf Übersichts-Ebene */}
      {overviewMedia ? (
        <section aria-label="Hörfolge und Erklärvideo" className="pt-2">
          <TopicMediaPlayer
            pack={overviewMedia}
            onStartQuiz={onOpenPathBossMix}
          />
        </section>
      ) : null}
    </div>
  );
}
