import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { BriefingCard, SourceReference } from '../../types/index.ts';
import { LanguagePhraseList } from '../paths/LanguagePhraseList.tsx';
import { SourceBadges, UncertaintyNote } from './editorialMeta.tsx';
import { LESSON_VARS } from './themeTokens.ts';

export interface BriefingDeckProps {
  cards: readonly BriefingCard[];
  sources: readonly SourceReference[];
  onComplete: () => void;
  onExit?: () => void;
  renderCardAudio?: (card: BriefingCard) => ReactNode;
  renderCardActions?: (card: BriefingCard) => ReactNode;
}

const SWIPE_THRESHOLD_PX = 75;

/**
 * Wischbares redaktionelles Briefing-Kartendeck mit expliziten
 * Navigationsbuttons und Schutz vor der Android-Zurück-Wischgeste.
 */
export function BriefingDeck({
  cards,
  sources,
  onComplete,
  onExit,
  renderCardAudio,
  renderCardActions,
}: BriefingDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (cards.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-5 py-8">
        <p
          className="text-sm leading-relaxed"
          style={{ color: LESSON_VARS.inkMuted }}
        >
          Für diese Lektion liegen keine Einführungskarten vor.
        </p>
        <button
          type="button"
          onClick={onComplete}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          style={{
            backgroundColor: LESSON_VARS.accent,
            color: LESSON_VARS.accentInk,
          }}
        >
          <span>Zu den Fragen</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const safeIndex = Math.min(Math.max(0, currentIndex), cards.length - 1);
  const currentCard = cards[safeIndex];
  const cardAudio = renderCardAudio?.(currentCard);
  const cardActions = renderCardActions?.(currentCard);
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === cards.length - 1;
  const progressPercent = ((safeIndex + 1) / cards.length) * 100;

  const goPrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    if (isLast) {
      onComplete();
      return;
    }
    setCurrentIndex((prev) => Math.min(cards.length - 1, prev + 1));
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x <= -SWIPE_THRESHOLD_PX && !isLast) {
      setCurrentIndex((prev) => Math.min(cards.length - 1, prev + 1));
    } else if (info.offset.x >= SWIPE_THRESHOLD_PX && !isFirst) {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col overflow-x-clip md:max-w-2xl">
      <header className="space-y-3 px-5 pt-4 pb-3">
        <div className="flex items-center justify-between gap-3">
          {onExit ? (
            <button
              type="button"
              onClick={onExit}
              aria-label="Lektion schließen"
              className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border transition-opacity hover:opacity-80"
              style={{
                backgroundColor: LESSON_VARS.surface,
                borderColor: LESSON_VARS.border,
                color: LESSON_VARS.ink,
              }}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <div className="min-h-12 w-12" aria-hidden="true" />
          )}

          <p
            className="text-xs font-semibold uppercase tracking-[0.14em] tabular-nums"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            Karte {safeIndex + 1} von {cards.length}
          </p>

          <div className="min-h-12 w-12" aria-hidden="true" />
        </div>

        <div
          className="h-1 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: LESSON_VARS.surfaceMuted }}
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full transition-[width] duration-300"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: LESSON_VARS.accent,
            }}
          />
        </div>
      </header>

      <main className="flex flex-1 flex-col justify-center px-5 py-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={currentCard.id}
            data-testid="briefing-card"
            drag="x"
            dragSnapToOrigin
            dragElastic={0.16}
            dragConstraints={{ left: -140, right: 140 }}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{
              touchAction: 'pan-y',
              backgroundColor: LESSON_VARS.surface,
              borderColor: LESSON_VARS.border,
              color: LESSON_VARS.ink,
            }}
            className="space-y-5 rounded-2xl border p-6 shadow-[0_2px_12px_rgba(24,23,21,0.05)] sm:p-8"
          >
            <div className="space-y-2">
              {currentCard.yearLabel ? (
                <p
                  className="inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{
                    backgroundColor: LESSON_VARS.accentSoft,
                    color: LESSON_VARS.accent,
                  }}
                >
                  {currentCard.yearLabel}
                </p>
              ) : null}

              <h2 className="font-serif text-2xl font-semibold leading-snug tracking-tight sm:text-[28px]">
                {currentCard.title}
              </h2>
            </div>

            {cardAudio ? cardAudio : null}

            <p
              className="text-[15px] leading-[1.7]"
              style={{ color: LESSON_VARS.ink }}
            >
              {currentCard.body}
            </p>

            {currentCard.keyTakeaway ? (
              <div
                className="rounded-r-xl border-l-2 py-2.5 pr-3 pl-4"
                style={{
                  borderColor: LESSON_VARS.accent,
                  backgroundColor: LESSON_VARS.surfaceMuted,
                }}
              >
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.12em]"
                  style={{ color: LESSON_VARS.accent }}
                >
                  Merksatz
                </p>
                <p
                  className="mt-1 text-[14px] leading-relaxed font-medium"
                  style={{ color: LESSON_VARS.ink }}
                >
                  {currentCard.keyTakeaway}
                </p>
              </div>
            ) : null}

            {currentCard.phrases && currentCard.phrases.length > 0 ? (
              <LanguagePhraseList phrases={currentCard.phrases} />
            ) : null}

            {currentCard.uncertainty ? (
              <UncertaintyNote uncertainty={currentCard.uncertainty} />
            ) : null}

            <SourceBadges
              sourceIds={currentCard.sourceIds}
              sources={sources}
              label="Quellen"
            />

            {cardActions ? cardActions : null}
          </motion.article>
        </AnimatePresence>
      </main>

      <footer
        className="space-y-3 px-5 pt-2"
        style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      >
        <div
          className="flex items-center justify-center gap-1.5"
          aria-hidden="true"
        >
          {cards.map((card, index) => (
            <span
              key={card.id}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: index === safeIndex ? '20px' : '6px',
                backgroundColor:
                  index === safeIndex ? LESSON_VARS.accent : LESSON_VARS.border,
              }}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            disabled={isFirst}
            onClick={goPrev}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: LESSON_VARS.surface,
              borderColor: LESSON_VARS.border,
              color: LESSON_VARS.ink,
            }}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Zurück</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
            style={{
              backgroundColor: LESSON_VARS.accent,
              color: LESSON_VARS.accentInk,
            }}
          >
            <span>{isLast ? 'Zu den Fragen' : 'Weiter'}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
}
