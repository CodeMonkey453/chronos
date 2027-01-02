import { Check, ChevronDown, Share2, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import type { ContentTheme, CountryId } from '../types/index.ts';
import type { FilterOption } from '../data/taxonomy.ts';
import { buildShareUrl, shareOrCopyLink } from '../utils/shareLink.ts';

export interface ContentFilterBarProps {
  countries: readonly FilterOption<CountryId>[];
  themes: readonly FilterOption<ContentTheme>[];
  selectedCountry: CountryId | 'alle';
  selectedTheme: ContentTheme | 'alle';
  onChangeCountry: (country: CountryId | 'alle') => void;
  onChangeTheme: (theme: ContentTheme | 'alle') => void;
  /** Optionaler Hash-Pfad zum Teilen des aktiven Länder-Filters (z. B. `/pfade?land=italien`). */
  shareHashPath?: string;
  shareTitle?: string;
  labelPrefix?: string;
}

/**
 * Ruhige, barrierefreie Filterleiste (Land + optional aufklappbarer Schwerpunkt)
 * im hellen WCAG-AA-Design (min. 12–13 px, min. 44 px Tippflächen).
 */
export function ContentFilterBar({
  countries,
  themes,
  selectedCountry,
  selectedTheme,
  onChangeCountry,
  onChangeTheme,
  shareHashPath,
  shareTitle = 'Chronos – Geschichte lernen',
  labelPrefix = 'Filter',
}: ContentFilterBarProps) {
  const [themesOpen, setThemesOpen] = useState(selectedTheme !== 'alle');
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );

  const hasActiveFilter =
    selectedCountry !== 'alle' || selectedTheme !== 'alle';

  const handleShare = async () => {
    if (!shareHashPath) {
      return;
    }
    const url = buildShareUrl(shareHashPath);
    const result = await shareOrCopyLink({ title: shareTitle, url });
    if (result === 'copied' || result === 'shared') {
      setShareStatus('copied');
      window.setTimeout(() => setShareStatus('idle'), 2600);
    } else if (result === 'failed') {
      setShareStatus('error');
      window.setTimeout(() => setShareStatus('idle'), 3000);
    }
  };

  if (countries.length === 0 && themes.length === 0) {
    return null;
  }

  return (
    <section
      aria-label={`${labelPrefix} nach Land und Schwerpunkt`}
      className="space-y-3 rounded-2xl border border-hairline bg-surface p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink">
          <SlidersHorizontal
            className="h-4 w-4 shrink-0 text-bronze"
            aria-hidden="true"
          />
          <span>Nach Land filtern</span>
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {shareHashPath && selectedCountry !== 'alle' ? (
            <button
              type="button"
              onClick={() => {
                void handleShare();
              }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-gold/50 bg-gold-soft px-3.5 py-2 text-[13px] font-semibold text-navy-deep transition-colors hover:bg-gold/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {shareStatus === 'copied' ? (
                <Check className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
              ) : (
                <Share2 className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
              )}
              <span>
                {shareStatus === 'copied'
                  ? 'Link kopiert'
                  : shareStatus === 'error'
                    ? 'Nicht kopierbar'
                    : 'Filter-Link teilen'}
              </span>
            </button>
          ) : null}

          {hasActiveFilter ? (
            <button
              type="button"
              onClick={() => {
                onChangeCountry('alle');
                onChangeTheme('alle');
              }}
              className="inline-flex min-h-11 items-center px-2.5 text-[13px] font-semibold text-bronze underline underline-offset-4 hover:text-ink"
            >
              Zurücksetzen
            </button>
          ) : null}
        </div>
      </div>

      {/* Zeile 1: Länder-Filter */}
      <div
        role="group"
        aria-label="Länder"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          aria-pressed={selectedCountry === 'alle'}
          onClick={() => onChangeCountry('alle')}
          className={[
            'inline-flex min-h-11 items-center rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
            selectedCountry === 'alle'
              ? 'border-navy bg-navy text-paper'
              : 'border-hairline bg-paper text-ink hover:bg-stone-subtle',
          ].join(' ')}
        >
          Alle Länder
        </button>

        {countries.map((option) => {
          const active = selectedCountry === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChangeCountry(option.id)}
              className={[
                'inline-flex min-h-11 items-center rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                active
                  ? 'border-navy bg-navy text-paper'
                  : 'border-hairline bg-paper text-ink hover:bg-stone-subtle',
              ].join(' ')}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Zeile 2: Kompakt aufklappbarer Schwerpunkt-Filter */}
      {themes.length > 0 ? (
        <div className="border-t border-hairline pt-2.5">
          <button
            type="button"
            aria-expanded={themesOpen}
            onClick={() => setThemesOpen((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-ink-muted transition-colors hover:text-ink"
          >
            <span>
              Schwerpunkt
              {selectedTheme !== 'alle'
                ? `: ${themes.find((t) => t.id === selectedTheme)?.label ?? selectedTheme}`
                : ' wählen'}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${themesOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {themesOpen ? (
            <div
              role="group"
              aria-label="Schwerpunkte"
              className="mt-2 flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={selectedTheme === 'alle'}
                onClick={() => onChangeTheme('alle')}
                className={[
                  'inline-flex min-h-11 items-center rounded-xl border px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                  selectedTheme === 'alle'
                    ? 'border-bronze bg-gold-soft font-semibold text-navy-deep'
                    : 'border-hairline bg-paper text-ink-muted hover:bg-stone-subtle hover:text-ink',
                ].join(' ')}
              >
                Alle
              </button>

              {themes.map((option) => {
                const active = selectedTheme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeTheme(option.id)}
                    className={[
                      'inline-flex min-h-11 items-center rounded-xl border px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                      active
                        ? 'border-bronze bg-gold-soft font-semibold text-navy-deep'
                        : 'border-hairline bg-paper text-ink-muted hover:bg-stone-subtle hover:text-ink',
                    ].join(' ')}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
