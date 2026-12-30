import { ArrowRight, Check, Compass, Trophy } from 'lucide-react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  LessonCompletion,
  TopicMediaPack,
  TopicPath,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { TopicMediaPlayer } from '../audio/index.ts';

export interface TopicPathsSectionProps {
  paths: readonly TopicPath[];
  completedLessons: Readonly<Record<string, LessonCompletion>>;
  completedPathBossMixes?: readonly string[];
  overviewMedia?: TopicMediaPack;
  onOpenPath: (pathId: string) => void;
  onOpenPathBossMix: (pathId: string) => void;
  onOpenTimeline: () => void;
}

/**
 * Prominenter, erwachsener Magazin-Bereich „Themen-Pfade“ auf der Startseite.
 * Jeder Pfad ist sofort frei startbar (ohne Steinzeit-Sperrkette).
 */
export function TopicPathsSection({
  paths,
  completedLessons,
  completedPathBossMixes = [],
  overviewMedia,
  onOpenPath,
  onOpenPathBossMix,
  onOpenTimeline,
}: TopicPathsSectionProps) {
  if (paths.length === 0) {
    return null;
  }

  const featuredPath =
    paths.find((path) => path.isFeatured) ?? paths[0];
  const otherPaths = paths.filter((path) => path.id !== featuredPath.id);
  const bossDoneSet = new Set(completedPathBossMixes);

  const countDone = (path: TopicPath): number =>
    path.stations.filter((st) => Object.hasOwn(completedLessons, st.lessonId))
      .length;

  const featuredDone = countDone(featuredPath);
  const featuredFrame = getImageFrameSpec(featuredPath.coverImageSrc);
  const featuredVisual = EPOCH_VISUALS[featuredPath.epochId];

  return (
    <section
      aria-label="Themen-Pfade"
      className="space-y-7 border-t border-hairline pt-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Themen-Pfade · Schritt für Schritt</span>
          </p>
          <h2 className="font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl">
            Kurze Etappen durch die Geschichte
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
            Wähle ein Thema frei — ohne Sperrkette. Kurze Impulse wechseln sich
            direkt mit schnellen Aufgaben ab, inklusive Kapitel-Boss-Mix.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenTimeline}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-navy underline decoration-gold underline-offset-4 transition-colors hover:text-bronze sm:self-auto"
        >
          <span>Alle Epochen entdecken</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {/* Asymmetrische Leit-Karte (z. B. Das Römische Reich) */}
      <article className="group grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center">
        <button
          type="button"
          onClick={() => onOpenPath(featuredPath.id)}
          className={`aspect-[16/10] w-full overflow-hidden rounded-3xl ${featuredFrame.backdropClass} text-left shadow-[0_14px_32px_rgba(14,21,37,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
        >
          <img
            src={resolveAssetUrl(featuredPath.coverImageSrc)}
            alt={featuredPath.coverImageAlt}
            className={`${featuredFrame.imgClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`}
          />
        </button>

        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] ${featuredVisual.badgeClass}`}
            >
              Neu ausgebaut · {featuredPath.periodLabel}
            </span>
            <span className="text-xs font-semibold tabular-nums text-ink-muted">
              {featuredDone} / {featuredPath.stations.length} Stationen
            </span>
          </div>

          <h3 className="break-words font-serif text-3xl font-semibold leading-tight text-ink">
            {featuredPath.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {featuredPath.summary}
          </p>

          <div className="h-1.5 max-w-xs overflow-hidden rounded-full bg-stone-subtle">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${featuredVisual.bandClass}`}
              style={{
                width: `${
                  featuredPath.stations.length > 0
                    ? Math.round(
                        (featuredDone / featuredPath.stations.length) * 100,
                      )
                    : 0
                }%`,
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenPath(featuredPath.id)}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-gold-bright transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span>Pfad öffnen</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPathBossMix(featuredPath.id)}
              className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-stone-subtle/70"
            >
              <Trophy className="h-4 w-4 text-bronze" aria-hidden="true" />
              <span>
                {bossDoneSet.has(featuredPath.id)
                  ? 'Boss-Mix erneut'
                  : 'Boss-Mix'}
              </span>
            </button>
          </div>
        </div>
      </article>

      {/* Alle weiteren Themen-Pfade — offen ohne Karton-in-Karton */}
      <div className="grid grid-cols-1 gap-x-7 gap-y-8 border-t border-hairline pt-7 sm:grid-cols-2 lg:grid-cols-3">
        {otherPaths.map((path) => {
          const done = countDone(path);
          const total = path.stations.length;
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;
          const visual = EPOCH_VISUALS[path.epochId];
          const frame = getImageFrameSpec(path.coverImageSrc);
          const bossDone = bossDoneSet.has(path.id);

          return (
            <article
              key={path.id}
              className="group flex min-w-0 flex-col gap-3 border-b border-hairline pb-5"
            >
              <button
                type="button"
                onClick={() => onOpenPath(path.id)}
                className={`aspect-[16/10] w-full overflow-hidden rounded-2xl ${frame.backdropClass} text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
              >
                <img
                  src={resolveAssetUrl(path.coverImageSrc)}
                  alt={path.coverImageAlt}
                  className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`}
                />
              </button>

              <div className="flex flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.1em]">
                  <span className={visual.accentTextClass}>
                    {path.periodLabel}
                  </span>
                  <span className="tabular-nums text-ink-muted">
                    {done}/{total} Stationen
                  </span>
                </div>

                <h3 className="break-words font-serif text-xl font-semibold leading-snug text-ink">
                  {path.title}
                </h3>

                <p className="text-xs leading-relaxed text-ink-muted">
                  {path.subtitle}
                </p>

                {path.expansionNote ? (
                  <p className="text-[11px] font-medium text-ink-muted/90">
                    {path.expansionNote}
                  </p>
                ) : null}

                <div className="mt-auto space-y-2.5 pt-2">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-stone-subtle">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${visual.bandClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPath(path.id)}
                      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-bronze"
                    >
                      <span>{done > 0 ? 'Weiter' : 'Starten'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    {bossDone ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-bronze">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Boss-Mix</span>
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Übergeordnetes Hör- & Video-Paket („Antike im Überblick“) — NICHT pro Einzellektion! */}
      {overviewMedia ? (
        <div className="pt-2">
          <TopicMediaPlayer
            pack={overviewMedia}
            onStartQuiz={onOpenPathBossMix}
          />
        </div>
      ) : null}
    </section>
  );
}
