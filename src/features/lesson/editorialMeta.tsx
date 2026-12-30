import { AlertCircle, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { HistoricalUncertainty, SourceReference } from '../../types/index.ts';
import { LESSON_VARS } from './themeTokens.ts';

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function resolveSourcesByIds(
  sourceIds: readonly string[],
  sources: readonly SourceReference[] | undefined,
): SourceReference[] {
  if (!sources || sourceIds.length === 0) {
    return [];
  }
  const byId = new Map<string, SourceReference>();
  for (const source of sources) {
    byId.set(source.id, source);
  }
  const matched: SourceReference[] = [];
  const seen = new Set<string>();
  for (const id of sourceIds) {
    if (seen.has(id)) {
      continue;
    }
    const found = byId.get(id);
    if (found) {
      seen.add(id);
      matched.push(found);
    }
  }
  return matched;
}

interface UncertaintyNoteProps {
  uncertainty: HistoricalUncertainty;
}

export function UncertaintyNote({ uncertainty }: UncertaintyNoteProps) {
  return (
    <div
      className="rounded-xl border px-3.5 py-3 text-left"
      style={{
        backgroundColor: LESSON_VARS.badgeBg,
        borderColor: LESSON_VARS.border,
        color: LESSON_VARS.badgeInk,
      }}
      role="note"
      aria-label="Historische Unsicherheit"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div className="min-w-0 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em]">
            Quellenkritik &amp; Unsicherheit
          </p>
          <p className="text-[13px] leading-relaxed">{uncertainty.summary}</p>
          {uncertainty.details ? (
            <p className="text-[12px] leading-relaxed opacity-90">
              {uncertainty.details}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

interface SourceBadgesProps {
  sourceIds: readonly string[];
  sources: readonly SourceReference[] | undefined;
  defaultExpanded?: boolean;
  label?: string;
}

export function SourceBadges({
  sourceIds,
  sources,
  defaultExpanded = false,
  label = 'Quellen',
}: SourceBadgesProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const matchedSources = resolveSourcesByIds(sourceIds, sources);

  if (matchedSources.length === 0) {
    return null;
  }

  const authorsPreview = matchedSources
    .slice(0, 2)
    .map((source) => source.author)
    .join(', ');
  const extraCount = matchedSources.length - 2;

  return (
    <div className="w-full min-w-0 space-y-2">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex min-h-12 w-full min-w-0 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-[13px] font-medium transition-opacity hover:opacity-90"
        style={{
          backgroundColor: LESSON_VARS.surfaceMuted,
          borderColor: LESSON_VARS.border,
          color: LESSON_VARS.ink,
        }}
      >
        <span className="inline-flex min-w-0 items-center gap-2">
          <BookOpen
            className="h-4 w-4 shrink-0"
            style={{ color: LESSON_VARS.accent }}
            aria-hidden="true"
          />
          <span className="truncate">
            {label} ({matchedSources.length}): {authorsPreview}
            {extraCount > 0 ? ` +${extraCount}` : ''}
          </span>
        </span>
        {expanded ? (
          <ChevronUp
            className="h-4 w-4 shrink-0"
            style={{ color: LESSON_VARS.inkMuted }}
            aria-hidden="true"
          />
        ) : (
          <ChevronDown
            className="h-4 w-4 shrink-0"
            style={{ color: LESSON_VARS.inkMuted }}
            aria-hidden="true"
          />
        )}
      </button>

      {expanded ? (
        <ul
          className="space-y-2.5 rounded-xl border px-3.5 py-3 text-[13px]"
          style={{
            backgroundColor: LESSON_VARS.surface,
            borderColor: LESSON_VARS.border,
            color: LESSON_VARS.ink,
          }}
        >
          {matchedSources.map((source) => (
            <li key={source.id} className="space-y-0.5 leading-relaxed">
              <p className="font-medium">
                {source.author}: <span className="italic">{source.title}</span>
              </p>
              {source.passage || source.yearOrPeriod ? (
                <p style={{ color: LESSON_VARS.inkMuted }}>
                  {[source.passage, source.yearOrPeriod].filter(Boolean).join(' · ')}
                </p>
              ) : null}
              {source.note ? (
                <p className="text-[12px]" style={{ color: LESSON_VARS.inkMuted }}>
                  {source.note}
                </p>
              ) : null}
              {source.url && isSafeHttpUrl(source.url) ? (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[12px] underline underline-offset-2"
                  style={{ color: LESSON_VARS.accent }}
                >
                  Weiterführender Nachweis
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

interface SourceListProps {
  sources: readonly SourceReference[];
  title?: string;
}

export function SourceList({
  sources,
  title = 'Quellenverzeichnis',
}: SourceListProps) {
  if (sources.length === 0) {
    return null;
  }

  return (
    <section
      className="space-y-3 rounded-2xl border p-5"
      style={{
        backgroundColor: LESSON_VARS.surface,
        borderColor: LESSON_VARS.border,
      }}
    >
      <h2
        className="font-serif text-lg font-semibold"
        style={{ color: LESSON_VARS.ink }}
      >
        {title}
      </h2>
      <ul className="space-y-3 text-[13px] leading-relaxed">
        {sources.map((source) => (
          <li
            key={source.id}
            className="border-b pb-2.5 last:border-b-0 last:pb-0"
            style={{ borderColor: LESSON_VARS.border }}
          >
            <p className="font-medium" style={{ color: LESSON_VARS.ink }}>
              {source.author}: <span className="italic">{source.title}</span>
            </p>
            {source.passage || source.yearOrPeriod ? (
              <p style={{ color: LESSON_VARS.inkMuted }}>
                {[source.passage, source.yearOrPeriod].filter(Boolean).join(' · ')}
              </p>
            ) : null}
            {source.note ? (
              <p className="mt-0.5 text-[12px]" style={{ color: LESSON_VARS.inkMuted }}>
                {source.note}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
