import { MotionConfig } from 'framer-motion';
import { ArrowRight, Clock, Flame, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  DailyChallengeResult,
  LocalDateString,
  Question,
  QuestionEvaluation,
  SourceReference,
} from '../../types/index.ts';
import { playUiSfx } from '../audio/index.ts';
import { QuestionRenderer } from '../lesson/index.ts';

const DEFAULT_DURATION_SECONDS = 60;

type SessionPhase = 'intro' | 'active' | 'summary';

export interface DailyChallengePoolItem {
  question: Question;
  lessonTitle: string;
  sources: readonly SourceReference[];
}

export interface DailyChallengeSessionProps {
  pool: readonly DailyChallengePoolItem[];
  today: LocalDateString;
  hapticsEnabled: boolean;
  alreadyCompletedToday: boolean;
  durationSeconds?: number;
  onComplete: (result: DailyChallengeResult) => void;
  onExit: () => void;
}

function hashDateSeed(seed: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function rotatePoolForDate(
  pool: readonly DailyChallengePoolItem[],
  today: LocalDateString,
): readonly DailyChallengePoolItem[] {
  if (pool.length <= 1) {
    return pool.slice();
  }
  const offset = hashDateSeed(today) % pool.length;
  if (offset === 0) {
    return pool.slice();
  }
  return [...pool.slice(offset), ...pool.slice(0, offset)];
}

function normalizeDuration(durationSeconds: number): number {
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return DEFAULT_DURATION_SECONDS;
  }
  return Math.max(1, Math.floor(durationSeconds));
}

function buildDailyChallengeResult(
  evaluationsById: Readonly<Record<string, QuestionEvaluation>>,
  today: LocalDateString,
): DailyChallengeResult {
  const evaluations = Object.values(evaluationsById);
  const correctCount = evaluations.filter((entry) => entry.isCorrect).length;
  const earnedXp = evaluations.reduce(
    (sum, entry) => sum + entry.earnedXp,
    0,
  );

  return {
    date: today,
    correctCount,
    totalAnswered: evaluations.length,
    earnedXp,
    completedAt: new Date().toISOString(),
  };
}

function formatRemainingTime(seconds: number): string {
  return `${Math.max(0, seconds)} s`;
}

/**
 * 60-Sekunden Daily Challenge mit deterministischer Tages-Rotation.
 * Nutzt die gemeinsame QuestionRenderer-Komponente ohne eigene Fragelogik.
 */
export function DailyChallengeSession({
  pool,
  today,
  hapticsEnabled,
  alreadyCompletedToday,
  durationSeconds = DEFAULT_DURATION_SECONDS,
  onComplete,
  onExit,
}: DailyChallengeSessionProps) {
  const safeDuration = normalizeDuration(durationSeconds);
  const orderedPool = useMemo(
    () => rotatePoolForDate(pool, today),
    [pool, today],
  );

  const [phase, setPhase] = useState<SessionPhase>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(safeDuration);
  const [evaluationsById, setEvaluationsById] = useState<
    Record<string, QuestionEvaluation>
  >({});
  const [finalResult, setFinalResult] = useState<DailyChallengeResult | null>(
    null,
  );

  const evaluationsRef = useRef<Record<string, QuestionEvaluation>>({});
  const hasCompletedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finalizeSession = useCallback(() => {
    if (hasCompletedRef.current) {
      return;
    }
    hasCompletedRef.current = true;
    playUiSfx('complete', hapticsEnabled);
    const result = buildDailyChallengeResult(evaluationsRef.current, today);
    setFinalResult(result);
    setPhase('summary');
    onCompleteRef.current(result);
  }, [hapticsEnabled, today]);

  useEffect(() => {
    if (phase !== 'active') {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === 'active' && remainingSeconds === 0) {
      finalizeSession();
    }
  }, [phase, remainingSeconds, finalizeSession]);

  if (orderedPool.length === 0) {
    return (
      <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
        <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-between px-5 pt-8">
          <div className="space-y-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
              Daily Challenge
            </p>
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight">
              Noch keine Fragen verfügbar
            </h1>
            <p className="text-[15px] leading-relaxed text-ink-muted">
              Sobald Lektionen mit Prüfungsfragen geladen sind, kannst du hier
              deine tägliche {safeDuration}-Sekunden-Runde starten.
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
              className="min-h-12 w-full rounded-xl bg-bronze px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              Zurück zum Museum
            </button>
          </footer>
        </div>
      </div>
    );
  }

  const handleStart = () => {
    evaluationsRef.current = {};
    hasCompletedRef.current = false;
    setEvaluationsById({});
    setCurrentIndex(0);
    setFinalResult(null);
    setRemainingSeconds(safeDuration);
    setPhase('active');
  };

  const handleAnswer = (evaluation: QuestionEvaluation) => {
    if (phase !== 'active' || hasCompletedRef.current) {
      return;
    }
    if (Object.hasOwn(evaluationsRef.current, evaluation.questionId)) {
      return;
    }
    const next = {
      ...evaluationsRef.current,
      [evaluation.questionId]: evaluation,
    };
    evaluationsRef.current = next;
    playUiSfx(evaluation.isCorrect ? 'correct' : 'wrong', hapticsEnabled);
    setEvaluationsById(next);
  };

  const isLast = currentIndex >= orderedPool.length - 1;

  const handleNext = () => {
    if (hasCompletedRef.current) {
      return;
    }
    if (isLast) {
      finalizeSession();
      return;
    }
    setCurrentIndex((prev) => Math.min(orderedPool.length - 1, prev + 1));
  };

  if (phase === 'intro') {
    return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
          <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pt-4 md:max-w-2xl">
            <header className="flex items-center justify-between gap-3 pb-4">
              <button
                type="button"
                onClick={onExit}
                aria-label="Daily Challenge schließen"
                className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-hairline bg-surface text-ink transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
                Daily Challenge
              </p>

              <div className="min-h-12 w-12" aria-hidden="true" />
            </header>

            <main className="flex flex-1 flex-col justify-center space-y-6 py-4">
              <div className="space-y-3">
                <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink">
                  {safeDuration}-Sekunden-Runde
                </h1>
                <p className="text-[15px] leading-relaxed text-ink-muted">
                  Beantworte innerhalb von {safeDuration} Sekunden so viele
                  gemischte Fragen aus den Lektionen wie möglich. Die Reihenfolge
                  wechselt jeden Tag automatisch.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-hairline bg-surface p-5 shadow-[0_1px_2px_rgba(24,23,21,0.04)]">
                <div className="flex items-start gap-3">
                  <Flame
                    className="mt-0.5 h-5 w-5 shrink-0 text-bronze"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-semibold text-ink">
                      Zählt für deinen Streak
                    </p>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      Nach Abschluss wird dein Ergebnis dem heutigen Tag
                      gutgeschrieben und sichert deine Lernserie.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-hairline pt-3 text-xs text-ink-muted">
                  <span>Zeitlimit</span>
                  <span className="font-medium tabular-nums text-ink">
                    {safeDuration} Sekunden
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>Fragen im Tagespool</span>
                  <span className="font-medium tabular-nums text-ink">
                    {orderedPool.length}{' '}
                    {orderedPool.length === 1 ? 'Frage' : 'Fragen'}
                  </span>
                </div>
              </div>

              {alreadyCompletedToday ? (
                <p
                  role="status"
                  className="rounded-xl border border-hairline bg-stone-subtle/70 px-4 py-3 text-sm leading-relaxed text-ink-muted"
                >
                  Heute bereits abgeschlossen – du kannst dennoch üben.
                </p>
              ) : null}
            </main>

            <footer
              className="space-y-2.5 pt-4"
              style={{
                paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
              }}
            >
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-bronze px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                <span>Starten</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExit}
                className="min-h-12 w-full rounded-xl border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Zurück
              </button>
            </footer>
          </div>
        </div>
      </MotionConfig>
    );
  }

  if (phase === 'summary' && finalResult !== null) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
          <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pt-8 md:max-w-2xl">
            <main className="flex-1 space-y-6">
              <header className="space-y-2">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
                  Daily Challenge abgeschlossen
                </p>
                <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink">
                  Auswertung
                </h1>
                <p className="text-[15px] leading-relaxed text-ink-muted">
                  Deine heutige Runde wurde gespeichert.
                </p>
              </header>

              <section
                aria-label="Ergebnis der Daily Challenge"
                className="grid grid-cols-3 gap-2 rounded-2xl border border-hairline bg-surface px-3 py-5 text-center shadow-[0_1px_2px_rgba(24,23,21,0.04)] sm:gap-3 sm:px-5"
              >
                <div className="min-w-0 space-y-1">
                  <p className="font-serif text-2xl font-semibold tabular-nums text-ink">
                    {finalResult.correctCount}
                  </p>
                  <p className="break-words text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted sm:text-[11px] sm:tracking-[0.1em]">
                    Treffer
                  </p>
                </div>

                <div className="min-w-0 space-y-1 border-x border-hairline px-2">
                  <p className="font-serif text-2xl font-semibold tabular-nums text-ink">
                    {finalResult.totalAnswered}
                  </p>
                  <p className="break-words text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted sm:text-[11px] sm:tracking-[0.1em]">
                    Beantwortet
                  </p>
                </div>

                <div className="min-w-0 space-y-1">
                  <p className="font-serif text-2xl font-semibold tabular-nums text-ink">
                    +{finalResult.earnedXp}
                  </p>
                  <p className="break-words text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted sm:text-[11px] sm:tracking-[0.1em]">
                    XP verdient
                  </p>
                </div>
              </section>

              <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-stone-subtle/60 p-4">
                <Flame
                  className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium leading-relaxed text-ink">
                  Zählt für deinen Streak
                </p>
              </div>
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
                className="min-h-12 w-full rounded-xl bg-bronze px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Zurück zum Museum
              </button>
            </footer>
          </div>
        </div>
      </MotionConfig>
    );
  }

  const currentItem = orderedPool[currentIndex];
  const currentEval = currentItem
    ? Object.hasOwn(evaluationsById, currentItem.question.id)
      ? evaluationsById[currentItem.question.id]
      : null
    : null;
  const timeProgressPercent = Math.min(
    100,
    Math.max(0, (remainingSeconds / safeDuration) * 100),
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
        <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col md:max-w-2xl">
          <header className="space-y-3 px-5 pt-4 pb-3">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onExit}
                aria-label="Daily Challenge beenden"
                className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface text-ink transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="min-w-0 text-center">
                <p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-bronze">
                  Daily Challenge
                </p>
                <p className="truncate text-xs font-semibold tabular-nums text-ink">
                  Frage {currentIndex + 1} von {orderedPool.length}
                </p>
              </div>

              <div
                aria-label={`Verbleibende Zeit: ${remainingSeconds} Sekunden`}
                className="inline-flex min-h-12 min-w-16 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-hairline bg-surface px-2.5 text-sm font-semibold tabular-nums text-ink"
              >
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-bronze"
                  aria-hidden="true"
                />
                <span>{formatRemainingTime(remainingSeconds)}</span>
              </div>
            </div>

            <div
              className="h-1 w-full overflow-hidden rounded-full bg-stone-subtle"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-bronze transition-[width] duration-300"
                style={{ width: `${timeProgressPercent}%` }}
              />
            </div>

            {currentItem ? (
              <p className="truncate text-xs text-ink-muted">
                Kontext:{' '}
                <span className="font-medium text-ink">
                  {currentItem.lessonTitle}
                </span>
              </p>
            ) : null}
          </header>

          {currentItem ? (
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
          ) : null}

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
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-bronze px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                <span>{isLast ? 'Auswertung ansehen' : 'Nächste Frage'}</span>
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
