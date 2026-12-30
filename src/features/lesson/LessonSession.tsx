import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';
import type {
  BriefingCard,
  Lesson,
  LessonResult,
  Question,
  QuestionEvaluation,
} from '../../types/index.ts';
import { getTodayLocalDate } from '../../utils/localDate.ts';
import { playUiSfx } from '../audio/index.ts';
import { BriefingDeck } from './BriefingDeck.tsx';
import { SourceList } from './editorialMeta.tsx';
import { QuestionRenderer } from './questions/QuestionRenderer.tsx';
import { FEEDBACK_COLORS, LESSON_VARS } from './themeTokens.ts';

export interface LessonSessionProps {
  lesson: Lesson;
  hapticsEnabled: boolean;
  onComplete: (result: LessonResult) => void;
  onExit: () => void;
  renderBriefingAudio?: (card: BriefingCard) => ReactNode;
  renderBriefingActions?: (card: BriefingCard) => ReactNode;
  renderQuestionActions?: (question: Question) => ReactNode;
}

type LessonPhase = 'briefing' | 'questions' | 'summary';

interface SessionQueueEntry {
  question: Question;
  isRetry: boolean;
  attemptKey: string;
}

function buildLessonResult(
  lesson: Lesson,
  firstAttemptEvaluationsById: Readonly<Record<string, QuestionEvaluation>>,
): LessonResult {
  const evaluations: QuestionEvaluation[] = [];
  const correctQuestionIds: string[] = [];
  const wrongQuestionIds: string[] = [];
  let earnedXp = 0;

  for (const question of lesson.questions) {
    const entry = firstAttemptEvaluationsById[question.id];
    if (!entry) {
      continue;
    }
    evaluations.push(entry);
    earnedXp += entry.earnedXp;
    if (entry.isCorrect) {
      correctQuestionIds.push(entry.questionId);
    } else {
      wrongQuestionIds.push(entry.questionId);
    }
  }

  return {
    lessonId: lesson.id,
    civilizationId: lesson.civilizationId,
    correctQuestionIds,
    wrongQuestionIds,
    evaluations,
    earnedXp,
    completedAt: new Date().toISOString(),
    completedDate: getTodayLocalDate(),
  };
}

/**
 * Vollständiger, thematisch gekapselter Lektions-Container mit
 * Briefing-Karten, 11 wiederverwendbaren Fragetypen, einmaligem In-Session-Retry
 * (ohne Extra-XP; Erstfehler bleiben in LessonResult.wrongQuestionIds) und Abschlussübersicht.
 */
export function LessonSession({
  lesson,
  hapticsEnabled,
  onComplete,
  onExit,
  renderBriefingAudio,
  renderBriefingActions,
  renderQuestionActions,
}: LessonSessionProps) {
  const initialPhase: LessonPhase =
    lesson.briefingCards.length > 0
      ? 'briefing'
      : lesson.questions.length > 0
        ? 'questions'
        : 'summary';

  const [phase, setPhase] = useState<LessonPhase>(initialPhase);
  const [queue, setQueue] = useState<SessionQueueEntry[]>(() =>
    lesson.questions.map((question) => ({
      question,
      isRetry: false,
      attemptKey: `${question.id}:0`,
    })),
  );
  const [queueIndex, setQueueIndex] = useState(0);
  const [firstAttemptEvaluationsById, setFirstAttemptEvaluationsById] =
    useState<Record<string, QuestionEvaluation>>({});
  const [stepEvaluationsByKey, setStepEvaluationsByKey] = useState<
    Record<string, QuestionEvaluation>
  >({});
  const [retryCorrectById, setRetryCorrectById] = useState<
    Record<string, boolean>
  >({});
  const [finalResult, setFinalResult] = useState<LessonResult | null>(null);
  const hasCompletedRef = useRef(false);

  const finishLesson = (
    latestFirstAttempts: Readonly<Record<string, QuestionEvaluation>>,
  ) => {
    const result = buildLessonResult(lesson, latestFirstAttempts);
    setFinalResult(result);
    setPhase('summary');
    if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      playUiSfx('complete', hapticsEnabled);
      onComplete(result);
    }
  };

  const handleBriefingComplete = () => {
    if (queue.length > 0) {
      setPhase('questions');
    } else {
      finishLesson(firstAttemptEvaluationsById);
    }
  };

  const currentEntry = queue[queueIndex];
  const currentQuestion = currentEntry?.question;
  const questionActions = currentQuestion
    ? renderQuestionActions?.(currentQuestion)
    : null;
  const currentEvaluation = currentEntry
    ? (stepEvaluationsByKey[currentEntry.attemptKey] ?? null)
    : null;
  const isLastEntry = queueIndex >= queue.length - 1;

  const handleQuestionAnswer = (evaluation: QuestionEvaluation) => {
    if (!currentEntry) {
      return;
    }
    const { attemptKey, isRetry, question } = currentEntry;
    if (stepEvaluationsByKey[attemptKey] !== undefined) {
      return;
    }

    const effectiveEvaluation: QuestionEvaluation = isRetry
      ? { ...evaluation, earnedXp: 0 }
      : evaluation;

    playUiSfx(effectiveEvaluation.isCorrect ? 'correct' : 'wrong', hapticsEnabled);
    setStepEvaluationsByKey((prev) => ({
      ...prev,
      [attemptKey]: effectiveEvaluation,
    }));

    if (isRetry) {
      if (effectiveEvaluation.isCorrect) {
        setRetryCorrectById((prev) => ({ ...prev, [question.id]: true }));
      }
      return;
    }

    setFirstAttemptEvaluationsById((prev) => {
      if (prev[question.id] !== undefined) {
        return prev;
      }
      return { ...prev, [question.id]: effectiveEvaluation };
    });

    if (!effectiveEvaluation.isCorrect) {
      const retryKey = `${question.id}:1`;
      setQueue((prev) => {
        if (prev.some((item) => item.attemptKey === retryKey)) {
          return prev;
        }
        return [
          ...prev,
          { question, isRetry: true, attemptKey: retryKey },
        ];
      });
    }
  };

  const handleNextQuestion = () => {
    if (isLastEntry) {
      finishLesson(firstAttemptEvaluationsById);
      return;
    }
    setQueueIndex((prev) => Math.min(queue.length - 1, prev + 1));
  };

  const summaryResult =
    finalResult ?? buildLessonResult(lesson, firstAttemptEvaluationsById);
  const totalQuestions = lesson.questions.length;
  const retryEntries = queue.filter((item) => item.isRetry);
  const retryPosition =
    currentEntry?.isRetry === true
      ? queueIndex - totalQuestions + 1
      : 0;
  const correctCount = summaryResult.correctQuestionIds.length;
  const quotePercent =
    totalQuestions > 0
      ? Math.round((correctCount / totalQuestions) * 100)
      : 100;
  const progressPercent =
    queue.length > 0 ? ((queueIndex + 1) / queue.length) * 100 : 100;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="lesson-theme-scope min-h-dvh w-full overflow-x-clip"
        data-theme={lesson.themeId}
        style={{
          backgroundColor: 'var(--lesson-bg)',
          color: 'var(--lesson-ink)',
        }}
      >
        {phase === 'briefing' ? (
          <BriefingDeck
            cards={lesson.briefingCards}
            sources={lesson.sources}
            onComplete={handleBriefingComplete}
            onExit={onExit}
            renderCardAudio={renderBriefingAudio}
            renderCardActions={renderBriefingActions}
          />
        ) : null}

        {phase === 'questions' && currentEntry && currentQuestion ? (
          <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col md:max-w-2xl">
            <header className="space-y-3 px-5 pt-4 pb-3">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onExit}
                  aria-label="Lektion schließen"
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
                    {lesson.title}
                  </p>
                  <p
                    className="text-xs font-semibold tabular-nums"
                    style={{ color: LESSON_VARS.ink }}
                  >
                    {currentEntry.isRetry
                      ? `Wiederholung · ${retryPosition} von ${retryEntries.length}`
                      : `Frage ${queueIndex + 1} von ${totalQuestions}`}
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

              {currentEntry.isRetry ? (
                <div className="flex justify-center">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: LESSON_VARS.accentSoft,
                      borderColor: LESSON_VARS.accent,
                      color: LESSON_VARS.ink,
                    }}
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Wiederholung aus dieser Runde · Jetzt nochmal (0 Extra-XP)</span>
                  </span>
                </div>
              ) : null}
            </header>

            <main className="flex-1 px-5 py-4">
              <QuestionRenderer
                key={currentEntry.attemptKey}
                question={currentQuestion}
                sources={lesson.sources}
                hapticsEnabled={hapticsEnabled}
                disabled={currentEvaluation !== null}
                showExplanation
                isRetry={currentEntry.isRetry}
                onAnswer={handleQuestionAnswer}
              />
              {questionActions ? (
                <div className="mt-4">{questionActions}</div>
              ) : null}
            </main>

            {currentEvaluation !== null ? (
              <footer
                className="px-5 pt-2"
                style={{
                  paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
                }}
              >
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: LESSON_VARS.accent,
                    color: LESSON_VARS.accentInk,
                  }}
                >
                  <span>{isLastEntry ? 'Abschließen' : 'Weiter'}</span>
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
        ) : null}

        {phase === 'summary' ? (
          <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pt-8 md:max-w-2xl">
            <main className="flex-1 space-y-6">
              <header className="space-y-2">
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: LESSON_VARS.accent }}
                >
                  Lektion abgeschlossen
                </p>
                <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight">
                  {lesson.title}
                </h1>
                <p
                  className="text-[15px] leading-relaxed"
                  style={{ color: LESSON_VARS.inkMuted }}
                >
                  {lesson.subtitle}
                </p>
              </header>

              <section
                aria-label="Lektionsergebnis"
                className="grid grid-cols-3 divide-x border-t border-b py-5 text-center"
                style={{ borderColor: LESSON_VARS.border }}
              >
                <div className="space-y-1">
                  <p
                    className="font-serif text-2xl font-semibold tabular-nums"
                    style={{ color: LESSON_VARS.ink }}
                  >
                    +{summaryResult.earnedXp}
                  </p>
                  <p
                    className="text-[11px] font-medium uppercase tracking-[0.12em]"
                    style={{ color: LESSON_VARS.inkMuted }}
                  >
                    XP verdient
                  </p>
                </div>

                <div className="space-y-1">
                  <p
                    className="font-serif text-2xl font-semibold tabular-nums"
                    style={{ color: LESSON_VARS.ink }}
                  >
                    {correctCount}/{totalQuestions}
                  </p>
                  <p
                    className="text-[11px] font-medium uppercase tracking-[0.12em]"
                    style={{ color: LESSON_VARS.inkMuted }}
                  >
                    Treffer
                  </p>
                </div>

                <div className="space-y-1">
                  <p
                    className="font-serif text-2xl font-semibold tabular-nums"
                    style={{ color: LESSON_VARS.ink }}
                  >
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

              {summaryResult.evaluations.length > 0 ? (
                <section
                  className="space-y-3 rounded-2xl border p-5"
                  style={{
                    backgroundColor: LESSON_VARS.surface,
                    borderColor: LESSON_VARS.border,
                  }}
                >
                  <h2 className="font-serif text-lg font-semibold">
                    Auswertung im Überblick
                  </h2>
                  <ul className="space-y-2.5">
                    {summaryResult.evaluations.map((entry) => {
                      const question = lesson.questions.find(
                        (q) => q.id === entry.questionId,
                      );
                      const isPartial =
                        entry.isCorrect && entry.scoreRatio === 0.5;
                      const solvedOnRetry =
                        !entry.isCorrect &&
                        retryCorrectById[entry.questionId] === true;
                      const color = isPartial
                        ? FEEDBACK_COLORS.partial.ink
                        : entry.isCorrect
                          ? FEEDBACK_COLORS.correct.ink
                          : FEEDBACK_COLORS.wrong.ink;

                      return (
                        <li
                          key={entry.questionId}
                          className="flex items-start gap-2.5 border-b pb-2.5 text-[13px] last:border-b-0 last:pb-0"
                          style={{ borderColor: LESSON_VARS.border }}
                        >
                          {isPartial ? (
                            <CircleAlert
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color }}
                              aria-hidden="true"
                            />
                          ) : entry.isCorrect ? (
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color }}
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color }}
                              aria-hidden="true"
                            />
                          )}
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="leading-snug font-medium">
                              {question?.prompt ?? entry.questionId}
                            </p>
                            <p
                              className="text-xs tabular-nums"
                              style={{ color: LESSON_VARS.inkMuted }}
                            >
                              {isPartial
                                ? `Teilpunkte · +${entry.earnedXp} XP`
                                : entry.isCorrect
                                  ? `Richtig · +${entry.earnedXp} XP`
                                  : solvedOnRetry
                                    ? 'Im zweiten Versuch gelöst · zur Wiederholung vorgemerkt'
                                    : 'Zur Wiederholung vorgemerkt'}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ) : null}

              <SourceList
                sources={lesson.sources}
                title="Quellen dieser Lektion"
              />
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
                Zurück zur Übersicht
              </button>
            </footer>
          </div>
        ) : null}
      </div>
    </MotionConfig>
  );
}
