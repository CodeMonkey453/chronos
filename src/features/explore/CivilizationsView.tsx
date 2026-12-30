import { useId, useState } from 'react';
import { ArrowRight, Check, Lock, MapPin, Search, X } from 'lucide-react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  Civilization,
  Epoch,
  EpochId,
  Lesson,
  LessonCompletion,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { AudioCapsule } from '../audio/index.ts';
import { getCivilizationLessonStates } from '../learning/index.ts';
import type { LessonUnlockStatus } from '../learning/index.ts';

export interface CivilizationsViewProps {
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

type EpochFilter = 'all' | EpochId;

export function CivilizationsView({
  epochs,
  civilizations,
  lessons,
  completedLessons,
  onOpenLesson,
  audioPlaybackRate = 1,
  onPlaybackRateChange = () => undefined,
}: CivilizationsViewProps) {
  const [query, setQuery] = useState('');
  const [selectedEpochId, setSelectedEpochId] = useState<EpochFilter>('all');
  const searchInputId = useId();
  const headingPrefix = useId();

  const sortedEpochs = [...epochs].sort(
    (a, b) => a.order - b.order || a.id.localeCompare(b.id),
  );

  const epochById = new Map<EpochId, Epoch>();
  for (const epoch of sortedEpochs) {
    epochById.set(epoch.id, epoch);
  }

  const lessonsByCivilization = new Map<string, Lesson[]>();
  for (const lesson of lessons) {
    const group = lessonsByCivilization.get(lesson.civilizationId);
    if (group) {
      group.push(lesson);
    } else {
      lessonsByCivilization.set(lesson.civilizationId, [lesson]);
    }
  }

  const sortedCivilizations = civilizations
    .map((civilization, index) => ({ civilization, index }))
    .sort((a, b) => {
      const orderA =
        epochById.get(a.civilization.epochId)?.order ?? Number.MAX_SAFE_INTEGER;
      const orderB =
        epochById.get(b.civilization.epochId)?.order ?? Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) {
        return orderA - orderB;
      }
      return a.index - b.index;
    })
    .map((entry) => entry.civilization);

  const normalizedQuery = query.trim().toLocaleLowerCase('de-DE');

  const filteredCivilizations = sortedCivilizations.filter((civilization) => {
    if (selectedEpochId !== 'all' && civilization.epochId !== selectedEpochId) {
      return false;
    }

    if (normalizedQuery.length === 0) {
      return true;
    }

    const epoch = epochById.get(civilization.epochId);
    const civLessons = lessonsByCivilization.get(civilization.id) ?? [];

    const searchableFields = [
      civilization.name,
      civilization.subtitle,
      civilization.region,
      civilization.periodLabel,
      epoch?.name ?? '',
      epoch?.shortName ?? '',
      ...civLessons.map((lesson) => lesson.title),
    ];

    return searchableFields.some((field) =>
      field.toLocaleLowerCase('de-DE').includes(normalizedQuery),
    );
  });

  const selectedEpoch =
    selectedEpochId === 'all' ? undefined : epochById.get(selectedEpochId);

  const handleReset = () => {
    setQuery('');
    setSelectedEpochId('all');
  };

  return (
    <div className="w-full min-w-0 space-y-8">
      <header className="rounded-3xl bg-navy-deep px-6 py-7 text-paper shadow-[0_14px_34px_rgba(14,21,37,0.2)] sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
          Völker &amp; Kulturen
        </p>
        <h1 className="mt-1.5 break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-paper sm:text-4xl">
          Völker entdecken
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper/75 sm:text-[15px]">
          Kulturen, Herrschaftsverbände, Regionen und zugehörige Lektionen —
          offen gegliedert nach Epoche.
        </p>
      </header>

      <section
        className="space-y-4 border-b border-hairline pb-6"
        aria-label="Suche und Filter"
      >
        <div className="relative flex min-w-0 max-w-xl items-center">
          <label htmlFor={searchInputId} className="sr-only">
            Völker und Lektionen durchsuchen
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 h-4 w-4 shrink-0 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id={searchInputId}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
            placeholder="Volk, Region, Zeitraum oder Lektion …"
            className="min-h-12 w-full min-w-0 rounded-full border border-hairline bg-surface py-2.5 pl-10 pr-12 text-sm text-ink placeholder:text-ink-muted/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
          />
          {query.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
              }}
              aria-label="Suche löschen"
              className="absolute right-0 inline-flex min-h-12 min-w-12 items-center justify-center rounded-r-full text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Nach Epoche filtern"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedEpochId === 'all'}
            onClick={() => {
              setSelectedEpochId('all');
            }}
            className={[
              'inline-flex min-h-12 max-w-full items-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
              selectedEpochId === 'all'
                ? 'border-navy bg-navy text-gold-bright'
                : 'border-hairline bg-transparent text-ink-muted hover:border-gold/60 hover:text-ink',
            ].join(' ')}
          >
            Alle
          </button>

          {sortedEpochs.map((epoch) => {
            const isSelected = selectedEpochId === epoch.id;

            return (
              <button
                key={epoch.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedEpochId(epoch.id);
                }}
                className={[
                  'inline-flex min-h-12 max-w-full items-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                  isSelected
                    ? 'border-navy bg-navy text-gold-bright'
                    : 'border-hairline bg-transparent text-ink-muted hover:border-gold/60 hover:text-ink',
                ].join(' ')}
              >
                {epoch.shortName}
              </button>
            );
          })}
        </div>
      </section>

      {filteredCivilizations.length === 0 ? (
        normalizedQuery.length > 0 ? (
          <section aria-live="polite" className="space-y-4 py-6">
            <div className="space-y-1.5">
              <h2 className="font-serif text-2xl font-semibold leading-snug text-ink">
                Keine passenden Einträge gefunden
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                Für die aktuelle Auswahl wurden keine Völker oder Lektionen
                gefunden.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-navy px-5 py-2.5 text-sm font-medium text-gold-bright transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Zurücksetzen
            </button>
          </section>
        ) : selectedEpoch ? (
          <section
            aria-live="polite"
            className={`space-y-3 border-t-2 ${EPOCH_VISUALS[selectedEpoch.id].chapterRuleClass} pt-6`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums text-bronze">
                {selectedEpoch.periodLabel}
              </p>
              <span className="inline-flex items-center rounded-full border border-hairline bg-stone-subtle px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Bald verfügbar
              </span>
            </div>
            <h2 className="font-serif text-2xl font-semibold leading-snug text-ink">
              {selectedEpoch.name}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
              {selectedEpoch.summary}
            </p>
          </section>
        ) : (
          <section aria-live="polite" className="py-6">
            <p className="text-sm leading-relaxed text-ink-muted">
              Aktuell sind noch keine Völker hinterlegt.
            </p>
          </section>
        )
      ) : (
        <div className="space-y-2">
          <p className="text-xs font-medium text-ink-muted" aria-live="polite">
            {filteredCivilizations.length}{' '}
            {filteredCivilizations.length === 1 ? 'Volk' : 'Völker'}
          </p>

          <div className="divide-y divide-hairline">
            {filteredCivilizations.map((civilization) => {
              const visual = EPOCH_VISUALS[civilization.epochId];
              const headingId = `${headingPrefix}-${civilization.id}`;
              const epoch = epochById.get(civilization.epochId);
              const civLessons =
                lessonsByCivilization.get(civilization.id) ?? [];
              const lessonStates = getCivilizationLessonStates(
                civLessons,
                completedLessons,
              );
              const completedCount = lessonStates.filter(
                (entry) => entry.status === 'completed',
              ).length;
              const leadPhoto = lessonStates[0]?.lesson.imageSrc;
              const leadFrame = getImageFrameSpec(leadPhoto);
              const coverUrl = leadPhoto
                ? resolveAssetUrl(leadPhoto)
                : resolveAssetUrl(visual.motifPath);

              return (
                <article
                  key={civilization.id}
                  aria-labelledby={headingId}
                  className="grid min-w-0 grid-cols-1 gap-6 py-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:items-start lg:gap-10"
                >
                  <div className="min-w-0 space-y-4">
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden rounded-2xl ${leadFrame.backdropClass}`}
                    >
                      <img
                        src={coverUrl}
                        alt=""
                        aria-hidden="true"
                        className={leadFrame.imgClass}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${visual.accentTextClass}`}
                        >
                          {epoch?.name ?? civilization.epochId}
                        </span>
                        <span className="text-xs font-medium tabular-nums text-ink-muted">
                          {completedCount} / {lessonStates.length}
                        </span>
                      </div>
                      <h2
                        id={headingId}
                        className="break-words font-serif text-2xl font-semibold leading-snug text-ink"
                      >
                        {civilization.name}
                      </h2>
                      <p className="text-xs font-medium tabular-nums text-ink-muted">
                        {civilization.periodLabel}
                      </p>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-5">
                    <div className="space-y-2">
                      <p className="font-serif text-lg font-medium leading-snug text-ink/90">
                        {civilization.subtitle}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-bronze"
                          aria-hidden="true"
                        />
                        <span className="break-words">
                          {civilization.region}
                        </span>
                      </p>
                      <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
                        {civilization.summary}
                      </p>
                      {civilization.audioSrc ? (
                        <div className="pt-1">
                          <AudioCapsule
                            label="Überblick"
                            text={`${civilization.name}, ${civilization.periodLabel}. ${civilization.subtitle}. ${civilization.summary}`}
                            audioSrc={resolveAssetUrl(civilization.audioSrc)}
                            playbackRate={audioPlaybackRate}
                            onPlaybackRateChange={onPlaybackRateChange}
                          />
                        </div>
                      ) : null}
                    </div>

                    {lessonStates.length === 0 ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
                        <p className="text-sm text-ink-muted">
                          Lektionen für dieses Volk folgen.
                        </p>
                        <span className="inline-flex items-center rounded-full border border-hairline bg-stone-subtle px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                          Bald verfügbar
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          Lektionen
                        </p>
                        <ul className="divide-y divide-hairline border-t border-b border-hairline">
                          {lessonStates.map(
                            ({ lesson, status, unlockingLessonTitle }) => {
                              const isLocked = status === 'locked';
                              const isCompleted = status === 'completed';

                              const hintId =
                                isLocked && unlockingLessonTitle
                                  ? `civ-unlock-hint-${lesson.id}`
                                  : undefined;

                              return (
                                <li key={lesson.id} className="min-w-0 py-4">
                                  <button
                                    type="button"
                                    disabled={isLocked}
                                    aria-describedby={hintId}
                                    onClick={() => onOpenLesson(lesson.id)}
                                    className={[
                                      'group flex min-h-12 w-full min-w-0 items-start justify-between gap-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                                      isLocked
                                        ? 'cursor-not-allowed text-ink-muted opacity-80'
                                        : 'text-ink hover:bg-stone-subtle/35',
                                    ].join(' ')}
                                  >
                                    <span className="min-w-0 flex-1 space-y-1">
                                      <span className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                                        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                                          {lesson.periodLabel} ·{' '}
                                          {lesson.estimatedMinutes} Min.
                                        </span>
                                        <span
                                          className={[
                                            'inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em]',
                                            isCompleted
                                              ? 'text-bronze'
                                              : isLocked
                                                ? 'text-ink-muted'
                                                : visual.accentTextClass,
                                          ].join(' ')}
                                        >
                                          {isCompleted ? (
                                            <Check
                                              className="h-3 w-3 shrink-0"
                                              aria-hidden="true"
                                            />
                                          ) : isLocked ? (
                                            <Lock
                                              className="h-3 w-3 shrink-0"
                                              aria-hidden="true"
                                            />
                                          ) : null}
                                          {STATUS_LABELS[status]}
                                        </span>
                                      </span>

                                      <span className="block break-words font-serif text-lg font-semibold leading-snug text-ink">
                                        {lesson.title}
                                      </span>
                                    </span>

                                    {!isLocked ? (
                                      <ArrowRight
                                        className="mt-1.5 h-4 w-4 shrink-0 text-bronze transition-transform motion-safe:group-hover:translate-x-0.5"
                                        aria-hidden="true"
                                      />
                                    ) : null}
                                  </button>
                                  {hintId && unlockingLessonTitle ? (
                                    <p
                                      id={hintId}
                                      className="mt-0.5 text-xs font-medium text-ink-muted"
                                    >
                                      Nach „{unlockingLessonTitle}“
                                    </p>
                                  ) : null}
                                </li>
                              );
                            },
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
