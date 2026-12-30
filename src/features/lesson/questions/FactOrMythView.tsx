import {
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { useState } from 'react';
import type {
  FactOrMythQuestion,
  QuestionRendererProps,
} from '../../../types/index.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

const SWIPE_THRESHOLD_PX = 90;

function FactOrMythViewInner({
  question,
  disabled = false,
  onAnswer,
}: QuestionRendererProps<FactOrMythQuestion>) {
  const [chosenIsFact, setChosenIsFact] = useState<boolean | null>(null);
  const dragX = useMotionValue(0);
  const rotate = useTransform(dragX, [-160, 0, 160], [-2.5, 0, 2.5]);
  const mythHintOpacity = useTransform(dragX, [-110, -24, 0], [1, 0.35, 0]);
  const factHintOpacity = useTransform(dragX, [0, 24, 110], [0, 0.35, 1]);

  const isLocked = disabled || chosenIsFact !== null;

  const commitAnswer = (isFactChoice: boolean) => {
    if (isLocked) {
      return;
    }
    const isCorrect = isFactChoice === question.isFact;
    setChosenIsFact(isFactChoice);
    onAnswer({
      questionId: question.id,
      isCorrect,
      scoreRatio: isCorrect ? 1 : 0,
      earnedXp: isCorrect ? question.xpReward : 0,
      userSummary: isFactChoice ? 'Fakt' : 'Mythos',
    });
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (isLocked) {
      return;
    }
    if (info.offset.x >= SWIPE_THRESHOLD_PX) {
      commitAnswer(true);
    } else if (info.offset.x <= -SWIPE_THRESHOLD_PX) {
      commitAnswer(false);
    }
  };

  const isAnswered = chosenIsFact !== null;
  const isCorrect = isAnswered && chosenIsFact === question.isFact;

  const cardBg = isAnswered
    ? isCorrect
      ? FEEDBACK_COLORS.correct.bg
      : FEEDBACK_COLORS.wrong.bg
    : LESSON_VARS.surface;
  const cardBorder = isAnswered
    ? isCorrect
      ? FEEDBACK_COLORS.correct.border
      : FEEDBACK_COLORS.wrong.border
    : LESSON_VARS.border;

  return (
    <div className="space-y-4">
      <div className="px-5">
        <div className="relative">
          {!isAnswered ? (
            <div
              className="pointer-events-none mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]"
              aria-hidden="true"
            >
              <motion.span
                style={{
                  opacity: mythHintOpacity,
                  color: FEEDBACK_COLORS.wrong.ink,
                }}
              >
                ← Mythos
              </motion.span>
              <motion.span
                style={{
                  opacity: factHintOpacity,
                  color: FEEDBACK_COLORS.correct.ink,
                }}
              >
                Fakt →
              </motion.span>
            </div>
          ) : null}

          <motion.div
            data-testid="fact-or-myth-card"
            drag={isLocked ? false : 'x'}
            dragSnapToOrigin
            dragElastic={0.18}
            dragConstraints={{ left: -160, right: 160 }}
            onDragEnd={handleDragEnd}
            style={{
              touchAction: 'pan-y',
              x: dragX,
              rotate,
              backgroundColor: cardBg,
              borderColor: cardBorder,
              color: LESSON_VARS.ink,
            }}
            className={`rounded-2xl border p-6 shadow-[0_2px_10px_rgba(24,23,21,0.05)] select-none ${
              isLocked ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
            }`}
          >
            <p
              className="text-[11px] font-medium uppercase tracking-[0.14em]"
              style={{ color: LESSON_VARS.inkMuted }}
            >
              Aussage
            </p>
            <p className="mt-3 font-serif text-xl font-medium leading-snug">
              „{question.statement}“
            </p>

            {isAnswered ? (
              <p
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold"
                style={{
                  color: isCorrect
                    ? FEEDBACK_COLORS.correct.ink
                    : FEEDBACK_COLORS.wrong.ink,
                }}
              >
                {isCorrect ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  Deine Wahl: {chosenIsFact ? 'Fakt' : 'Mythos'} · Korrekt:{' '}
                  {question.isFact ? 'Fakt' : 'Mythos'}
                </span>
              </p>
            ) : (
              <p
                className="mt-5 text-xs"
                style={{ color: LESSON_VARS.inkMuted }}
              >
                Nach links wischen für Mythos, nach rechts für Fakt — oder über
                die Schaltflächen wählen.
              </p>
            )}
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={isLocked}
          onClick={() => commitAnswer(false)}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors disabled:cursor-default disabled:opacity-70"
          style={
            isAnswered && chosenIsFact === false
              ? {
                  backgroundColor: isCorrect
                    ? FEEDBACK_COLORS.correct.bg
                    : FEEDBACK_COLORS.wrong.bg,
                  borderColor: isCorrect
                    ? FEEDBACK_COLORS.correct.border
                    : FEEDBACK_COLORS.wrong.border,
                  color: isCorrect
                    ? FEEDBACK_COLORS.correct.ink
                    : FEEDBACK_COLORS.wrong.ink,
                }
              : {
                  backgroundColor: LESSON_VARS.surface,
                  borderColor: LESSON_VARS.border,
                  color: LESSON_VARS.ink,
                }
          }
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Mythos</span>
        </button>

        <button
          type="button"
          disabled={isLocked}
          onClick={() => commitAnswer(true)}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors disabled:cursor-default disabled:opacity-70"
          style={
            isAnswered && chosenIsFact === true
              ? {
                  backgroundColor: isCorrect
                    ? FEEDBACK_COLORS.correct.bg
                    : FEEDBACK_COLORS.wrong.bg,
                  borderColor: isCorrect
                    ? FEEDBACK_COLORS.correct.border
                    : FEEDBACK_COLORS.wrong.border,
                  color: isCorrect
                    ? FEEDBACK_COLORS.correct.ink
                    : FEEDBACK_COLORS.wrong.ink,
                }
              : {
                  backgroundColor: LESSON_VARS.accent,
                  borderColor: LESSON_VARS.accent,
                  color: LESSON_VARS.accentInk,
                }
          }
        >
          <span>Fakt</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function FactOrMythView(
  props: QuestionRendererProps<FactOrMythQuestion>,
) {
  return <FactOrMythViewInner key={props.question.id} {...props} />;
}
