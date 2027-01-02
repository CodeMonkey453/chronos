import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  X,
  ZoomIn,
} from 'lucide-react';
import { useCallback, useState } from 'react';
import { ContentFilterBar } from '../../components/ContentFilterBar.tsx';
import {
  getAvailableCountries,
  getAvailableThemes,
  matchesContentFilter,
} from '../../data/taxonomy.ts';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  Artifact,
  ContentTheme,
  CountryId,
  Epoch,
  EpochId,
  Lesson,
  LocalDateString,
  UserProfile,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { useCloseWatcher } from '../../utils/useCloseWatcher.ts';
import { AudioCapsule } from '../audio/index.ts';
import {
  getRecommendedArtifacts,
  getRecommendedLessons,
} from './recommendations.ts';

export interface MuseumViewProps {
  profile: UserProfile;
  epochs: readonly Epoch[];
  artifacts: readonly Artifact[];
  lessons: readonly Lesson[];
  today: LocalDateString;
  onOpenLesson: (lessonId: string) => void;
  onStartDailyChallenge: () => void;
  audioPlaybackRate?: number;
  onPlaybackRateChange?: (rate: number) => void;
}

function getEpochName(epochs: readonly Epoch[], epochId: EpochId): string {
  return epochs.find((epoch) => epoch.id === epochId)?.name ?? epochId;
}

function getMatchedEpochLabels(
  items: readonly Lesson[],
  epochs: readonly Epoch[],
): readonly string[] {
  const seen = new Set<EpochId>();
  const labels: string[] = [];

  for (const lesson of items) {
    if (!seen.has(lesson.epochId)) {
      seen.add(lesson.epochId);
      labels.push(getEpochName(epochs, lesson.epochId));
    }
  }

  return labels;
}

function getGalleryLayout(
  index: number,
  total: number,
): 'wide' | 'standard' {
  if (total === 11) {
    return index === 0 || index === 6 || index === 7 || index === 10
      ? 'wide'
      : 'standard';
  }
  if (total >= 5 && index % 5 === 0 && index + 1 < total) {
    return 'wide';
  }
  return 'standard';
}

interface ExhibitPlateProps {
  artifact: Artifact;
  epochs: readonly Epoch[];
  isInterestMatch: boolean;
  audioPlaybackRate: number;
  onPlaybackRateChange: (rate: number) => void;
  onZoom: (artifact: Artifact) => void;
  onOpenLesson: (lessonId: string) => void;
  layout: 'featured' | 'wide' | 'standard';
}

function ExhibitPlate({
  artifact,
  epochs,
  isInterestMatch,
  audioPlaybackRate,
  onPlaybackRateChange,
  onZoom,
  onOpenLesson,
  layout,
}: ExhibitPlateProps) {
  const visual = EPOCH_VISUALS[artifact.epochId];
  const frame = getImageFrameSpec(artifact.imageSrc);
  const imageUrl = artifact.imageSrc
    ? resolveAssetUrl(artifact.imageSrc)
    : resolveAssetUrl(visual.motifPath);
  const isHorizontal = layout === 'featured' || layout === 'wide';

  const photoBlock = (
    <div
      className={`min-w-0 space-y-2 ${layout === 'featured' ? 'lg:sticky lg:top-8' : ''}`}
    >
      {artifact.imageSrc ? (
        <button
          type="button"
          onClick={() => onZoom(artifact)}
          aria-label={`${artifact.title} vergrößern`}
          className={[
            'group relative block w-full overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
            frame.backdropClass,
            layout === 'featured'
              ? 'aspect-[4/3] lg:aspect-[5/4] lg:min-h-[22rem]'
              : layout === 'wide'
                ? 'aspect-[4/3] xl:aspect-[16/11]'
                : 'aspect-[4/3]',
          ].join(' ')}
        >
          <img
            src={imageUrl}
            alt={artifact.imageAlt ?? artifact.title}
            className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`}
          />
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-navy-deep/80 px-2.5 py-1 text-xs font-semibold text-paper">
            <ZoomIn className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
            <span>Vergrößern</span>
          </span>
        </button>
      ) : (
        <div
          className={`aspect-[4/3] w-full overflow-hidden rounded-2xl ${frame.backdropClass}`}
        >
          <img
            src={imageUrl}
            alt=""
            aria-hidden="true"
            className={frame.imgClass}
          />
        </div>
      )}

      {artifact.imageAttribution ? (
        <p className="text-xs leading-snug text-ink-muted">
          Bild: {artifact.imageAttribution.credit} ·{' '}
          {artifact.imageAttribution.license}
        </p>
      ) : null}
    </div>
  );

  const plaqueBlock = (
    <div className="flex min-w-0 flex-1 flex-col space-y-4">
      <header className="space-y-2 border-t border-hairline pt-4 lg:border-t-0 lg:pt-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`text-xs font-semibold uppercase tracking-[0.08em] ${visual.accentTextClass}`}
          >
            {getEpochName(epochs, artifact.epochId)} · {artifact.dateLabel}
          </span>
          {isInterestMatch ? (
            <span className="rounded-full border border-gold/45 bg-gold-soft px-2 py-0.5 text-xs font-semibold text-bronze">
              Interesse
            </span>
          ) : null}
        </div>

        <h3
          className={[
            'break-words font-serif font-semibold leading-snug tracking-tight text-ink',
            layout === 'featured' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl',
          ].join(' ')}
        >
          {artifact.title}
        </h3>
        <p className="break-words text-sm leading-relaxed text-ink-muted">
          {artifact.subtitle}
        </p>
      </header>

      <dl className="grid grid-cols-1 gap-x-5 gap-y-2 border-t border-b border-hairline py-3 text-xs sm:grid-cols-2">
        <div className="min-w-0">
          <dt className="font-semibold uppercase tracking-[0.1em] text-ink-muted">
            Datierung
          </dt>
          <dd className="mt-0.5 break-words font-medium text-ink">
            {artifact.dateLabel}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="font-semibold uppercase tracking-[0.1em] text-ink-muted">
            Material
          </dt>
          <dd className="mt-0.5 break-words font-medium text-ink">
            {artifact.material}
          </dd>
        </div>
        {artifact.catalogRef ? (
          <div className="min-w-0">
            <dt className="font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Katalog
            </dt>
            <dd className="mt-0.5 break-words font-medium text-ink">
              {artifact.catalogRef}
            </dd>
          </div>
        ) : null}
        {artifact.origin ? (
          <div className="min-w-0">
            <dt className="font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Herkunft
            </dt>
            <dd className="mt-0.5 break-words font-medium text-ink">
              {artifact.origin}
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="space-y-2.5 text-sm leading-relaxed">
        <p className="break-words text-ink">{artifact.description}</p>
        <p className="break-words text-ink-muted">
          <span className="font-semibold text-ink/85">Bedeutung: </span>
          {artifact.historicalSignificance}
        </p>
      </div>

      {artifact.audioSrc ? (
        <div>
          <AudioCapsule
            label="Kurzführung"
            text={`${artifact.title}. ${artifact.description}`}
            audioSrc={resolveAssetUrl(artifact.audioSrc)}
            playbackRate={audioPlaybackRate}
            onPlaybackRateChange={onPlaybackRateChange}
          />
        </div>
      ) : null}

      <div className="mt-auto space-y-3 pt-2">
        {artifact.uncertainty ? (
          <div className="space-y-1 border-l-2 border-gold pl-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-bronze">
              Historische Unsicherheit
            </p>
            <p className="break-words text-xs font-semibold leading-relaxed text-ink">
              {artifact.uncertainty.summary}
            </p>
            {artifact.uncertainty.details ? (
              <p className="break-words text-xs leading-relaxed text-ink-muted">
                {artifact.uncertainty.details}
              </p>
            ) : null}
          </div>
        ) : null}

        {artifact.sources.length > 0 ? (
          <div className="space-y-1.5 border-t border-hairline/80 pt-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Quellen
            </h4>
            <ul className="space-y-1 text-xs leading-relaxed text-ink-muted">
              {artifact.sources.map((source) => (
                <li key={source.id} className="break-words">
                  <span className="font-medium text-ink">{source.author}</span>:{' '}
                  <cite className="italic text-ink">{source.title}</cite>
                  {source.passage ? `, ${source.passage}` : ''}
                  {source.yearOrPeriod ? ` (${source.yearOrPeriod})` : ''}
                  {source.note ? ` — ${source.note}` : ''}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {artifact.lessonId ? (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onOpenLesson(artifact.lessonId!)}
              className="group inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-navy underline decoration-gold/70 underline-offset-4 transition-colors hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span>Zur zugehörigen Lektion</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );

  if (layout === 'featured') {
    return (
      <article className="grid grid-cols-1 gap-7 border-t border-b border-hairline py-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
        {photoBlock}
        {plaqueBlock}
      </article>
    );
  }

  if (layout === 'wide') {
    return (
      <article className="grid min-w-0 grid-cols-1 gap-5 border-t border-hairline pt-6 xl:col-span-2 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] xl:items-start xl:gap-8">
        {photoBlock}
        {plaqueBlock}
      </article>
    );
  }

  return (
    <article
      className={`flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-hairline bg-surface p-4 shadow-[0_3px_14px_rgba(21,24,33,0.04)] sm:p-5 ${
        isHorizontal ? 'lg:flex-row' : ''
      }`}
    >
      {photoBlock}
      {plaqueBlock}
    </article>
  );
}

/**
 * Museums-Ausstellungswand im Magazin-Stil:
 * Kompakte Daily-Challenge-Banderole, offene Empfehlungsreihe,
 * großes Hauptexponat + asymmetrisches Galerie-Raster mit Museumsplaketten.
 */
export function MuseumView({
  profile,
  epochs,
  artifacts,
  lessons,
  today,
  onOpenLesson,
  onStartDailyChallenge,
  audioPlaybackRate = 1,
  onPlaybackRateChange = () => undefined,
}: MuseumViewProps) {
  const [zoomArtifact, setZoomArtifact] = useState<Artifact | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryId | 'alle'>(
    'alle',
  );
  const [selectedTheme, setSelectedTheme] = useState<ContentTheme | 'alle'>(
    'alle',
  );
  const closeZoomArtifact = useCallback(() => {
    setZoomArtifact(null);
  }, []);
  useCloseWatcher(zoomArtifact !== null, closeZoomArtifact);

  const availableCountries = getAvailableCountries([...artifacts, ...lessons]);
  const availableThemes = getAvailableThemes([...artifacts, ...lessons]);
  const filteredArtifacts = artifacts.filter((item) =>
    matchesContentFilter(item, {
      country: selectedCountry,
      theme: selectedTheme,
    }),
  );
  const filteredLessons = lessons.filter((item) =>
    matchesContentFilter(item, {
      country: selectedCountry,
      theme: selectedTheme,
    }),
  );

  const alreadyCompletedToday =
    profile.progress.completedDailyChallenges.includes(today);
  const recommendation = getRecommendedLessons(
    filteredLessons,
    profile.interests,
    profile.progress.completedLessons,
  );
  const orderedArtifacts = getRecommendedArtifacts(
    filteredArtifacts,
    profile.interests,
  );
  const interestSet = new Set<EpochId>(profile.interests);
  const matchedEpochLabels = recommendation.matchedByInterest
    ? getMatchedEpochLabels(recommendation.items, epochs)
    : [];

  const featuredArtifact = orderedArtifacts[0];
  const galleryArtifacts = orderedArtifacts.slice(1);

  return (
    <div className="w-full min-w-0 space-y-10">
      <header className="relative overflow-hidden rounded-3xl bg-navy-deep px-6 py-7 text-paper shadow-[0_14px_34px_rgba(14,21,37,0.18)] sm:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={resolveAssetUrl('images/scenes/scene-museum.webp')}
            alt=""
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy-deep/78 to-navy-deep/65" />
        </div>
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright">
              Sammlung &amp; Ausstellung
            </p>
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-paper sm:text-4xl">
              Museum
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-paper/80 sm:text-[15px]">
              Ausgewählte Exponate mit geprüfter Rahmung, Materialangaben,
              Forschungsstand und vollständigen Quellenbelegen.
            </p>
          </div>
          <span className="rounded-full border border-white/15 bg-navy-deep/70 px-2.5 py-0.5 text-xs font-medium text-paper/80">
            KI-Illustration
          </span>
        </div>
      </header>

      <section
        aria-label="Daily Challenge"
        className="flex flex-col gap-5 rounded-3xl bg-navy-deep px-6 py-6 text-paper shadow-[0_14px_34px_rgba(14,21,37,0.2)] sm:flex-row sm:items-center sm:justify-between sm:px-8"
      >
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright">
              Daily Challenge · 60 Sek.
            </p>
            <span
              className={[
                'inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                alreadyCompletedToday
                  ? 'border-gold/40 bg-gold/18 text-gold-bright'
                  : 'border-white/20 bg-white/10 text-paper/90',
              ].join(' ')}
            >
              {alreadyCompletedToday ? (
                <CheckCircle2
                  className="h-3 w-3 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
              )}
              <span>
                {alreadyCompletedToday ? 'Heute erledigt' : 'Bereit für heute'}
              </span>
            </span>
          </div>
          <h2 className="font-serif text-2xl font-semibold leading-snug text-paper">
            Tägliche Kurzrunde
          </h2>
          <p className="flex items-start gap-2 text-sm text-paper/75">
            <Flame
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
              aria-hidden="true"
            />
            <span>
              60 Sekunden gemischte Fragen aus den Lektionen – zählt für deinen
              Streak.
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onStartDailyChallenge}
          className="inline-flex min-h-12 w-full shrink-0 items-center justify-between gap-3 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy-deep shadow-[0_6px_18px_rgba(200,162,74,0.28)] transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright sm:w-auto sm:min-w-60"
        >
          <span>
            {alreadyCompletedToday
              ? 'Erneut spielen'
              : 'Daily Challenge starten'}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </section>

      <section
        aria-label="Filter"
      >
        <ContentFilterBar
          countries={availableCountries}
          themes={availableThemes}
          selectedCountry={selectedCountry}
          selectedTheme={selectedTheme}
          onChangeCountry={setSelectedCountry}
          onChangeTheme={setSelectedTheme}
          labelPrefix="Museum"
        />
      </section>

      <section
        aria-label="Für dich empfohlen"
        className="space-y-5 border-t border-hairline pt-8"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze">
            Empfehlung
          </p>
          <h2 className="font-serif text-2xl font-semibold leading-tight text-ink">
            Für dich empfohlen
          </h2>
          {recommendation.matchedByInterest ? (
            <p className="text-sm leading-relaxed text-ink-muted">
              Passend zu deinen Interessen:{' '}
              <span className="font-semibold text-ink">
                {matchedEpochLabels.join(', ')}
              </span>
              .
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-ink-muted">
              {profile.interests.length === 0
                ? 'Du hast noch keine Epochen-Interessen gewählt. Du kannst sie jederzeit im Profil anpassen – hier findest du aktuelle Einstiege.'
                : 'Für deine gewählten Epochen liegen noch keine Lektionen vor. Du kannst deine Interessen im Profil anpassen oder mit diesen Lektionen beginnen.'}
            </p>
          )}
        </div>

        {recommendation.items.length === 0 ? (
          <p className="text-sm leading-relaxed text-ink-muted">
            Derzeit sind noch keine Lektionen verfügbar.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendation.items.map((lesson) => {
              const visual = EPOCH_VISUALS[lesson.epochId];
              const frame = getImageFrameSpec(lesson.imageSrc);
              const imgUrl = lesson.imageSrc
                ? resolveAssetUrl(lesson.imageSrc)
                : resolveAssetUrl(visual.motifPath);
              const isCompleted = Object.hasOwn(
                profile.progress.completedLessons,
                lesson.id,
              );

              return (
                <li key={lesson.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="group flex h-full min-h-12 w-full min-w-0 flex-col gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden rounded-2xl ${frame.backdropClass}`}
                    >
                      <img
                        src={imgUrl}
                        alt=""
                        aria-hidden="true"
                        className={`${frame.imgClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`}
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold uppercase tracking-[0.08em] ${visual.accentTextClass}`}
                        >
                          {getEpochName(epochs, lesson.epochId)}
                        </span>
                        <span className="text-xs font-semibold text-ink-muted">
                          {isCompleted ? 'Abgeschlossen' : 'Offen'}
                        </span>
                      </div>
                      <p className="break-words font-serif text-lg font-semibold leading-snug text-ink group-hover:text-navy">
                        {lesson.title}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {lesson.periodLabel} · {lesson.estimatedMinutes} Min.
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-label="Artefakte" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze">
              Ausstellungswand
            </p>
            <h2 className="font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl">
              Artefakte
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
              Tippe ein Exponat an, um es im Detail zu betrachten.
            </p>
          </div>
          <p className="text-xs font-medium tabular-nums text-ink-muted">
            {orderedArtifacts.length}{' '}
            {orderedArtifacts.length === 1 ? 'Exponat' : 'Exponate'}
          </p>
        </div>

        {!featuredArtifact ? (
          <p className="text-sm leading-relaxed text-ink-muted">
            Derzeit sind noch keine Artefakte ausgestellt.
          </p>
        ) : (
          <div className="space-y-10">
            <ExhibitPlate
              artifact={featuredArtifact}
              epochs={epochs}
              isInterestMatch={interestSet.has(featuredArtifact.epochId)}
              audioPlaybackRate={audioPlaybackRate}
              onPlaybackRateChange={onPlaybackRateChange}
              onZoom={setZoomArtifact}
              onOpenLesson={onOpenLesson}
              layout="featured"
            />

            {galleryArtifacts.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2 xl:grid-cols-3">
                {galleryArtifacts.map((artifact, index) => (
                  <ExhibitPlate
                    key={artifact.id}
                    artifact={artifact}
                    epochs={epochs}
                    isInterestMatch={interestSet.has(artifact.epochId)}
                    audioPlaybackRate={audioPlaybackRate}
                    onPlaybackRateChange={onPlaybackRateChange}
                    onZoom={setZoomArtifact}
                    onOpenLesson={onOpenLesson}
                    layout={getGalleryLayout(index, galleryArtifacts.length)}
                  />
                ))}
              </div>
            ) : null}
          </div>
        )}
      </section>

      {zoomArtifact?.imageSrc ? (
        <div
          data-testid="artifact-lightbox-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeZoomArtifact();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/92 p-4 backdrop-blur-xs"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={zoomArtifact.title}
            className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-gold/35 bg-navy text-paper shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <p className="min-w-0 truncate font-serif text-base font-semibold text-paper">
                {zoomArtifact.title}
              </p>
              <button
                type="button"
                onClick={closeZoomArtifact}
                aria-label="Bildansicht schließen"
                className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-paper transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto p-4">
              <img
                src={resolveAssetUrl(zoomArtifact.imageSrc)}
                alt={zoomArtifact.imageAlt ?? zoomArtifact.title}
                className="mx-auto max-h-[72dvh] w-full object-contain"
              />
            </div>
            {zoomArtifact.imageAttribution ? (
              <div
                className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-paper/80"
                style={{
                  paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
                }}
              >
                <p className="min-w-0">
                  {zoomArtifact.imageAttribution.credit} ·{' '}
                  {zoomArtifact.imageAttribution.license}
                </p>
                <a
                  href={zoomArtifact.imageAttribution.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-1.5 font-medium text-gold-bright underline underline-offset-4 hover:text-paper"
                >
                  <span>Quelle öffnen</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
