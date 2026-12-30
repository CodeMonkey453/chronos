import { Check, RotateCcw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  CauseEffectQuestion,
  QuestionRendererProps,
} from '../../../types/index.ts';
import { deterministicShuffle } from '../deterministicOrder.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

function findNextPairNumber(usedNumbers: Iterable<number>): number {
  const taken = new Set(usedNumbers);
  let num = 1;
  while (taken.has(num)) {
    num += 1;
  }
  return num;
}

function CauseEffectViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<CauseEffectQuestion>) {
  const shuffledEffects = useMemo(
    () =>
      deterministicShuffle(
        question.pairs,
        `${question.id}:effects`,
        (pair) => pair.id,
        question.pairs.map((pair) => pair.id),
      ),
    [question.id, question.pairs],
  );

  // Ordnet einer Ursachen-ID die gewählte Wirkungs-ID (pair.id) zu.
  const [matchesByCauseId, setMatchesByCauseId] = useState<
    Record<string, string>
  >({});
  const [pairNumbersByCauseId, setPairNumbersByCauseId] = useState<
    Record<string, number>
  >({});
  const [activeCauseId, setActiveCauseId] = useState<string | null>(null);
  const [activeEffectId, setActiveEffectId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isLocked = disabled || submitted;

  const findCauseByEffectId = (effectId: string): string | undefined =>
    Object.keys(matchesByCauseId).find(
      (causeId) => matchesByCauseId[causeId] === effectId,
    );

  const assignPair = (causeId: string, effectId: string) => {
    const nextNumber = findNextPairNumber(Object.values(pairNumbersByCauseId));
    setMatchesByCauseId((prev) => ({ ...prev, [causeId]: effectId }));
    setPairNumbersByCauseId((prev) => ({ ...prev, [causeId]: nextNumber }));
    setActiveCauseId(null);
    setActiveEffectId(null);
  };

  const unpairByCauseId = (causeId: string) => {
    setMatchesByCauseId((prev) => {
      const next = { ...prev };
      delete next[causeId];
      return next;
    });
    setPairNumbersByCauseId((prev) => {
      const next = { ...prev };
      delete next[causeId];
      return next;
    });
  };

  const handleCauseClick = (causeId: string) => {
    if (isLocked) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);

    if (matchesByCauseId[causeId] !== undefined) {
      unpairByCauseId(causeId);
      return;
    }
    if (activeEffectId !== null) {
      assignPair(causeId, activeEffectId);
      return;
    }
    setActiveCauseId((prev) => (prev === causeId ? null : causeId));
  };

  const handleEffectClick = (effectId: string) => {
    if (isLocked) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);

    const pairedCauseId = findCauseByEffectId(effectId);
    if (pairedCauseId !== undefined) {
      unpairByCauseId(pairedCauseId);
      return;
    }
    if (activeCauseId !== null) {
      assignPair(activeCauseId, effectId);
      return;
    }
    setActiveEffectId((prev) => (prev === effectId ? null : effectId));
  };

  const handleReset = () => {
    if (isLocked || Object.keys(matchesByCauseId).length === 0) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setMatchesByCauseId({});
    setPairNumbersByCauseId({});
    setActiveCauseId(null);
    setActiveEffectId(null);
  };

  const assignedCount = Object.keys(matchesByCauseId).length;
  const allAssigned =
    question.pairs.length > 0 && assignedCount === question.pairs.length;
  const isAllCorrect =
    submitted &&
    allAssigned &&
    question.pairs.every((pair) => matchesByCauseId[pair.id] === pair.id);

  const handleSubmit = () => {
    if (isLocked || !allAssigned) {
      return;
    }
    const isCorrect = question.pairs.every(
      (pair) => matchesByCauseId[pair.id] === pair.id,
    );
    const correctCount = question.pairs.filter(
      (pair) => matchesByCauseId[pair.id] === pair.id,
    ).length;
    setSubmitted(true);
    onAnswer({
      questionId: question.id,
      isCorrect,
      scoreRatio: isCorrect ? 1 : 0,
      earnedXp: isCorrect ? question.xpReward : 0,
      userSummary: `${correctCount} von ${question.pairs.length} Paaren korrekt zugeordnet`,
    });
  };

  const getCardStyle = (
    isActive: boolean,
    pairNumber: number | undefined,
    isPairCorrect: boolean | undefined,
  ) => {
    if (submitted && isPairCorrect === true) {
      return {
        bg: FEEDBACK_COLORS.correct.bg,
        border: FEEDBACK_COLORS.correct.border,
        ink: FEEDBACK_COLORS.correct.ink,
        badgeBg: FEEDBACK_COLORS.correct.ink,
        badgeInk: '#ffffff',
      };
    }
    if (submitted && isPairCorrect === false) {
      return {
        bg: FEEDBACK_COLORS.wrong.bg,
        border: FEEDBACK_COLORS.wrong.border,
        ink: FEEDBACK_COLORS.wrong.ink,
        badgeBg: FEEDBACK_COLORS.wrong.ink,
        badgeInk: '#ffffff',
      };
    }
    if (isActive || pairNumber !== undefined) {
      return {
        bg: LESSON_VARS.accentSoft,
        border: LESSON_VARS.accent,
        ink: LESSON_VARS.ink,
        badgeBg: LESSON_VARS.accent,
        badgeInk: LESSON_VARS.accentInk,
      };
    }
    return {
      bg: LESSON_VARS.surface,
      border: LESSON_VARS.border,
      ink: LESSON_VARS.ink,
      badgeBg: LESSON_VARS.surfaceMuted,
      badgeInk: LESSON_VARS.inkMuted,
    };
  };

  return (
    <div className="space-y-5">
      <p className="text-xs leading-relaxed" style={{ color: LESSON_VARS.inkMuted }}>
        Tippe eine Ursache an und anschließend die passende Wirkung. Ein erneutes
        Tippen auf ein Paar löst die Verbindung wieder auf.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <p
            className="text-xs font-semibold uppercase tracking-[0.12em]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            Ursachen
          </p>
          <div className="space-y-2">
            {question.pairs.map((pair) => {
              const matchedEffectId = matchesByCauseId[pair.id];
              const pairNumber = pairNumbersByCauseId[pair.id];
              const isActive = activeCauseId === pair.id;
              const isPairCorrect =
                submitted && matchedEffectId !== undefined
                  ? matchedEffectId === pair.id
                  : undefined;
              const style = getCardStyle(isActive, pairNumber, isPairCorrect);

              return (
                <button
                  key={`cause-${pair.id}`}
                  type="button"
                  disabled={isLocked}
                  aria-pressed={isActive || pairNumber !== undefined}
                  onClick={() => handleCauseClick(pair.id)}
                  className="flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-default"
                  style={{
                    backgroundColor: style.bg,
                    borderColor: style.border,
                    color: style.ink,
                  }}
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums"
                    style={{
                      backgroundColor: style.badgeBg,
                      color: style.badgeInk,
                    }}
                    aria-hidden="true"
                  >
                    {submitted && isPairCorrect === true ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : submitted && isPairCorrect === false ? (
                      <X className="h-3.5 w-3.5" />
                    ) : pairNumber !== undefined ? (
                      pairNumber
                    ) : (
                      '·'
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-[14px] leading-snug">
                    {pair.cause}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p
            className="text-xs font-semibold uppercase tracking-[0.12em]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            Wirkungen
          </p>
          <div className="space-y-2">
            {shuffledEffects.map((pair) => {
              const pairedCauseId = findCauseByEffectId(pair.id);
              const pairNumber =
                pairedCauseId !== undefined
                  ? pairNumbersByCauseId[pairedCauseId]
                  : undefined;
              const isActive = activeEffectId === pair.id;
              const isPairCorrect =
                submitted && pairedCauseId !== undefined
                  ? pairedCauseId === pair.id
                  : undefined;
              const style = getCardStyle(isActive, pairNumber, isPairCorrect);

              return (
                <button
                  key={`effect-${pair.id}`}
                  type="button"
                  disabled={isLocked}
                  aria-pressed={isActive || pairNumber !== undefined}
                  onClick={() => handleEffectClick(pair.id)}
                  className="flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-default"
                  style={{
                    backgroundColor: style.bg,
                    borderColor: style.border,
                    color: style.ink,
                  }}
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums"
                    style={{
                      backgroundColor: style.badgeBg,
                      color: style.badgeInk,
                    }}
                    aria-hidden="true"
                  >
                    {submitted && isPairCorrect === true ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : submitted && isPairCorrect === false ? (
                      <X className="h-3.5 w-3.5" />
                    ) : pairNumber !== undefined ? (
                      pairNumber
                    ) : (
                      '·'
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-[14px] leading-snug">
                    {pair.effect}
                  </span>
                </button>
              );
            })}
          </div>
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
            Richtige Zuordnungen
          </p>
          <ul className="space-y-2 text-[13px] leading-snug">
            {question.pairs.map((pair, idx) => (
              <li key={pair.id}>
                <span className="font-semibold">{idx + 1}. {pair.cause}</span>{' '}
                <span style={{ color: LESSON_VARS.inkMuted }}>→</span>{' '}
                <span>{pair.effect}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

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
            Prüfen ({assignedCount}/{question.pairs.length})
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function CauseEffectView(
  props: QuestionRendererProps<CauseEffectQuestion>,
) {
  return <CauseEffectViewInner key={props.question.id} {...props} />;
}
