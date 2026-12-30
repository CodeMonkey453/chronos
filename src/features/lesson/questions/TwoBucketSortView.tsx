import { motion, type PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  QuestionRendererProps,
  TwoBucketSortQuestion,
} from '../../../types/index.ts';
import { deterministicShuffle } from '../deterministicOrder.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

const SWIPE_THRESHOLD = 70;

function TwoBucketSortViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<TwoBucketSortQuestion>) {
  const orderedItems = useMemo(
    () =>
      deterministicShuffle(
        question.items,
        `${question.id}:items`,
        (item) => item.id,
      ),
    [question.id, question.items],
  );

  const [bucketByItemId, setBucketByItemId] = useState<Record<string, string>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);

  const [leftBucket, rightBucket] = question.buckets;
  const isLocked = disabled || submitted;

  const remainingItems = orderedItems.filter(
    (item) => bucketByItemId[item.id] === undefined,
  );
  const activeItem = remainingItems[0] ?? null;
  const assignedCount = orderedItems.length - remainingItems.length;
  const allAssigned = orderedItems.length > 0 && remainingItems.length === 0;

  const bucketLabelById = new Map<string, string>([
    [leftBucket.id, leftBucket.label],
    [rightBucket.id, rightBucket.label],
  ]);

  const assignToBucket = (itemId: string, bucketId: string) => {
    if (isLocked) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setBucketByItemId((prev) => ({ ...prev, [itemId]: bucketId }));
  };

  const unassignItem = (itemId: string) => {
    if (isLocked) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setBucketByItemId((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (isLocked || !activeItem) {
      return;
    }
    if (info.offset.x <= -SWIPE_THRESHOLD) {
      assignToBucket(activeItem.id, leftBucket.id);
    } else if (info.offset.x >= SWIPE_THRESHOLD) {
      assignToBucket(activeItem.id, rightBucket.id);
    }
  };

  const handleReset = () => {
    if (isLocked || assignedCount === 0) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setBucketByItemId({});
  };

  const handleSubmit = () => {
    if (isLocked || !allAssigned) {
      return;
    }
    const correctCount = orderedItems.filter(
      (item) => bucketByItemId[item.id] === item.bucketId,
    ).length;
    const isCorrect = correctCount === orderedItems.length;
    setSubmitted(true);
    onAnswer({
      questionId: question.id,
      isCorrect,
      scoreRatio: isCorrect ? 1 : 0,
      earnedXp: isCorrect ? question.xpReward : 0,
      userSummary: `${correctCount} von ${orderedItems.length} Begriffen richtig zugeordnet`,
    });
  };

  return (
    <div className="space-y-4">
      <p
        className="text-xs leading-relaxed"
        style={{ color: LESSON_VARS.inkMuted }}
      >
        Ordne jede Karte per Tippen oder kurzem Wischen einem der beiden Körbe
        zu. Ein Tipp auf einen einsortierten Eintrag legt ihn zurück.
      </p>

      {activeItem && !submitted ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-medium tabular-nums" style={{ color: LESSON_VARS.inkMuted }}>
            <span>
              Karte {assignedCount + 1} von {orderedItems.length}
            </span>
            <span>{remainingItems.length} offen</span>
          </div>

          <div className="px-1">
            <motion.div
              key={activeItem.id}
              data-testid="two-bucket-active-card"
              drag={isLocked ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.28}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              style={{
                touchAction: 'pan-y',
                backgroundColor: LESSON_VARS.surface,
                borderColor: LESSON_VARS.border,
                color: LESSON_VARS.ink,
              }}
              className="flex min-h-24 items-center justify-center rounded-2xl border px-4 py-5 text-center shadow-[0_2px_10px_rgba(14,21,37,0.06)]"
            >
              <p className="min-w-0 break-words font-serif text-lg font-medium leading-snug sm:text-xl">
                {activeItem.text}
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={isLocked}
              onClick={() => assignToBucket(activeItem.id, leftBucket.id)}
              className="flex min-h-12 w-full min-w-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-center text-[13px] font-semibold leading-snug break-words transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-3.5 sm:text-sm"
              style={{
                backgroundColor: LESSON_VARS.surface,
                borderColor: LESSON_VARS.accent,
                color: LESSON_VARS.ink,
              }}
            >
              <ArrowLeft
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: LESSON_VARS.accent }}
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">{leftBucket.label}</span>
            </button>

            <button
              type="button"
              disabled={isLocked}
              onClick={() => assignToBucket(activeItem.id, rightBucket.id)}
              className="flex min-h-12 w-full min-w-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-center text-[13px] font-semibold leading-snug break-words transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-3.5 sm:text-sm"
              style={{
                backgroundColor: LESSON_VARS.surface,
                borderColor: LESSON_VARS.accent,
                color: LESSON_VARS.ink,
              }}
            >
              <span className="min-w-0 break-words">{rightBucket.label}</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: LESSON_VARS.accent }}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-2.5">
        {question.buckets.map((bucket) => {
          const itemsInBucket = orderedItems.filter(
            (item) => bucketByItemId[item.id] === bucket.id,
          );

          return (
            <section
              key={bucket.id}
              aria-label={`Korb ${bucket.label}`}
              className="min-w-0 space-y-2 rounded-2xl border p-2.5 sm:p-3"
              style={{
                backgroundColor: LESSON_VARS.surfaceMuted,
                borderColor: LESSON_VARS.border,
              }}
            >
              <header className="flex items-start justify-between gap-1.5 border-b pb-1.5" style={{ borderColor: LESSON_VARS.border }}>
                <h3
                  className="min-w-0 break-words hyphens-auto text-[10px] font-semibold uppercase tracking-[0.04em] leading-tight sm:text-[11px] sm:tracking-[0.08em]"
                  lang="de"
                  style={{ color: LESSON_VARS.inkMuted }}
                >
                  {bucket.label}
                </h3>
                <span
                  className="shrink-0 text-[11px] font-semibold tabular-nums"
                  style={{ color: LESSON_VARS.inkMuted }}
                >
                  {itemsInBucket.length}
                </span>
              </header>

              {itemsInBucket.length === 0 ? (
                <p
                  className="py-3 text-center text-xs"
                  style={{ color: LESSON_VARS.inkMuted }}
                >
                  Noch leer
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {itemsInBucket.map((item) => {
                    const isItemCorrect = item.bucketId === bucket.id;
                    let bg: string = LESSON_VARS.surface;
                    let border: string = LESSON_VARS.border;
                    let ink: string = LESSON_VARS.ink;

                    if (submitted && isItemCorrect) {
                      bg = FEEDBACK_COLORS.correct.bg;
                      border = FEEDBACK_COLORS.correct.border;
                      ink = FEEDBACK_COLORS.correct.ink;
                    } else if (submitted && !isItemCorrect) {
                      bg = FEEDBACK_COLORS.wrong.bg;
                      border = FEEDBACK_COLORS.wrong.border;
                      ink = FEEDBACK_COLORS.wrong.ink;
                    }

                    return (
                      <li key={item.id} className="min-w-0">
                        <button
                          type="button"
                          disabled={isLocked}
                          aria-label={
                            submitted
                              ? item.text
                              : `${item.text} aus ${bucket.label} zurücklegen`
                          }
                          onClick={() => unassignItem(item.id)}
                          className="flex min-h-11 w-full min-w-0 flex-col gap-1 rounded-xl border px-2.5 py-2 text-left text-[12.5px] leading-snug break-words transition-colors disabled:cursor-default sm:text-[13px]"
                          style={{
                            backgroundColor: bg,
                            borderColor: border,
                            color: ink,
                          }}
                        >
                          <span className="flex w-full min-w-0 items-start justify-between gap-1.5">
                            <span className="min-w-0 flex-1 break-words font-medium">
                              {item.text}
                            </span>
                            {submitted && isItemCorrect ? (
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : submitted && !isItemCorrect ? (
                              <X className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : null}
                          </span>
                          {submitted && !isItemCorrect ? (
                            <span className="text-[11px] font-medium opacity-90">
                              → {bucketLabelById.get(item.bucketId) ?? item.bucketId}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {!submitted ? (
        <div className="flex gap-3">
          <button
            type="button"
            disabled={isLocked || assignedCount === 0}
            onClick={handleReset}
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: LESSON_VARS.surface,
              borderColor: LESSON_VARS.border,
              color: LESSON_VARS.ink,
            }}
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Zurücksetzen</span>
          </button>

          <button
            type="button"
            disabled={isLocked || !allAssigned}
            onClick={handleSubmit}
            className="min-h-12 flex-1 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: LESSON_VARS.accent,
              color: LESSON_VARS.accentInk,
            }}
          >
            Prüfen ({assignedCount}/{orderedItems.length})
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function TwoBucketSortView(
  props: QuestionRendererProps<TwoBucketSortQuestion>,
) {
  return <TwoBucketSortViewInner key={props.question.id} {...props} />;
}
