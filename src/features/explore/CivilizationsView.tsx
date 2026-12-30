import { useId, useState } from 'react';
import { ArrowRight, Check, Lock, MapPin, Search, X } from 'lucide-react';
import { EPOCH_VISUALS } from '../../styles/epochVisuals.ts';
import type {
  Civilization,
  Epoch,
  EpochId,
  Lesson,
  LessonCompletion,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { getCivilizationLessonStates } from '../learning/index.ts';
import type { LessonUnlockStatus } from '../learning/index.ts';

export interface CivilizationsViewProps {
  epochs: readonly Epoch[];
  civilizations: readonly Civilization[];
  lessons: readonly Lesson[];
  completedLessons: Readonly<Record<string, LessonCompletion>>;
  onOpenLesson: (lessonId: string) => void;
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
    <div className="w-full min-w-0 space-y-6">
      <header className="rounded-3xl border border-gold/25 bg-gradient-to-br from-navy-deep via-navy to-navy-soft p-6 text-paper shadow-[0_12px_32px_rgba(14,21,37,0.18)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
          Völker &amp; Kulturen
        </p>
        <h1 className="mt-1.5 break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-paper">
          Völker entdecken
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/75">
          Durchsuche Kulturen, Herrschaftsverbände, Regionen und zugehörige Lektionen nach Epoche.
        </p>
      </header>

      <section
        className="space-y-4 rounded-2xl border border-hairline bg-surface p-4 shadow-[0_2px_10px_rgba(18,24,38,0.05)]"
        aria-label="Suche und Filter"
      >
        <div className="relative flex min-w-0 items-center">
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
            className="min-h-12 w-full min-w-0 rounded-xl border border-hairline bg-paper py-2.5 pl-10 pr-12 text-sm text-ink placeholder:text-ink-muted/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
          />
          {query.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
              }}
              aria-label="Suche löschen"
              className="absolute right-0 inline-flex min-h-12 min-w-12 items-center justify-center rounded-r-xl text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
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
                ? 'border-navy bg-navy text-gold-bright shadow-xs'
                : 'border-hairline bg-paper text-ink-muted hover:border-gold/60 hover:text-ink',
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
                    ? 'border-navy bg-navy text-gold-bright shadow-xs'
                    : 'border-hairline bg-paper text-ink-muted hover:border-gold/60 hover:text-ink',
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
          <section
            aria-live="polite"
            className="space-y-4 rounded-2xl border border-hairline bg-surface p-5 shadow-[0_4px_14px_rgba(18,24,38,0.06)]"
          >
            <div className="space-y-1.5">
              <h2 className="font-serif text-xl font-semibold leading-snug text-ink">
                Keine passenden Einträge gefunden
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                Für die aktuelle Auswahl wurden keine Völker oder Lektionen gefunden.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-navy px-4 py-2.5 text-sm font-medium text-gold-bright transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Zurücksetzen
            </button>
          </section>
        ) : selectedEpoch ? (
          <section
            aria-live="polite"
            className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_4px_14px_rgba(18,24,38,0.05)]"
          >
            <div
              aria-hidden="true"
              className={`h-1.5 w-full bg-gradient-to-r ${EPOCH_VISUALS[selectedEpoch.id].bandClass}`}
            />
            <div className="space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums text-bronze">
                  {selectedEpoch.periodLabel}
                </p>
                <span className="inline-flex items-center rounded-full border border-hairline bg-stone-subtle px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                  Bald verfügbar
                </span>
              </div>
              <h2 className="font-serif text-xl font-semibold leading-snug text-ink">
                {selectedEpoch.name}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {selectedEpoch.summary}
              </p>
            </div>
          </section>
        ) : (
          <section
            aria-live="polite"
            className="rounded-2xl border border-hairline bg-surface p-5"
          >
            <p className="text-sm leading-relaxed text-ink-muted">
              Aktuell sind noch keine Völker hinterlegt.
            </p>
          </section>
        )
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-medium text-ink-muted" aria-live="polite">
            {filteredCivilizations.length}{' '}
            {filteredCivilizations.length === 1 ? 'Volk' : 'Völker'}
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredCivilizations.map((civilization) => {
              const visual = EPOCH_VISUALS[civilization.epochId];
              const motifUrl = resolveAssetUrl(visual.motifPath);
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

              return (
                <article
                  key={civilization.id}
                  aria-labelledby={headingId}
                  className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_6px_22px_rgba(18,24,38,0.07)]"
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${visual.bandClass}`}
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <header className="space-y-3 border-b border-hairline pb-4">
                      <div className="flex items-start gap-4">
                        <img
                          src={motifUrl}
                          alt=""
                          aria-hidden="true"
                          className="h-14 w-20 shrink-0 rounded-xl border border-hairline/70 object-cover shadow-xs"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] ${visual.badgeClass}`}
                            >
                              {epoch?.name ?? civilization.epochId}
                            </span>
                            <span className="text-xs font-medium tabular-nums text-ink-muted">
                              {completedCount} / {lessonStates.length}
                            </span>
                          </div>
                          <h2
                            id={headingId}
                            className="break-words font-serif text-xl font-semibold leading-snug text-ink"
                          >
                            {civilization.name}
                          </h2>
                          <p className="text-xs text-ink-muted">
                            {civilization.periodLabel}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm font-medium leading-snug text-ink/85">
                        {civilization.subtitle}
                      </p>

                      <p className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-bronze"
                          aria-hidden="true"
                        />
                        <span className="break-words">{civilization.region}</span>
                      </p>

                      <p className="text-sm leading-relaxed text-ink-muted">
                        {civilization.summary}
                      </p>
                    </header>

                    {lessonStates.length === 0 ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
                        <p className="text-sm text-ink-muted">
                          Lektionen für dieses Volk folgen.
                        </p>
                        <span className="inline-flex items-center rounded-full border border-hairline bg-stone-subtle px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                          Bald verfügbar
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2.5 pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          Lektionen
                        </p>
                        <ul className="space-y-2">
                          {lessonStates.map(({ lesson, status }) => {
                            const isLocked = status === 'locked';
                            const isCompleted = status === 'completed';

                            return (
                              <li key={lesson.id} className="min-w-0">
                                <button
                                  type="button"
                                  disabled={isLocked}
                                  onClick={() => {
                                    onOpenLesson(lesson.id);
                                  }}
                                  className={[
                                    'flex min-h-12 w-full min-w-0 flex-col gap-1.5 rounded-xl border px-3.5 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                                    isLocked
                                      ? 'cursor-not-allowed border-hairline/70 bg-stone-subtle/50 text-ink-muted'
                                      : isCompleted
                                        ? 'border-gold/35 bg-gold-soft/40 text-ink hover:bg-gold-soft/65'
                                        : 'border-hairline bg-paper text-ink hover:border-navy/40 hover:bg-surface',
                                  ].join(' ')}
                                >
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
                                            : 'text-navy',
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

                                  <span className="flex w-full min-w-0 items-center justify-between gap-3">
                                    {lesson.imageSrc ? (
                                      <img
                                        src={resolveAssetUrl(lesson.imageSrc)}
                                        alt=""
                                        aria-hidden="true"
                                        className="h-10 w-12 shrink-0 rounded-lg border border-hairline/70 object-cover"
                                      />
                                    ) : null}
                                    <span className="min-w-0 flex-1 break-words text-sm font-semibold leading-snug">
                                      {lesson.title}
                                    </span>
                                    {!isLocked ? (
                                      <ArrowRight
                                        className="h-3.5 w-3.5 shrink-0 text-bronze"
                                        aria-hidden="true"
                                      />
                                    ) : null}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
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
