import { MotionConfig } from 'framer-motion';
import { ArrowRight, RotateCcw, Trophy, X } from 'lucide-react';
import { useRef, useState } from 'react';
import type {
  PathBossMixResult,
  QuestionEvaluation,
  TopicPath,
} from '../../types/index.ts';
import { getTodayLocalDate } from '../../utils/localDate.ts';
import { playUiSfx } from '../audio/index.ts';
import { QuestionRenderer } from '../lesson/questions/QuestionRenderer.tsx';
import { LESSON_VARS } from '../lesson/themeTokens.ts';
import type { BossMixItem } from './guidedFlow.ts';

export interface PathBossMixSessionProps {
  path: TopicPath;
  items: readonly BossMixItem[];
  hapticsEnabled: boolean;
  onComplete: (result: PathBossMixResult) => void;
  onExit: () => void;
}

interface BossQueueEntry {
  item: BossMixItem;
  isRetry: boolean;
  attemptKey: string;
}

/**
 * Gemischte Abschlussrunde („Kapitel-Boss-Mix“) für jeden Themen-Pfad.
 * Keine neuen Texte — ausschließlich Aufgaben aus den Stationen dieses Pfads.
 */
export function PathBossMixSession({
  path,
  items,
  hapticsEnabled,
  onComplete,
  onExit,
}: PathBossMixSessionProps) {
  const [queue, setQueue] = useState<BossQueueEntry[]>(() =>
    items.map((item) => ({
      item,
      isRetry: false,
      attemptKey: `${item.question.id}:0`,
    })),
  );
  const [index, setIndex] = useState(0);
  const [firstAttempts, setFirstAttempts] = useState<
    Record<string, { item: BossMixItem; evaluation: QuestionEvaluation }>
  >({});
  const [stepEvaluations, setStepEvaluations] = useState<
    Record<string, QuestionEvaluation>
  >({});
  const [finalResult, setFinalResult] = useState<PathBossMixResult | null>(
    null,
  );
  const completedRef = useRef(false);

  const current = queue[index];
  const isLast = index >= queue.length - 1;
  const progressPercent =
    queue.length > 0 ? ((index + 1) / queue.length) * 100 : 100;

  const buildResult = (
    latestFirst: Readonly<
      Record<string, { item: BossMixItem; evaluation: QuestionEvaluation }>
    >,
  ): PathBossMixResult => {
    const results: PathBossMixResult['results'][number][] = [];
    let earnedXp = 0;
    for (const item of items) {
      const entry = latestFirst[item.question.id];
      if (!entry) {
        continue;
      }
      earnedXp += entry.evaluation.earnedXp;
      results.push({
        questionId: item.question.id,
        lessonId: item.lessonId,
        isCorrect: entry.evaluation.isCorrect,
      });
    }
    return {
      pathId: path.id,
      results,
      earnedXp,
      completedAt: new Date().toISOString(),
      completedDate: getTodayLocalDate(),
    };
  };

  const handleAnswer = (evaluation: QuestionEvaluation) => {
    if (!current || stepEvaluations[current.attemptKey] !== undefined) {
      return;
    }
    const effectiveEvaluation: QuestionEvaluation = current.isRetry
      ? { ...evaluation, earnedXp: 0 }
      : evaluation;
    playUiSfx(
      effectiveEvaluation.isCorrect ? 'correct' : 'wrong',
      hapticsEnabled,
    );
    setStepEvaluations((prev) => ({
      ...prev,
      [current.attemptKey]: effectiveEvaluation,
    }));

    if (current.isRetry) {
      return;
    }

    setFirstAttempts((prev) => {
      if (prev[current.item.question.id] !== undefined) {
        return prev;
      }
      return {
        ...prev,
        [current.item.question.id]: {
          item: current.item,
          evaluation: effectiveEvaluation,
        },
      };
    });

    if (!effectiveEvaluation.isCorrect) {
      const retryKey = `${current.item.question.id}:1`;
      setQueue((prev) => {
        if (prev.some((entry) => entry.attemptKey === retryKey)) {
          return prev;
        }
        return [...prev, { item: current.item, isRetry: true, attemptKey: retryKey }];
      });
    }
  };

  const handleNext = () => {
    if (isLast) {
      const result = buildResult(firstAttempts);
      setFinalResult(result);
      if (!completedRef.current) {
        completedRef.current = true;
        playUiSfx('complete', hapticsEnabled);
        onComplete(result);
      }
      return;
    }
    setIndex((prev) => Math.min(queue.length - 1, prev + 1));
  };

  const correctCount = finalResult
    ? finalResult.results.filter((r) => r.isCorrect).length
    : 0;
  const totalCount = items.length;
  const quotePercent =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="lesson-theme-scope min-h-dvh w-full overflow-x-clip"
        data-theme={path.themeId}
        style={{
          backgroundColor: 'var(--lesson-bg)',
          color: 'var(--lesson-ink)',
          touchAction: 'pan-y',
        }}
      >
        {!finalResult && current ? (
          <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col md:max-w-2xl">
            <header className="space-y-3 px-5 pt-4 pb-3">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onExit}
                  aria-label="Boss-Mix schließen"
                  className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: LESSON_VARS.surface,
                    borderColor: LESSON_VARS.border,
                    color: LESSON_VARS.ink,
                  }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="min-w-0 text-center">
                  <p
                    className="truncate text-[11px] font-medium uppercase tracking-[0.12em]"
                    style={{ color: LESSON_VARS.inkMuted }}
                  >
                    Boss-Mix · {path.title}
                  </p>
                  <p className="text-xs font-semibold tabular-nums">
                    {current.isRetry
                      ? 'Wiederholung aus dieser Runde'
                      : `Aufgabe ${index + 1} von ${totalCount} · ${current.item.lessonTitle}`}
                  </p>
                </div>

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

              {current.isRetry ? (
                <div className="flex justify-center">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: LESSON_VARS.accentSoft,
                      borderColor: LESSON_VARS.accent,
                      color: LESSON_VARS.ink,
                    }}
                  >
                    <RotateCcw
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Wiederholung aus dieser Runde · Jetzt nochmal (0 Extra-XP)
                    </span>
                  </span>
                </div>
              ) : null}
            </header>

            <main className="flex-1 px-5 py-4">
              <QuestionRenderer
                key={current.attemptKey}
                question={current.item.question}
                sources={current.item.sources}
                hapticsEnabled={hapticsEnabled}
                disabled={stepEvaluations[current.attemptKey] !== undefined}
                showExplanation
                isRetry={current.isRetry}
                onAnswer={handleAnswer}
              />
            </main>

            {stepEvaluations[current.attemptKey] !== undefined ? (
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
        ) : finalResult ? (
          <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pt-10 md:max-w-2xl">
            <main className="flex-1 space-y-6">
              <header className="space-y-2.5 text-center">
                <span
                  className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: LESSON_VARS.accentSoft,
                    color: LESSON_VARS.accent,
                  }}
                >
                  <Trophy className="h-7 w-7" aria-hidden="true" />
                </span>
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: LESSON_VARS.accent }}
                >
                  Kapitel-Boss-Mix abgeschlossen
                </p>
                <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight">
                  {path.title}
                </h1>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: LESSON_VARS.inkMuted }}
                >
                  Falsche Antworten landen automatisch in deiner
                  1/3/7-Tage-Wiederholung.
                </p>
              </header>

              <section
                aria-label="Ergebnis Boss-Mix"
                className="grid grid-cols-3 divide-x border-t border-b py-5 text-center"
                style={{ borderColor: LESSON_VARS.border }}
              >
                <div className="space-y-1">
                  <p className="font-serif text-2xl font-semibold tabular-nums">
                    +{finalResult.earnedXp}
                  </p>
                  <p
                    className="text-[11px] font-medium uppercase tracking-[0.12em]"
                    style={{ color: LESSON_VARS.inkMuted }}
                  >
                    XP verdient
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-serif text-2xl font-semibold tabular-nums">
                    {correctCount}/{totalCount}
                  </p>
                  <p
                    className="text-[11px] font-medium uppercase tracking-[0.12em]"
                    style={{ color: LESSON_VARS.inkMuted }}
                  >
                    Treffer
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-serif text-2xl font-semibold tabular-nums">
                    {quotePercent}%
                  </p>
                  <p
                    className="text-[11px] font-medium uppercase tracking-[0.12em]"
                    style={{ color: LESSON_VARS.inkMuted }}
                  >
                    Quote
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
                className="min-h-12 w-full rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
                style={{
                  backgroundColor: LESSON_VARS.accent,
                  color: LESSON_VARS.accentInk,
                }}
              >
                Zurück zum Themen-Pfad
              </button>
            </footer>
          </div>
        ) : null}
      </div>
    </MotionConfig>
  );
}
