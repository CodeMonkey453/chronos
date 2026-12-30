import { Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  PairMatchingQuestion,
  QuestionRendererProps,
} from '../../../types/index.ts';
import { deterministicShuffle } from '../deterministicOrder.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

function PairMatchingViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<PairMatchingQuestion>) {
  const leftItems = useMemo(
    () =>
      deterministicShuffle(
        question.pairs,
        `${question.id}:left`,
        (pair) => pair.id,
      ),
    [question.id, question.pairs],
  );

  const rightItems = useMemo(
    () =>
      deterministicShuffle(
        question.pairs,
        `${question.id}:right`,
        (pair) => pair.id,
        leftItems.map((pair) => pair.id),
      ),
    [question.id, question.pairs, leftItems],
  );

  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState<{
    leftId: string;
    rightId: string;
  } | null>(null);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  const isLocked = disabled || completed;
  const matchedSet = new Set(matchedIds);

  const evaluatePair = (leftId: string, rightId: string) => {
    if (leftId === rightId) {
      triggerHaptic('tap', hapticsEnabled);
      setWrongFlash(null);
      setSelectedLeftId(null);
      setSelectedRightId(null);

      const nextMatched = matchedSet.has(leftId)
        ? matchedIds
        : [...matchedIds, leftId];
      setMatchedIds(nextMatched);

      if (nextMatched.length === question.pairs.length && !completed) {
        const isPerfect = mistakeCount === 0;
        setCompleted(true);
        onAnswer({
          questionId: question.id,
          isCorrect: isPerfect,
          scoreRatio: isPerfect ? 1 : 0,
          earnedXp: isPerfect ? question.xpReward : 0,
          userSummary: isPerfect
            ? `Alle ${question.pairs.length} Paare fehlerfrei verbunden`
            : `${question.pairs.length} Paare verbunden (${mistakeCount} Fehlversuch${mistakeCount === 1 ? '' : 'e'})`,
        });
      }
      return;
    }

    triggerHaptic('error', hapticsEnabled);
    setMistakeCount((prev) => prev + 1);
    setWrongFlash({ leftId, rightId });
    setSelectedLeftId(null);
    setSelectedRightId(null);
  };

  const handleLeftClick = (leftId: string) => {
    if (isLocked || matchedSet.has(leftId)) {
      return;
    }
    setWrongFlash(null);
    if (selectedRightId !== null) {
      evaluatePair(leftId, selectedRightId);
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setSelectedLeftId((prev) => (prev === leftId ? null : leftId));
  };

  const handleRightClick = (rightId: string) => {
    if (isLocked || matchedSet.has(rightId)) {
      return;
    }
    setWrongFlash(null);
    if (selectedLeftId !== null) {
      evaluatePair(selectedLeftId, rightId);
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setSelectedRightId((prev) => (prev === rightId ? null : rightId));
  };

  const getTileStyle = (
    isMatched: boolean,
    isWrong: boolean,
    isSelected: boolean,
  ) => {
    if (isMatched) {
      return {
        bg: FEEDBACK_COLORS.correct.bg,
        border: FEEDBACK_COLORS.correct.border,
        ink: FEEDBACK_COLORS.correct.ink,
      };
    }
    if (isWrong) {
      return {
        bg: FEEDBACK_COLORS.wrong.bg,
        border: FEEDBACK_COLORS.wrong.border,
        ink: FEEDBACK_COLORS.wrong.ink,
      };
    }
    if (isSelected) {
      return {
        bg: LESSON_VARS.accentSoft,
        border: LESSON_VARS.accent,
        ink: LESSON_VARS.ink,
      };
    }
    return {
      bg: LESSON_VARS.surface,
      border: LESSON_VARS.border,
      ink: LESSON_VARS.ink,
    };
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p style={{ color: LESSON_VARS.inkMuted }}>
          Tippe je einen Eintrag links und das Gegenstück rechts an.
        </p>
        <p
          className="font-semibold tabular-nums"
          style={{ color: LESSON_VARS.ink }}
        >
          {matchedIds.length} / {question.pairs.length} Paare
          {mistakeCount > 0 ? (
            <span
              className="ml-2 font-medium"
              style={{ color: FEEDBACK_COLORS.wrong.ink }}
            >
              · {mistakeCount} Fehler
            </span>
          ) : null}
        </p>
      </div>

      {wrongFlash !== null ? (
        <p
          role="status"
          aria-live="polite"
          className="rounded-xl border px-3 py-2 text-xs font-medium"
          style={{
            backgroundColor: FEEDBACK_COLORS.wrong.bg,
            borderColor: FEEDBACK_COLORS.wrong.border,
            color: FEEDBACK_COLORS.wrong.ink,
          }}
        >
          Passt nicht zusammen – versuche es erneut.
        </p>
      ) : null}

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <div className="min-w-0 space-y-2">
          <p
            className="truncate text-[11px] font-semibold uppercase tracking-[0.1em]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            {question.leftLabel}
          </p>
          <div className="space-y-2">
            {leftItems.map((pair) => {
              const isMatched = matchedSet.has(pair.id);
              const isWrong = wrongFlash?.leftId === pair.id;
              const isSelected = selectedLeftId === pair.id;
              const style = getTileStyle(isMatched, isWrong, isSelected);

              return (
                <button
                  key={`left-${pair.id}`}
                  type="button"
                  disabled={isLocked || isMatched}
                  aria-pressed={isSelected || isMatched}
                  onClick={() => handleLeftClick(pair.id)}
                  className="flex min-h-14 w-full min-w-0 items-center justify-between gap-2 rounded-xl border px-2.5 py-2.5 text-left text-[13px] font-medium leading-snug break-words transition-colors disabled:cursor-default sm:px-3.5 sm:text-[14px]"
                  style={{
                    backgroundColor: style.bg,
                    borderColor: style.border,
                    color: style.ink,
                  }}
                >
                  <span className="min-w-0 flex-1 break-words">{pair.left}</span>
                  {isMatched ? (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 space-y-2">
          <p
            className="truncate text-[11px] font-semibold uppercase tracking-[0.1em]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            {question.rightLabel}
          </p>
          <div className="space-y-2">
            {rightItems.map((pair) => {
              const isMatched = matchedSet.has(pair.id);
              const isWrong = wrongFlash?.rightId === pair.id;
              const isSelected = selectedRightId === pair.id;
              const style = getTileStyle(isMatched, isWrong, isSelected);

              return (
                <button
                  key={`right-${pair.id}`}
                  type="button"
                  disabled={isLocked || isMatched}
                  aria-pressed={isSelected || isMatched}
                  onClick={() => handleRightClick(pair.id)}
                  className="flex min-h-14 w-full min-w-0 items-center justify-between gap-2 rounded-xl border px-2.5 py-2.5 text-left text-[13px] font-medium leading-snug break-words transition-colors disabled:cursor-default sm:px-3.5 sm:text-[14px]"
                  style={{
                    backgroundColor: style.bg,
                    borderColor: style.border,
                    color: style.ink,
                  }}
                >
                  <span className="min-w-0 flex-1 break-words">{pair.right}</span>
                  {isMatched ? (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PairMatchingView(
  props: QuestionRendererProps<PairMatchingQuestion>,
) {
  return <PairMatchingViewInner key={props.question.id} {...props} />;
}
