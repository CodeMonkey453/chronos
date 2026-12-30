import { MotionConfig } from 'framer-motion';
import { ArrowRight, CheckCircle2, CircleAlert, X, XCircle } from 'lucide-react';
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

function buildLessonResult(
  lesson: Lesson,
  evaluationsById: Readonly<Record<string, QuestionEvaluation>>,
): LessonResult {
  const evaluations: QuestionEvaluation[] = [];
  const correctQuestionIds: string[] = [];
  const wrongQuestionIds: string[] = [];
  let earnedXp = 0;

  for (const question of lesson.questions) {
    const entry = evaluationsById[question.id];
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
 * Briefing-Karten, 5 wiederverwendbaren Fragetypen und Abschlussübersicht.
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
  const [questionIndex, setQuestionIndex] = useState(0);
  const [evaluationsById, setEvaluationsById] = useState<
    Record<string, QuestionEvaluation>
  >({});
  const [finalResult, setFinalResult] = useState<LessonResult | null>(null);
  const hasCompletedRef = useRef(false);

  const finishLesson = (
    latestEvaluations: Readonly<Record<string, QuestionEvaluation>>,
  ) => {
    const result = buildLessonResult(lesson, latestEvaluations);
    setFinalResult(result);
    setPhase('summary');
    if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      playUiSfx('complete', hapticsEnabled);
      onComplete(result);
    }
  };

  const handleBriefingComplete = () => {
    if (lesson.questions.length > 0) {
      setPhase('questions');
    } else {
      finishLesson(evaluationsById);
    }
  };

  const currentQuestion = lesson.questions[questionIndex];
  const questionActions = currentQuestion
    ? renderQuestionActions?.(currentQuestion)
    : null;
  const currentEvaluation = currentQuestion
    ? evaluationsById[currentQuestion.id] ?? null
    : null;
  const isLastQuestion = questionIndex >= lesson.questions.length - 1;

  const handleQuestionAnswer = (evaluation: QuestionEvaluation) => {
    setEvaluationsById((prev) => {
      if (prev[evaluation.questionId] !== undefined) {
        return prev;
      }
      playUiSfx(evaluation.isCorrect ? 'correct' : 'wrong', hapticsEnabled);
      return { ...prev, [evaluation.questionId]: evaluation };
    });
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      finishLesson(evaluationsById);
      return;
    }
    setQuestionIndex((prev) =>
      Math.min(lesson.questions.length - 1, prev + 1),
    );
  };

  const summaryResult =
    finalResult ?? buildLessonResult(lesson, evaluationsById);
  const totalQuestions = lesson.questions.length;
  const correctCount = summaryResult.correctQuestionIds.length;
  const quotePercent =
    totalQuestions > 0
      ? Math.round((correctCount / totalQuestions) * 100)
      : 100;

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

        {phase === 'questions' && currentQuestion ? (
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
                    Frage {questionIndex + 1} von {totalQuestions}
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
                    width: `${((questionIndex + 1) / totalQuestions) * 100}%`,
                    backgroundColor: LESSON_VARS.accent,
                  }}
                />
              </div>
            </header>

            <main className="flex-1 px-5 py-4">
              <QuestionRenderer
                question={currentQuestion}
                sources={lesson.sources}
                hapticsEnabled={hapticsEnabled}
                disabled={currentEvaluation !== null}
                showExplanation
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
                  <span>{isLastQuestion ? 'Abschließen' : 'Weiter'}</span>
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
                className="grid grid-cols-3 gap-3 rounded-2xl border p-4 text-center"
                style={{
                  backgroundColor: LESSON_VARS.surface,
                  borderColor: LESSON_VARS.border,
                }}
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
