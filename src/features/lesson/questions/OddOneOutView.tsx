import { Check, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  OddOneOutQuestion,
  QuestionRendererProps,
} from '../../../types/index.ts';
import { getShuffledChoiceOptions } from '../deterministicOrder.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function OddOneOutViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<OddOneOutQuestion>) {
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
    const isCorrect = selectedId === question.oddOptionId;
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
      {question.categoryHint ? (
        <p
          className="text-xs font-medium uppercase tracking-[0.12em]"
          style={{ color: LESSON_VARS.inkMuted }}
        >
          {question.categoryHint}
        </p>
      ) : null}

      <div
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        role="radiogroup"
        aria-label="Begriffe zur Auswahl"
      >
        {orderedOptions.map((option, index) => {
          const isSelected = selectedId === option.id;
          const isOdd = option.id === question.oddOptionId;
          const showAsOddCorrect = submittedId !== null && isOdd;
          const showAsWrongPick =
            submittedId !== null && submittedId === option.id && !isOdd;
          const isMutedSibling =
            submittedId !== null && !isOdd && submittedId !== option.id;

          let backgroundColor: string = LESSON_VARS.surface;
          let borderColor: string = LESSON_VARS.border;
          let textColor: string = LESSON_VARS.ink;
          let badgeBg: string = LESSON_VARS.surfaceMuted;
          let badgeInk: string = LESSON_VARS.inkMuted;

          if (showAsOddCorrect) {
            backgroundColor = FEEDBACK_COLORS.correct.bg;
            borderColor = FEEDBACK_COLORS.correct.border;
            textColor = FEEDBACK_COLORS.correct.ink;
            badgeBg = FEEDBACK_COLORS.correct.ink;
            badgeInk = '#ffffff';
          } else if (showAsWrongPick) {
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
              className={[
                'flex min-h-14 w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors disabled:cursor-default',
                isMutedSibling ? 'opacity-55' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{
                backgroundColor,
                borderColor,
                color: textColor,
              }}
            >
              <span
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: badgeBg,
                  color: badgeInk,
                }}
                aria-hidden="true"
              >
                {showAsOddCorrect ? (
                  <Check className="h-4 w-4" />
                ) : showAsWrongPick ? (
                  <X className="h-4 w-4" />
                ) : (
                  letter
                )}
              </span>
              <span className="min-w-0 flex-1 space-y-0.5">
                <span className="block break-words text-[15px] font-medium leading-snug">
                  {option.text}
                </span>
                {showAsOddCorrect ? (
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.08em]">
                    Passt nicht dazu
                  </span>
                ) : isMutedSibling ? (
                  <span
                    className="block text-[11px]"
                    style={{ color: LESSON_VARS.inkMuted }}
                  >
                    Gehört zusammen
                  </span>
                ) : null}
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

export function OddOneOutView(
  props: QuestionRendererProps<OddOneOutQuestion>,
) {
  return <OddOneOutViewInner key={props.question.id} {...props} />;
}
