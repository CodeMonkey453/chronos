import {
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Clock,
  ExternalLink,
  Flame,
  Volume2,
  X,
  ZoomIn,
} from 'lucide-react';
import { useCallback, useState } from 'react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import type {
  Artifact,
  Epoch,
  EpochId,
  Lesson,
  LocalDateString,
  UserProfile,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { useCloseWatcher } from '../../utils/useCloseWatcher.ts';
import { AudioNarrationBar } from '../audio/index.ts';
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

/**
 * Redaktionelle Museumsansicht mit Nachtblau-Gold Daily Challenge,
 * Lektionsempfehlungen und kuratierten Artefakten samt Quellenbelegen.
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
  const [activeAudioArtifactId, setActiveAudioArtifactId] = useState<
    string | null
  >(null);
  const closeZoomArtifact = useCallback(() => {
    setZoomArtifact(null);
  }, []);
  useCloseWatcher(zoomArtifact !== null, closeZoomArtifact);

  const alreadyCompletedToday =
    profile.progress.completedDailyChallenges.includes(today);
  const recommendation = getRecommendedLessons(
    lessons,
    profile.interests,
    profile.progress.completedLessons,
  );
  const orderedArtifacts = getRecommendedArtifacts(artifacts, profile.interests);
  const interestSet = new Set<EpochId>(profile.interests);
  const matchedEpochLabels = recommendation.matchedByInterest
    ? getMatchedEpochLabels(recommendation.items, epochs)
    : [];

  return (
    <div className="w-full min-w-0 space-y-8">
      <header className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
          Sammlung &amp; Übung
        </p>
        <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink">
          Museum
        </h1>
        <p className="text-sm leading-relaxed text-ink-muted">
          Tägliche 60-Sekunden-Runde, persönliche Lektionsempfehlungen und
          ausgewählte Artefakte mit Quellenbelegen.
        </p>
      </header>

      <section
        aria-label="Daily Challenge"
        className="overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-navy-deep via-navy to-navy-soft p-6 text-paper shadow-[0_14px_34px_rgba(14,21,37,0.22)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
              Daily Challenge · 60 Sek.
            </p>
            <h2 className="font-serif text-2xl font-semibold leading-snug text-paper md:text-3xl">
              Tägliche Kurzrunde
            </h2>
            <div className="flex items-start gap-2.5 text-sm leading-relaxed text-paper/80">
              <Flame
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                aria-hidden="true"
              />
              <p>
                60 Sekunden gemischte Fragen aus den Lektionen – zählt für deinen
                Streak.
              </p>
            </div>
          </div>

          <span
            className={[
              'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]',
              alreadyCompletedToday
                ? 'border-gold/40 bg-gold/18 text-gold-bright'
                : 'border-white/20 bg-white/10 text-paper/90',
            ].join(' ')}
          >
            {alreadyCompletedToday ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {alreadyCompletedToday ? 'Heute erledigt' : 'Bereit für heute'}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={onStartDailyChallenge}
          className="mt-5 inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy-deep shadow-[0_6px_18px_rgba(200,162,74,0.3)] transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright sm:w-auto sm:min-w-64"
        >
          <span>
            {alreadyCompletedToday
              ? 'Erneut spielen'
              : 'Daily Challenge starten'}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </section>

      <section aria-label="Für dich empfohlen" className="space-y-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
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
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Derzeit sind noch keine Lektionen verfügbar.
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {recommendation.items.map((lesson) => {
              const visual = EPOCH_VISUALS[lesson.epochId];
              const motifUrl = resolveAssetUrl(visual.motifPath);
              const isCompleted = Object.hasOwn(
                profile.progress.completedLessons,
                lesson.id,
              );

              return (
                <li key={lesson.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenLesson(lesson.id);
                    }}
                    className="flex h-full min-h-12 w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-surface text-left shadow-[0_6px_20px_rgba(18,24,38,0.06)] transition-all hover:border-gold/60 hover:shadow-[0_10px_26px_rgba(18,24,38,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-full bg-gradient-to-r ${visual.bandClass}`}
                    />
                    <span className="flex w-full items-start gap-3.5 p-4">
                      <img
                        src={lesson.imageSrc ? resolveAssetUrl(lesson.imageSrc) : motifUrl}
                        alt=""
                        aria-hidden="true"
                        className="h-14 w-20 shrink-0 rounded-xl border border-hairline/70 object-cover shadow-xs"
                      />
                      <span className="min-w-0 flex-1 space-y-1.5">
                        <span className="flex w-full min-w-0 flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${visual.badgeClass}`}
                          >
                            {getEpochName(epochs, lesson.epochId)}
                          </span>
                          <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                            {isCompleted ? 'Abgeschlossen' : 'Offen'}
                          </span>
                        </span>
                        <span className="block break-words font-serif text-lg font-semibold leading-snug text-ink">
                          {lesson.title}
                        </span>
                        <span className="block break-words text-xs leading-relaxed text-ink-muted">
                          {lesson.periodLabel} · {lesson.estimatedMinutes} Min.
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-bronze"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-label="Artefakte" className="space-y-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
            Exponate
          </p>
          <h2 className="font-serif text-2xl font-semibold leading-tight text-ink">
            Artefakte
          </h2>
          <p className="text-sm leading-relaxed text-ink-muted">
            Ausgewählte Objekte mit Materialangaben, Forschungsstand und
            vollständigem Quellenverzeichnis.
          </p>
        </div>

        {orderedArtifacts.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Derzeit sind noch keine Artefakte ausgestellt.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {orderedArtifacts.map((artifact) => {
              const visual = EPOCH_VISUALS[artifact.epochId];
              const motifUrl = resolveAssetUrl(visual.motifPath);
              const isInterestMatch = interestSet.has(artifact.epochId);
              const relatedLessonId = artifact.lessonId;

              return (
                <article
                  key={artifact.id}
                  className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_8px_24px_rgba(18,24,38,0.07)]"
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${visual.bandClass}`}
                  />
                  {artifact.imageSrc ? (
                    <div className="border-b border-hairline bg-[#0E1525]">
                      <button
                        type="button"
                        onClick={() => setZoomArtifact(artifact)}
                        aria-label={`${artifact.title} vergrößern`}
                        className="group relative block w-full p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                      >
                        <img
                          src={resolveAssetUrl(artifact.imageSrc)}
                          alt={artifact.imageAlt ?? artifact.title}
                          className="mx-auto h-44 w-full rounded-xl object-contain sm:h-48 lg:h-52"
                        />
                        <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#0E1525]/85 px-2.5 py-1 text-[10.5px] font-semibold text-paper">
                          <ZoomIn className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
                          <span>Vergrößern</span>
                        </span>
                      </button>
                      {artifact.imageAttribution ? (
                        <p className="border-t border-white/10 px-4 py-1.5 text-[10.5px] text-paper/75">
                          Bild: {artifact.imageAttribution.credit} ·{' '}
                          {artifact.imageAttribution.license}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col space-y-4 p-5">
                    <header className="flex items-start gap-4">
                      {!artifact.imageSrc ? (
                        <img
                          src={motifUrl}
                          alt=""
                          aria-hidden="true"
                          className="h-14 w-20 shrink-0 rounded-xl border border-hairline/70 object-cover shadow-xs"
                        />
                      ) : null}
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] ${visual.badgeClass}`}
                          >
                            {getEpochName(epochs, artifact.epochId)} ·{' '}
                            {artifact.dateLabel}
                          </span>
                          {isInterestMatch ? (
                            <span className="rounded-full border border-gold/45 bg-gold-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-bronze">
                              Interesse
                            </span>
                          ) : null}
                        </div>

                        <h3 className="break-words font-serif text-2xl font-semibold leading-snug text-ink">
                          {artifact.title}
                        </h3>
                        <p className="break-words text-sm leading-relaxed text-ink-muted">
                          {artifact.subtitle}
                        </p>
                      </div>
                    </header>

                    <dl className="grid grid-cols-1 gap-x-4 gap-y-2.5 rounded-xl border border-hairline/80 bg-paper p-3.5 text-sm sm:grid-cols-2">
                      <div className="min-w-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                          Datierung
                        </dt>
                        <dd className="break-words font-medium text-ink">
                          {artifact.dateLabel}
                        </dd>
                      </div>

                      <div className="min-w-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                          Material
                        </dt>
                        <dd className="break-words font-medium text-ink">
                          {artifact.material}
                        </dd>
                      </div>

                      {artifact.catalogRef ? (
                        <div className="min-w-0">
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                            Katalog
                          </dt>
                          <dd className="break-words font-medium text-ink">
                            {artifact.catalogRef}
                          </dd>
                        </div>
                      ) : null}

                      {artifact.origin ? (
                        <div className="min-w-0">
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                            Herkunft
                          </dt>
                          <dd className="break-words font-medium text-ink">
                            {artifact.origin}
                          </dd>
                        </div>
                      ) : null}
                    </dl>

                    <div className="space-y-3 text-sm leading-relaxed">
                      <p className="break-words text-ink">
                        {artifact.description}
                      </p>
                      <div className="space-y-1">
                        <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                          Historische Bedeutung
                        </h4>
                        <p className="break-words text-ink-muted">
                          {artifact.historicalSignificance}
                        </p>
                      </div>
                    </div>

                    {artifact.audioSrc ? (
                      <div className="space-y-2.5">
                        <button
                          type="button"
                          aria-expanded={activeAudioArtifactId === artifact.id}
                          onClick={() =>
                            setActiveAudioArtifactId((prev) =>
                              prev === artifact.id ? null : artifact.id,
                            )
                          }
                          className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-paper px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-gold/60 hover:bg-gold-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          <Volume2
                            className="h-4 w-4 shrink-0 text-bronze"
                            aria-hidden="true"
                          />
                          <span>
                            {activeAudioArtifactId === artifact.id
                              ? 'Audio ausblenden'
                              : 'Kurzführung anhören'}
                          </span>
                        </button>

                        {activeAudioArtifactId === artifact.id ? (
                          <AudioNarrationBar
                            text={`${artifact.title}. ${artifact.description}`}
                            audioSrc={resolveAssetUrl(artifact.audioSrc)}
                            playbackRate={audioPlaybackRate}
                            onPlaybackRateChange={onPlaybackRateChange}
                          />
                        ) : null}
                      </div>
                    ) : null}

                    {artifact.uncertainty ? (
                      <div className="space-y-1.5 rounded-xl border border-gold/40 bg-gold-soft/60 p-4">
                        <div className="flex items-center gap-2 text-bronze">
                          <CircleAlert
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em]">
                            Historische Unsicherheit
                          </h4>
                        </div>
                        <p className="break-words text-sm font-medium leading-relaxed text-ink">
                          {artifact.uncertainty.summary}
                        </p>
                        {artifact.uncertainty.details ? (
                          <p className="break-words text-sm leading-relaxed text-ink-muted">
                            {artifact.uncertainty.details}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {artifact.sources.length > 0 ? (
                      <div className="space-y-2 border-t border-hairline pt-4">
                        <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                          Quellen
                        </h4>
                        <ul className="space-y-2 text-sm leading-relaxed text-ink-muted">
                          {artifact.sources.map((source) => (
                            <li key={source.id} className="break-words">
                              <span className="font-medium text-ink">
                                {source.author}
                              </span>
                              :{' '}
                              <cite className="italic text-ink">
                                {source.title}
                              </cite>
                              {source.passage ? `, ${source.passage}` : ''}
                              {source.yearOrPeriod
                                ? ` (${source.yearOrPeriod})`
                                : ''}
                              {source.note ? ` — ${source.note}` : ''}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {relatedLessonId ? (
                      <button
                        type="button"
                        onClick={() => {
                          onOpenLesson(relatedLessonId);
                        }}
                        className="mt-auto inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-navy/15 bg-navy px-4 py-3 text-sm font-medium text-gold-bright transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <span>Zur zugehörigen Lektion</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ) : null}
                  </div>
                </article>
              );
            })}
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
