import { Check, Quote, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  QuestionRendererProps,
  QuoteDetectiveQuestion,
} from '../../../types/index.ts';
import { getShuffledChoiceOptions } from '../deterministicOrder.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function QuoteDetectiveViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<QuoteDetectiveQuestion>) {
  const orderedOptions = useMemo(
    () => getShuffledChoiceOptions(question.options, question.id),
    [question.id, question.options],
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const isLocked = disabled || submittedId !== null;

  const handleSelect = (optionId: string) => {
    if (isLocked) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setSelectedId(optionId);
  };

  const handleSubmit = () => {
    if (isLocked || selectedId === null) {
      return;
    }
    const chosenOption = question.options.find((opt) => opt.id === selectedId);
    const isCorrect = selectedId === question.correctOptionId;
    setSubmittedId(selectedId);
    onAnswer({
      questionId: question.id,
      isCorrect,
      scoreRatio: isCorrect ? 1 : 0,
      earnedXp: isCorrect ? question.xpReward : 0,
      userSummary: chosenOption?.text,
    });
  };

  return (
    <div className="space-y-4">
      <figure
        className="rounded-2xl border border-l-[3px] px-5 py-4"
        style={{
          backgroundColor: LESSON_VARS.surfaceMuted,
          borderColor: LESSON_VARS.border,
          borderLeftColor: LESSON_VARS.accent,
        }}
      >
        <div className="mb-2 flex items-center gap-2">
          <Quote
            className="h-4 w-4 shrink-0"
            style={{ color: LESSON_VARS.accent }}
            aria-hidden="true"
          />
          {question.quoteContext ? (
            <figcaption
              className="text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: LESSON_VARS.inkMuted }}
            >
              {question.quoteContext}
            </figcaption>
          ) : null}
        </div>
        <blockquote
          className="break-words font-serif text-[17px] italic leading-relaxed sm:text-lg"
          style={{ color: LESSON_VARS.ink }}
        >
          „{question.quote}“
        </blockquote>
      </figure>

      <div
        className="space-y-2.5"
        role="radiogroup"
        aria-label="Mögliche Zuordnungen"
      >
        {orderedOptions.map((option, index) => {
          const isSelected = selectedId === option.id;
          const isCorrectOption = option.id === question.correctOptionId;
          const showAsCorrect = submittedId !== null && isCorrectOption;
          const showAsWrong =
            submittedId !== null && submittedId === option.id && !isCorrectOption;

          let backgroundColor: string = LESSON_VARS.surface;
          let borderColor: string = LESSON_VARS.border;
          let textColor: string = LESSON_VARS.ink;
          let badgeBg: string = LESSON_VARS.surfaceMuted;
          let badgeInk: string = LESSON_VARS.inkMuted;

          if (showAsCorrect) {
            backgroundColor = FEEDBACK_COLORS.correct.bg;
            borderColor = FEEDBACK_COLORS.correct.border;
            textColor = FEEDBACK_COLORS.correct.ink;
            badgeBg = FEEDBACK_COLORS.correct.ink;
            badgeInk = '#ffffff';
          } else if (showAsWrong) {
            backgroundColor = FEEDBACK_COLORS.wrong.bg;
            borderColor = FEEDBACK_COLORS.wrong.border;
            textColor = FEEDBACK_COLORS.wrong.ink;
            badgeBg = FEEDBACK_COLORS.wrong.ink;
            badgeInk = '#ffffff';
          } else if (isSelected) {
            backgroundColor = LESSON_VARS.accentSoft;
            borderColor = LESSON_VARS.accent;
            badgeBg = LESSON_VARS.accent;
            badgeInk = LESSON_VARS.accentInk;
          }

          const letter = OPTION_LETTERS[index] ?? String(index + 1);

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isLocked}
              onClick={() => handleSelect(option.id)}
              className="flex min-h-12 w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-default"
              style={{
                backgroundColor,
                borderColor,
                color: textColor,
              }}
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: badgeBg,
                  color: badgeInk,
                }}
                aria-hidden="true"
              >
                {showAsCorrect ? (
                  <Check className="h-4 w-4" />
                ) : showAsWrong ? (
                  <X className="h-4 w-4" />
                ) : (
                  letter
                )}
              </span>
              <span className="min-w-0 flex-1 break-words text-[15px] leading-snug">
                {option.text}
              </span>
            </button>
          );
        })}
      </div>

      {submittedId === null ? (
        <button
          type="button"
          onClick={handleSubmit}
          disabled={disabled || selectedId === null}
          className="min-h-12 w-full rounded-xl px-5 py-3 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
          style={{
            backgroundColor: LESSON_VARS.accent,
            color: LESSON_VARS.accentInk,
          }}
        >
          Prüfen
        </button>
      ) : null}
    </div>
  );
}

export function QuoteDetectiveView(
  props: QuestionRendererProps<QuoteDetectiveQuestion>,
) {
  return <QuoteDetectiveViewInner key={props.question.id} {...props} />;
}
