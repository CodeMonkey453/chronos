import { ChevronDown, ChevronUp, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';

export interface ImageCreditItem {
  imageSrc: string;
  title: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

export interface ImageCreditsSectionProps {
  credits: readonly ImageCreditItem[];
}

export function ImageCreditsSection({ credits }: ImageCreditsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  if (credits.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="image-credits-heading"
      className="space-y-3 rounded-2xl border border-hairline bg-surface p-5 shadow-[0_4px_18px_rgba(18,24,38,0.06)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h2
            id="image-credits-heading"
            className="flex items-center gap-2 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            <ImageIcon
              className="h-5 w-5 shrink-0 text-bronze"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <span>Bildnachweise</span>
          </h2>
          <p className="text-xs leading-relaxed text-ink-muted">
            Offline gespeicherte, gemeinfreie und frei lizenzierte Abbildungen
            samt Urheber- und Lizenzangaben. Die sechs dekorativen Epochen-Motive,
            der ruhige Hintergrund-Loop und die Audio-Highlights wurden einmalig
            mit ElevenLabs erstellt; alle 30 historischen Quiz- und Museumsfotos
            stammen mit vollständiger Lizenzangabe von Wikimedia Commons.
          </p>
        </div>
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-hairline bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
      >
        <span>
          {expanded
            ? `Bildnachweise ausblenden (${credits.length})`
            : `Bildnachweise anzeigen (${credits.length} ${
                credits.length === 1 ? 'Bild' : 'Bilder'
              })`}
        </span>
        {expanded ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
        ) : (
          <ChevronDown
            className="h-4 w-4 shrink-0 text-bronze"
            aria-hidden="true"
          />
        )}
      </button>

      {expanded ? (
        <ul className="divide-y divide-hairline rounded-xl border border-hairline bg-paper px-4">
          {credits.map((entry) => (
            <li
              key={entry.imageSrc}
              className="flex flex-col gap-1.5 py-3 text-xs leading-relaxed sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-0.5">
                <p className="break-words font-semibold text-ink">
                  {entry.title}
                </p>
                <p className="break-words text-ink-muted">
                  {entry.credit}{' '}
                  <span className="ml-1 inline-flex rounded-full border border-hairline bg-surface px-2 py-0.5 text-[10.5px] font-medium text-bronze">
                    {entry.license}
                  </span>
                </p>
              </div>
              <a
                href={entry.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center gap-1.5 font-medium text-navy underline underline-offset-4 hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                <span>Quelle ansehen</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
