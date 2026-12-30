import { MotionConfig } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useRef, useState } from 'react';
import type {
  Question,
  QuestionEvaluation,
  ReviewResult,
  SourceReference,
} from '../../types/index.ts';
import { getTodayLocalDate } from '../../utils/localDate.ts';
import { playUiSfx } from '../audio/index.ts';
import { QuestionRenderer } from './questions/QuestionRenderer.tsx';
import { LESSON_VARS } from './themeTokens.ts';

export interface ReviewSessionItem {
  question: Question;
  lessonTitle: string;
  sources?: readonly SourceReference[];
}

export interface ReviewSessionProps {
  items: ReadonlyArray<ReviewSessionItem>;
  hapticsEnabled: boolean;
  onComplete: (result: ReviewResult) => void;
  onExit: () => void;
}

function buildReviewResult(
  items: ReadonlyArray<ReviewSessionItem>,
  evaluationsById: Readonly<Record<string, QuestionEvaluation>>,
): ReviewResult {
  const results: Array<{ questionId: string; isCorrect: boolean }> = [];
  let earnedXp = 0;

  for (const item of items) {
    const evaluation = evaluationsById[item.question.id];
    if (!evaluation) {
      continue;
    }
    results.push({
      questionId: evaluation.questionId,
      isCorrect: evaluation.isCorrect,
    });
    earnedXp += evaluation.earnedXp;
  }

  return {
    results,
    earnedXp,
    completedAt: new Date().toISOString(),
    completedDate: getTodayLocalDate(),
  };
}

/**
 * Neutrale Wiederholungs-Session („Heute wiederholen“).
 * Nutzt denselben QuestionRenderer ohne Lektions-Theme-Kapselung.
 */
export function ReviewSession({
  items,
  hapticsEnabled,
  onComplete,
  onExit,
}: ReviewSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [evaluationsById, setEvaluationsById] = useState<
    Record<string, QuestionEvaluation>
  >({});
  const [finalResult, setFinalResult] = useState<ReviewResult | null>(null);
  const hasCompletedRef = useRef(false);

  if (items.length === 0) {
    return (
      <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
        <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-between px-5 pt-8">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
              Heute wiederholen
            </p>
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight">
              Alles erledigt
            </h1>
            <p className="text-[15px] leading-relaxed text-ink-muted">
              Für heute stehen keine fälligen Wiederholungsfragen an.
            </p>
          </div>

          <footer
            style={{
              paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
            }}
          >
            <button
              type="button"
              onClick={onExit}
              className="min-h-12 w-full rounded-xl px-5 py-3 text-sm font-semibold"
              style={{
                backgroundColor: LESSON_VARS.accent,
                color: LESSON_VARS.accentInk,
              }}
            >
              Zurück zur Übersicht
            </button>
          </footer>
        </div>
      </div>
    );
  }

  const isSummary = finalResult !== null;
  const currentItem = items[currentIndex];
  const currentEval = currentItem
    ? evaluationsById[currentItem.question.id] ?? null
    : null;
  const isLast = currentIndex >= items.length - 1;

  const handleAnswer = (evaluation: QuestionEvaluation) => {
    setEvaluationsById((prev) => {
      if (prev[evaluation.questionId] !== undefined) {
        return prev;
      }
      playUiSfx(evaluation.isCorrect ? 'correct' : 'wrong', hapticsEnabled);
      return { ...prev, [evaluation.questionId]: evaluation };
    });
  };

  const handleNext = () => {
    if (isLast) {
      const result = buildReviewResult(items, evaluationsById);
      setFinalResult(result);
      if (!hasCompletedRef.current) {
        hasCompletedRef.current = true;
        playUiSfx('complete', hapticsEnabled);
        onComplete(result);
      }
      return;
    }
    setCurrentIndex((prev) => Math.min(items.length - 1, prev + 1));
  };

  if (isSummary) {
    const correctCount = finalResult.results.filter(
      (entry) => entry.isCorrect,
    ).length;

    return (
      <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
        <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pt-8 md:max-w-2xl">
          <main className="flex-1 space-y-6">
            <header className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                Wiederholung abgeschlossen
              </p>
              <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight">
                Erinnerung gefestigt
              </h1>
              <p className="text-[15px] leading-relaxed text-ink-muted">
                Deine Ergebnisse wurden für die nächste Wiederholung vorbereitet.
              </p>
            </header>

            <section
              aria-label="Wiederholungsergebnis"
              className="grid grid-cols-2 gap-3 rounded-2xl border border-hairline bg-surface p-5 text-center"
            >
              <div className="space-y-1">
                <p className="font-serif text-2xl font-semibold tabular-nums text-ink">
                  +{finalResult.earnedXp}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                  XP verdient
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-serif text-2xl font-semibold tabular-nums text-ink">
                  {correctCount}/{finalResult.results.length}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                  Richtig
                </p>
              </div>
            </section>
          </main>

          <footer
            className="pt-6"
            style={{
              paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
            }}
          >
            <button
              type="button"
              onClick={onExit}
              className="min-h-12 w-full rounded-xl px-5 py-3 text-sm font-semibold"
              style={{
                backgroundColor: LESSON_VARS.accent,
                color: LESSON_VARS.accentInk,
              }}
            >
              Zurück zur Übersicht
            </button>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
        <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col md:max-w-2xl">
          <header className="space-y-3 px-5 pt-4 pb-3">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onExit}
                aria-label="Wiederholung schließen"
                className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-hairline bg-surface text-ink transition-opacity hover:opacity-80"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="min-w-0 text-center">
                <p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-bronze">
                  Heute wiederholen
                </p>
                <p className="truncate text-xs font-semibold tabular-nums text-ink">
                  Aufgabe {currentIndex + 1} von {items.length}
                </p>
              </div>

              <div className="min-h-12 w-12" aria-hidden="true" />
            </div>

            <div
              className="h-1 w-full overflow-hidden rounded-full bg-stone-subtle"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full transition-[width] duration-300"
                style={{
                  width: `${((currentIndex + 1) / items.length) * 100}%`,
                  backgroundColor: LESSON_VARS.accent,
                }}
              />
            </div>

            <p className="truncate text-xs text-ink-muted">
              Aus: <span className="font-medium text-ink">{currentItem.lessonTitle}</span>
            </p>
          </header>

          <main className="flex-1 px-5 py-4">
            <QuestionRenderer
              question={currentItem.question}
              sources={currentItem.sources}
              hapticsEnabled={hapticsEnabled}
              disabled={currentEval !== null}
              showExplanation
              onAnswer={handleAnswer}
            />
          </main>

          {currentEval !== null ? (
            <footer
              className="px-5 pt-2"
              style={{
                paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
              }}
            >
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
                style={{
                  backgroundColor: LESSON_VARS.accent,
                  color: LESSON_VARS.accentInk,
                }}
              >
                <span>{isLast ? 'Abschließen' : 'Weiter'}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </footer>
          ) : (
            <div
              style={{
                paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
              }}
            />
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
