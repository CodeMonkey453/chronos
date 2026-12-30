import {
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Clock,
  Flame,
} from 'lucide-react';
import type {
  Artifact,
  Epoch,
  EpochId,
  Lesson,
  LocalDateString,
  UserProfile,
} from '../../types/index.ts';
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
 * Redaktionelle Museumsansicht mit Daily Challenge, Lektionsempfehlungen
 * und kuratierten Artefakten samt Unsicherheiten und Quellenangaben.
 */
export function MuseumView({
  profile,
  epochs,
  artifacts,
  lessons,
  today,
  onOpenLesson,
  onStartDailyChallenge,
}: MuseumViewProps) {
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
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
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
        className="rounded-2xl border border-hairline bg-surface p-5 shadow-[0_1px_2px_rgba(24,23,21,0.04)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
              Daily Challenge · 60 Sek.
            </p>
            <h2 className="font-serif text-xl font-semibold leading-snug text-ink">
              Tägliche Kurzrunde
            </h2>
          </div>

          <span
            className={[
              'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em]',
              alreadyCompletedToday
                ? 'border-bronze/40 bg-stone-subtle text-bronze'
                : 'border-hairline bg-paper text-ink-muted',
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

        <div className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
          <Flame
            className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
            aria-hidden="true"
          />
          <p>
            60 Sekunden gemischte Fragen aus den Lektionen – zählt für deinen
            Streak.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartDailyChallenge}
          className="mt-4 inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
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
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
            Empfehlung
          </p>
          <h2 className="font-serif text-2xl font-semibold leading-tight text-ink">
            Für dich empfohlen
          </h2>
          {recommendation.matchedByInterest ? (
            <p className="text-sm leading-relaxed text-ink-muted">
              Passend zu deinen Interessen:{' '}
              <span className="font-medium text-ink">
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
          <ul className="space-y-3">
            {recommendation.items.map((lesson) => {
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
                    className="flex min-h-12 w-full min-w-0 flex-col gap-1.5 rounded-2xl border border-hairline bg-surface p-4 text-left shadow-[0_1px_2px_rgba(24,23,21,0.04)] transition-colors hover:border-bronze/50 hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                  >
                    <span className="flex w-full min-w-0 flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-bronze">
                        {getEpochName(epochs, lesson.epochId)} ·{' '}
                        {lesson.periodLabel} · {lesson.estimatedMinutes} Min.
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                        {isCompleted ? 'Abgeschlossen' : 'Offen'}
                      </span>
                    </span>

                    <span className="flex w-full min-w-0 items-center justify-between gap-3">
                      <span className="min-w-0 flex-1 space-y-0.5">
                        <span className="block break-words font-serif text-lg font-semibold leading-snug text-ink">
                          {lesson.title}
                        </span>
                        <span className="block break-words text-sm leading-relaxed text-ink-muted">
                          {lesson.subtitle}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-ink-muted"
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
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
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
          <div className="space-y-5">
            {orderedArtifacts.map((artifact) => {
              const isInterestMatch = interestSet.has(artifact.epochId);
              const relatedLessonId = artifact.lessonId;

              return (
                <article
                  key={artifact.id}
                  className="space-y-4 rounded-2xl border border-hairline bg-surface p-5 shadow-[0_1px_2px_rgba(24,23,21,0.04)]"
                >
                  <header className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-bronze">
                        {getEpochName(epochs, artifact.epochId)} ·{' '}
                        {artifact.dateLabel}
                      </p>
                      {isInterestMatch ? (
                        <span className="rounded-full border border-bronze/30 bg-stone-subtle px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-bronze">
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
                  </header>

                  <dl className="grid grid-cols-1 gap-x-4 gap-y-2.5 border-y border-hairline py-3.5 text-sm sm:grid-cols-2">
                    <div className="min-w-0">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                        Datierung
                      </dt>
                      <dd className="break-words font-medium text-ink">
                        {artifact.dateLabel}
                      </dd>
                    </div>

                    <div className="min-w-0">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                        Material
                      </dt>
                      <dd className="break-words font-medium text-ink">
                        {artifact.material}
                      </dd>
                    </div>

                    {artifact.catalogRef ? (
                      <div className="min-w-0">
                        <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                          Katalog
                        </dt>
                        <dd className="break-words font-medium text-ink">
                          {artifact.catalogRef}
                        </dd>
                      </div>
                    ) : null}

                    {artifact.origin ? (
                      <div className="min-w-0">
                        <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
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
                      <h4 className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                        Historische Bedeutung
                      </h4>
                      <p className="break-words text-ink-muted">
                        {artifact.historicalSignificance}
                      </p>
                    </div>
                  </div>

                  {artifact.uncertainty ? (
                    <div className="space-y-1.5 rounded-xl border border-hairline bg-stone-subtle/70 p-4">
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
                      <h4 className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                        Quellen
                      </h4>
                      <ul className="space-y-2 text-sm leading-relaxed text-ink-muted">
                        {artifact.sources.map((source) => (
                          <li key={source.id} className="break-words">
                            <span className="font-medium text-ink">
                              {source.author}
                            </span>
                            : <cite className="italic text-ink">{source.title}</cite>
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
                      className="inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-hairline bg-paper px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-bronze/50 hover:bg-stone-subtle/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                    >
                      <span>Zur zugehörigen Lektion</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-bronze"
                        aria-hidden="true"
                      />
                    </button>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
