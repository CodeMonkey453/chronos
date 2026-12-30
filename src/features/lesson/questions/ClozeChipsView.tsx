import { Check, RotateCcw, X } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import type {
  ClozeChipsQuestion,
  QuestionRendererProps,
} from '../../../types/index.ts';
import { deterministicShuffle } from '../deterministicOrder.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

function ClozeChipsViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<ClozeChipsQuestion>) {
  const shuffledChips = useMemo(
    () =>
      deterministicShuffle(
        question.chips,
        `${question.id}:chips`,
        (chip) => chip.id,
      ),
    [question.id, question.chips],
  );

  const chipTextById = useMemo(() => {
    const map = new Map<string, string>();
    for (const chip of question.chips) {
      map.set(chip.id, chip.text);
    }
    return map;
  }, [question.chips]);

  const [selectedByGapId, setSelectedByGapId] = useState<
    Record<string, string>
  >({});
  const [activeGapId, setActiveGapId] = useState<string | null>(
    () => question.gaps[0]?.id ?? null,
  );
  const [submitted, setSubmitted] = useState(false);

  const isLocked = disabled || submitted;

  const filledCount = question.gaps.filter(
    (gap) => selectedByGapId[gap.id] !== undefined,
  ).length;
  const allFilled =
    question.gaps.length > 0 && filledCount === question.gaps.length;
  const isAllCorrect =
    submitted &&
    allFilled &&
    question.gaps.every(
      (gap) => selectedByGapId[gap.id] === gap.correctChipId,
    );

  const findGapUsingChip = (chipId: string): string | undefined =>
    question.gaps.find((gap) => selectedByGapId[gap.id] === chipId)?.id;

  const handleGapClick = (gapId: string) => {
    if (isLocked) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);

    if (selectedByGapId[gapId] !== undefined) {
      setSelectedByGapId((prev) => {
        const next = { ...prev };
        delete next[gapId];
        return next;
      });
      setActiveGapId(gapId);
      return;
    }

    setActiveGapId(gapId);
  };

  const handleChipClick = (chipId: string) => {
    if (isLocked) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);

    const existingGapId = findGapUsingChip(chipId);
    if (existingGapId !== undefined) {
      setSelectedByGapId((prev) => {
        const next = { ...prev };
        delete next[existingGapId];
        return next;
      });
      setActiveGapId(existingGapId);
      return;
    }

    const targetGapId =
      (activeGapId !== null && selectedByGapId[activeGapId] === undefined
        ? activeGapId
        : undefined) ??
      question.gaps.find((gap) => selectedByGapId[gap.id] === undefined)?.id;

    if (!targetGapId) {
      return;
    }

    const nextMap = { ...selectedByGapId, [targetGapId]: chipId };
    setSelectedByGapId(nextMap);

    const nextEmptyGap = question.gaps.find(
      (gap) => nextMap[gap.id] === undefined,
    );
    setActiveGapId(nextEmptyGap?.id ?? null);
  };

  const handleReset = () => {
    if (isLocked || filledCount === 0) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setSelectedByGapId({});
    setActiveGapId(question.gaps[0]?.id ?? null);
  };

  const handleSubmit = () => {
    if (isLocked || !allFilled) {
      return;
    }
    const isCorrect = question.gaps.every(
      (gap) => selectedByGapId[gap.id] === gap.correctChipId,
    );
    const chosenSummary = question.gaps
      .map((gap) => chipTextById.get(selectedByGapId[gap.id] ?? '') ?? '')
      .filter(Boolean)
      .join(' / ');
    setSubmitted(true);
    onAnswer({
      questionId: question.id,
      isCorrect,
      scoreRatio: isCorrect ? 1 : 0,
      earnedXp: isCorrect ? question.xpReward : 0,
      userSummary: chosenSummary,
    });
  };

  return (
    <div className="space-y-5">
      <p
        className="text-xs leading-relaxed"
        style={{ color: LESSON_VARS.inkMuted }}
      >
        Tippe einen Begriff aus der Wortbank an, um die markierte Lücke zu
        füllen. Ein erneutes Tippen entfernt den Begriff wieder.
      </p>

      <div
        className="rounded-2xl border p-4 text-[15px] leading-[2.1] sm:p-5 sm:text-base"
        style={{
          backgroundColor: LESSON_VARS.surface,
          borderColor: LESSON_VARS.border,
          color: LESSON_VARS.ink,
        }}
      >
        {question.segments.map((segment, index) => {
          const gap = question.gaps[index];
          return (
            <Fragment key={`seg-${index}`}>
              <span>{segment}</span>
              {gap ? (() => {
                const chipId = selectedByGapId[gap.id];
                const chipText =
                  chipId !== undefined ? chipTextById.get(chipId) : undefined;
                const isActive = !isLocked && activeGapId === gap.id;
                const isCorrectGap =
                  submitted && chipId === gap.correctChipId;
                const isWrongGap = submitted && chipId !== gap.correctChipId;

                let bg: string = LESSON_VARS.surfaceMuted;
                let border: string = LESSON_VARS.border;
                let ink: string = LESSON_VARS.inkMuted;

                if (isCorrectGap) {
                  bg = FEEDBACK_COLORS.correct.bg;
                  border = FEEDBACK_COLORS.correct.border;
                  ink = FEEDBACK_COLORS.correct.ink;
                } else if (isWrongGap) {
                  bg = FEEDBACK_COLORS.wrong.bg;
                  border = FEEDBACK_COLORS.wrong.border;
                  ink = FEEDBACK_COLORS.wrong.ink;
                } else if (chipText !== undefined) {
                  bg = LESSON_VARS.accentSoft;
                  border = LESSON_VARS.accent;
                  ink = LESSON_VARS.ink;
                } else if (isActive) {
                  bg = LESSON_VARS.accentSoft;
                  border = LESSON_VARS.accent;
                  ink = LESSON_VARS.accent;
                }

                const gapAriaLabel = chipText
                  ? `Lücke ${index + 1}: ${chipText} entfernen`
                  : `Lücke ${index + 1} auswählen`;

                return (
                  <button
                    type="button"
                    disabled={isLocked}
                    aria-label={gapAriaLabel}
                    aria-pressed={isActive || chipText !== undefined}
                    onClick={() => handleGapClick(gap.id)}
                    className={[
                      'mx-1 inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-xl border px-3 py-1 align-middle text-[14px] font-semibold leading-snug break-words transition-colors disabled:cursor-default',
                      chipText === undefined ? 'min-w-24 justify-center border-dashed' : '',
                    ].join(' ')}
                    style={{
                      backgroundColor: bg,
                      borderColor: border,
                      color: ink,
                    }}
                  >
                    <span className="min-w-0 break-words">
                      {chipText ?? `Lücke ${index + 1}`}
                    </span>
                    {submitted && isCorrectGap ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : submitted && isWrongGap ? (
                      <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : chipText !== undefined && !isLocked ? (
                      <X className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })() : null}
            </Fragment>
          );
        })}
      </div>

      <div className="space-y-2">
        <p
          className="text-xs font-semibold uppercase tracking-[0.12em]"
          style={{ color: LESSON_VARS.inkMuted }}
        >
          Wortbank
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Wortbank"
        >
          {shuffledChips.map((chip) => {
            const isUsed = findGapUsingChip(chip.id) !== undefined;
            return (
              <button
                key={chip.id}
                type="button"
                disabled={isLocked}
                aria-pressed={isUsed}
                onClick={() => handleChipClick(chip.id)}
                className={[
                  'inline-flex min-h-12 max-w-full items-center justify-center rounded-full border px-4 py-2 text-left text-[14px] font-medium leading-snug break-words transition-colors disabled:cursor-default',
                  isUsed ? 'opacity-55' : '',
                ].join(' ')}
                style={{
                  backgroundColor: isUsed
                    ? LESSON_VARS.surfaceMuted
                    : LESSON_VARS.surface,
                  borderColor: isUsed
                    ? LESSON_VARS.accent
                    : LESSON_VARS.border,
                  color: LESSON_VARS.ink,
                }}
              >
                <span className="break-words">{chip.text}</span>
              </button>
            );
          })}
        </div>
      </div>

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
            Richtige Lösung
          </p>
          <ul className="space-y-1.5 text-[14px] leading-snug">
            {question.gaps.map((gap, index) => (
              <li key={gap.id}>
                <span className="font-semibold">Lücke {index + 1}:</span>{' '}
                <span>{chipTextById.get(gap.correctChipId) ?? gap.correctChipId}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {!submitted ? (
        <div className="flex gap-3">
          <button
            type="button"
            disabled={isLocked || filledCount === 0}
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
            disabled={isLocked || !allFilled}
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

export function ClozeChipsView(
  props: QuestionRendererProps<ClozeChipsQuestion>,
) {
  return <ClozeChipsViewInner key={props.question.id} {...props} />;
}
