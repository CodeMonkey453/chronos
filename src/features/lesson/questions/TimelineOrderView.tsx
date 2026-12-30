import { Check, RotateCcw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  QuestionRendererProps,
  TimelineOrderItem,
  TimelineOrderQuestion,
} from '../../../types/index.ts';
import { formatHistoricalYear } from '../../../utils/yearMath.ts';
import { deterministicShuffle } from '../deterministicOrder.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

function getItemYearLabel(item: TimelineOrderItem): string {
  return item.yearLabel ?? formatHistoricalYear(item.year);
}

function TimelineOrderViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<TimelineOrderQuestion>) {
  const initialPool = useMemo(
    () =>
      deterministicShuffle(
        question.items,
        `${question.id}:timeline`,
        (item) => item.id,
        question.correctOrderIds,
      ),
    [question.id, question.items, question.correctOrderIds],
  );

  const itemsById = useMemo(() => {
    const map = new Map<string, TimelineOrderItem>();
    for (const item of question.items) {
      map.set(item.id, item);
    }
    return map;
  }, [question.items]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const isLocked = disabled || submitted;
  const totalSlots = question.correctOrderIds.length;
  const availableItems = initialPool.filter(
    (item) => !selectedIds.includes(item.id),
  );
  const allSlotsFilled = selectedIds.length === totalSlots && totalSlots > 0;
  const isAllCorrect =
    submitted &&
    allSlotsFilled &&
    selectedIds.every((id, index) => id === question.correctOrderIds[index]);

  const handleAddItem = (itemId: string) => {
    if (isLocked || selectedIds.includes(itemId) || selectedIds.length >= totalSlots) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setSelectedIds((prev) => [...prev, itemId]);
  };

  const handleRemoveFromSlot = (slotIndex: number) => {
    if (isLocked || slotIndex >= selectedIds.length) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setSelectedIds((prev) => prev.filter((_, idx) => idx !== slotIndex));
  };

  const handleReset = () => {
    if (isLocked || selectedIds.length === 0) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setSelectedIds([]);
  };

  const handleSubmit = () => {
    if (isLocked || !allSlotsFilled) {
      return;
    }
    const isCorrect = selectedIds.every(
      (id, index) => id === question.correctOrderIds[index],
    );
    const summaryLabels = selectedIds
      .map((id) => itemsById.get(id)?.label)
      .filter((label): label is string => label !== undefined);
    setSubmitted(true);
    onAnswer({
      questionId: question.id,
      isCorrect,
      scoreRatio: isCorrect ? 1 : 0,
      earnedXp: isCorrect ? question.xpReward : 0,
      userSummary: summaryLabels.join(' → '),
    });
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span
            className="font-semibold uppercase tracking-[0.12em]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            Deine Reihenfolge (früheste zuerst)
          </span>
          <span style={{ color: LESSON_VARS.inkMuted }}>
            {selectedIds.length} / {totalSlots}
          </span>
        </div>

        <ol className="space-y-2" aria-label="Chronologische Slots">
          {Array.from({ length: totalSlots }).map((_, slotIndex) => {
            const placedId = selectedIds[slotIndex];
            const placedItem = placedId ? itemsById.get(placedId) : undefined;
            const slotIsCorrect =
              submitted &&
              placedId !== undefined &&
              placedId === question.correctOrderIds[slotIndex];
            const slotIsWrong =
              submitted &&
              placedId !== undefined &&
              placedId !== question.correctOrderIds[slotIndex];

            if (!placedItem) {
              return (
                <li key={`empty-${slotIndex}`}>
                  <div
                    className="flex min-h-12 items-center gap-3 rounded-xl border border-dashed px-4 py-3 text-sm"
                    style={{
                      borderColor: LESSON_VARS.border,
                      backgroundColor: LESSON_VARS.surfaceMuted,
                      color: LESSON_VARS.inkMuted,
                    }}
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium"
                      style={{ borderColor: LESSON_VARS.border }}
                    >
                      {slotIndex + 1}
                    </span>
                    <span>Ereignis antippen …</span>
                  </div>
                </li>
              );
            }

            let bg: string = LESSON_VARS.accentSoft;
            let border: string = LESSON_VARS.accent;
            let ink: string = LESSON_VARS.ink;
            let badgeBg: string = LESSON_VARS.accent;
            let badgeInk: string = LESSON_VARS.accentInk;

            if (slotIsCorrect) {
              bg = FEEDBACK_COLORS.correct.bg;
              border = FEEDBACK_COLORS.correct.border;
              ink = FEEDBACK_COLORS.correct.ink;
              badgeBg = FEEDBACK_COLORS.correct.ink;
              badgeInk = '#ffffff';
            } else if (slotIsWrong) {
              bg = FEEDBACK_COLORS.wrong.bg;
              border = FEEDBACK_COLORS.wrong.border;
              ink = FEEDBACK_COLORS.wrong.ink;
              badgeBg = FEEDBACK_COLORS.wrong.ink;
              badgeInk = '#ffffff';
            }

            return (
              <li key={`slot-${slotIndex}-${placedItem.id}`}>
                <button
                  type="button"
                  disabled={isLocked}
                  onClick={() => handleRemoveFromSlot(slotIndex)}
                  aria-label={`Position ${slotIndex + 1}: ${placedItem.label} entfernen`}
                  className="flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-default"
                  style={{
                    backgroundColor: bg,
                    borderColor: border,
                    color: ink,
                  }}
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: badgeBg,
                      color: badgeInk,
                    }}
                    aria-hidden="true"
                  >
                    {slotIsCorrect ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : slotIsWrong ? (
                      <X className="h-3.5 w-3.5" />
                    ) : (
                      slotIndex + 1
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-[15px] leading-snug">
                    {placedItem.label}
                  </span>
                  {submitted ? (
                    <span className="shrink-0 text-xs font-semibold">
                      {getItemYearLabel(placedItem)}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {!submitted ? (
        <div className="space-y-2">
          <p
            className="text-xs font-semibold uppercase tracking-[0.12em]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            Auswahl
          </p>
          {availableItems.length > 0 ? (
            <div className="space-y-2">
              {availableItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => handleAddItem(item.id)}
                  className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-[15px] leading-snug transition-colors disabled:cursor-default disabled:opacity-50"
                  style={{
                    backgroundColor: LESSON_VARS.surface,
                    borderColor: LESSON_VARS.border,
                    color: LESSON_VARS.ink,
                  }}
                >
                  <span className="min-w-0 flex-1">{item.label}</span>
                  <span
                    className="shrink-0 text-xs font-medium"
                    style={{ color: LESSON_VARS.accent }}
                    aria-hidden="true"
                  >
                    + Setzen
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm" style={{ color: LESSON_VARS.inkMuted }}>
              Alle Ereignisse zugeordnet. Tippe einen Slot an, um ihn wieder zu
              entfernen.
            </p>
          )}
        </div>
      ) : null}

      {submitted && !isAllCorrect ? (
        <div
          className="space-y-2 rounded-xl border p-4"
          style={{
            backgroundColor: LESSON_VARS.surface,
            borderColor: LESSON_VARS.border,
            color: LESSON_VARS.ink,
          }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-[0.12em]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            Korrekte Reihenfolge
          </p>
          <ol className="space-y-1.5 text-sm">
            {question.correctOrderIds.map((id, idx) => {
              const item = itemsById.get(id);
              if (!item) {
                return null;
              }
              return (
                <li
                  key={id}
                  className="flex items-baseline justify-between gap-3"
                >
                  <span>
                    {idx + 1}. {item.label}
                  </span>
                  <span
                    className="shrink-0 text-xs font-medium"
                    style={{ color: LESSON_VARS.inkMuted }}
                  >
                    {getItemYearLabel(item)}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}

      {!submitted ? (
        <div className="flex gap-3">
          <button
            type="button"
            disabled={isLocked || selectedIds.length === 0}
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
            disabled={isLocked || !allSlotsFilled}
            onClick={handleSubmit}
            className="min-h-12 flex-1 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: LESSON_VARS.accent,
              color: LESSON_VARS.accentInk,
            }}
          >
            Prüfen
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function TimelineOrderView(
  props: QuestionRendererProps<TimelineOrderQuestion>,
) {
  return <TimelineOrderViewInner key={props.question.id} {...props} />;
}
