import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleAlert,
  Landmark,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';
import { getImageFrameSpec } from '../../styles/imageFraming.ts';
import type {
  Artifact,
  BriefingCard,
  Lesson,
  LessonResult,
  PathStation,
  Question,
  QuestionEvaluation,
  TopicPath,
} from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { getTodayLocalDate } from '../../utils/localDate.ts';
import { playUiSfx } from '../audio/index.ts';
import { SourceBadges, SourceList, UncertaintyNote } from '../lesson/editorialMeta.tsx';
import { QuestionRenderer } from '../lesson/questions/QuestionRenderer.tsx';
import { FEEDBACK_COLORS, LESSON_VARS } from '../lesson/themeTokens.ts';
import { DilemmaSceneCard } from './DilemmaSceneCard.tsx';
import { LanguagePhraseList } from './LanguagePhraseList.tsx';
import { buildGuidedBeats, type GuidedBeat } from './guidedFlow.ts';

export interface GuidedLessonSessionProps {
  path: TopicPath;
  station: PathStation;
  stationNumber: number;
  lesson: Lesson;
  rewardArtifacts: readonly Artifact[];
  nextStationLesson?: { lessonId: string; title: string };
  hapticsEnabled: boolean;
  onCompleteLesson: (result: LessonResult) => void;
  onCompleteDilemma: (dilemmaId: string) => void;
  onExitToPath: () => void;
  onOpenNextStation?: (lessonId: string) => void;
  onOpenBossMix: () => void;
  onOpenCompactOverview: (lessonId: string) => void;
  onOpenMuseum: () => void;
  renderImpulseAudio?: (card: BriefingCard) => ReactNode;
  renderImpulseActions?: (card: BriefingCard) => ReactNode;
  renderQuestionActions?: (question: Question) => ReactNode;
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
 * Universelle „Duolingo-Schach“-Station: läuft automatisch auf JEDER Lektion
 * im Wechsel „1 kurzer Impuls → sofort 1–2 schnelle Aufgaben“ + optionaler
 * Entscheidungsszene, In-Session-Retry (0 Extra-XP) & Artefakt-/Alltagsfakt-Abschluss.
 */
export function GuidedLessonSession({
  path,
  station,
  stationNumber,
  lesson,
  rewardArtifacts,
  nextStationLesson,
  hapticsEnabled,
  onCompleteLesson,
  onCompleteDilemma,
  onExitToPath,
  onOpenNextStation,
  onOpenBossMix,
  onOpenCompactOverview,
  onOpenMuseum,
  renderImpulseAudio,
  renderImpulseActions,
  renderQuestionActions,
}: GuidedLessonSessionProps) {
  const [beats, setBeats] = useState<GuidedBeat[]>(() =>
    buildGuidedBeats(lesson, station.dilemma),
  );
  const [beatIndex, setBeatIndex] = useState(0);
  const [finished, setFinished] = useState(false);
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

  const currentBeat = beats[beatIndex];
  const isLastBeat = beatIndex >= beats.length - 1;
  const progressPercent =
    beats.length > 0 ? ((beatIndex + 1) / beats.length) * 100 : 100;

  const finishStation = (
    latestFirstAttempts: Readonly<Record<string, QuestionEvaluation>>,
  ) => {
    const result = buildLessonResult(lesson, latestFirstAttempts);
    setFinalResult(result);
    setFinished(true);
    if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      playUiSfx('complete', hapticsEnabled);
      onCompleteLesson(result);
    }
  };

  const advance = () => {
    if (isLastBeat) {
      finishStation(firstAttemptEvaluationsById);
      return;
    }
    setBeatIndex((prev) => Math.min(beats.length - 1, prev + 1));
  };

  const handleQuestionAnswer = (
    beat: Extract<GuidedBeat, { kind: 'question' }>,
    evaluation: QuestionEvaluation,
  ) => {
    if (stepEvaluationsByKey[beat.beatKey] !== undefined) {
      return;
    }
    const effectiveEvaluation: QuestionEvaluation = beat.isRetry
      ? { ...evaluation, earnedXp: 0 }
      : evaluation;

    playUiSfx(
      effectiveEvaluation.isCorrect ? 'correct' : 'wrong',
      hapticsEnabled,
    );
    setStepEvaluationsByKey((prev) => ({
      ...prev,
      [beat.beatKey]: effectiveEvaluation,
    }));

    if (beat.isRetry) {
      if (effectiveEvaluation.isCorrect) {
        setRetryCorrectById((prev) => ({
          ...prev,
          [beat.question.id]: true,
        }));
      }
      return;
    }

    setFirstAttemptEvaluationsById((prev) => {
      if (prev[beat.question.id] !== undefined) {
        return prev;
      }
      return { ...prev, [beat.question.id]: effectiveEvaluation };
    });

    if (!effectiveEvaluation.isCorrect) {
      const retryKey = `q:${beat.question.id}:1`;
      setBeats((prev) => {
        if (prev.some((item) => item.beatKey === retryKey)) {
          return prev;
        }
        return [
          ...prev,
          {
            kind: 'question',
            beatKey: retryKey,
            question: beat.question,
            questionIndex: beat.questionIndex,
            totalQuestions: beat.totalQuestions,
            isRetry: true,
          },
        ];
      });
    }
  };

  const summaryResult =
    finalResult ?? buildLessonResult(lesson, firstAttemptEvaluationsById);
  const totalQuestions = lesson.questions.length;
  const correctCount = summaryResult.correctQuestionIds.length;
  const quotePercent =
    totalQuestions > 0
      ? Math.round((correctCount / totalQuestions) * 100)
      : 100;
  const frame = getImageFrameSpec(lesson.imageSrc);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="lesson-theme-scope min-h-dvh w-full overflow-x-clip"
        data-theme={lesson.themeId}
        style={{
          backgroundColor: 'var(--lesson-bg)',
          color: 'var(--lesson-ink)',
          touchAction: 'pan-y',
        }}
      >
        {!finished && currentBeat ? (
          <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col md:max-w-2xl">
            <header className="space-y-3 px-5 pt-4 pb-3">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onExitToPath}
                  aria-label="Station schließen"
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
                    {path.title} · Station {stationNumber}
                  </p>
                  <p
                    className="text-xs font-semibold tabular-nums"
                    style={{ color: LESSON_VARS.ink }}
                  >
                    {currentBeat.kind === 'impulse'
                      ? `Impuls ${currentBeat.cardIndex + 1} von ${currentBeat.totalCards}`
                      : currentBeat.kind === 'dilemma'
                        ? 'Entscheidungsszene'
                        : currentBeat.isRetry
                          ? 'Wiederholung aus dieser Runde'
                          : `Aufgabe ${currentBeat.questionIndex + 1} von ${currentBeat.totalQuestions}`}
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

              {currentBeat.kind === 'question' && currentBeat.isRetry ? (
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
              {currentBeat.kind === 'impulse' ? (
                <article
                  key={currentBeat.beatKey}
                  className="space-y-5"
                  aria-label={currentBeat.card.title}
                >
                  {lesson.imageSrc && currentBeat.cardIndex === 0 ? (
                    <div
                      className={`aspect-[16/10] max-h-64 w-full overflow-hidden rounded-2xl ${frame.backdropClass}`}
                    >
                      <img
                        src={resolveAssetUrl(lesson.imageSrc)}
                        alt={lesson.imageAlt ?? lesson.title}
                        className={frame.imgClass}
                      />
                    </div>
                  ) : null}

                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: LESSON_VARS.accent }}
                      >
                        Kurzer Impuls ·{' '}
                        {currentBeat.card.yearLabel ?? lesson.periodLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenCompactOverview(lesson.id)}
                        className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium underline underline-offset-4 opacity-80 hover:opacity-100"
                        style={{ color: LESSON_VARS.inkMuted }}
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Kompakt-Überblick</span>
                      </button>
                    </div>

                    <h1 className="font-serif text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      {currentBeat.card.title}
                    </h1>

                    <p className="text-[15.5px] leading-relaxed sm:text-base">
                      {currentBeat.card.body}
                    </p>

                    {currentBeat.card.keyTakeaway ? (
                      <p
                        className="rounded-xl border-l-2 py-2 pl-3.5 text-sm font-medium leading-relaxed"
                        style={{
                          borderColor: LESSON_VARS.accent,
                          backgroundColor: LESSON_VARS.accentSoft,
                          color: LESSON_VARS.ink,
                        }}
                      >
                        {currentBeat.card.keyTakeaway}
                      </p>
                    ) : null}

                    {currentBeat.card.phrases &&
                    currentBeat.card.phrases.length > 0 ? (
                      <LanguagePhraseList phrases={currentBeat.card.phrases} />
                    ) : null}
                  </div>

                  {currentBeat.card.uncertainty ? (
                    <UncertaintyNote uncertainty={currentBeat.card.uncertainty} />
                  ) : null}

                  {renderImpulseAudio ? (
                    <div>{renderImpulseAudio(currentBeat.card)}</div>
                  ) : null}

                  <div className="w-full min-w-0">
                    <SourceBadges
                      sourceIds={currentBeat.card.sourceIds}
                      sources={lesson.sources}
                    />
                  </div>

                  {renderImpulseActions ? (
                    <div>{renderImpulseActions(currentBeat.card)}</div>
                  ) : null}
                </article>
              ) : null}

              {currentBeat.kind === 'question' ? (
                <div className="space-y-4">
                  <QuestionRenderer
                    key={currentBeat.beatKey}
                    question={currentBeat.question}
                    sources={lesson.sources}
                    hapticsEnabled={hapticsEnabled}
                    disabled={
                      stepEvaluationsByKey[currentBeat.beatKey] !== undefined
                    }
                    showExplanation
                    isRetry={currentBeat.isRetry}
                    onAnswer={(evaluation) =>
                      handleQuestionAnswer(currentBeat, evaluation)
                    }
                  />
                  {renderQuestionActions
                    ? renderQuestionActions(currentBeat.question)
                    : null}
                </div>
              ) : null}

              {currentBeat.kind === 'dilemma' ? (
                <DilemmaSceneCard
                  key={currentBeat.beatKey}
                  scene={currentBeat.dilemma}
                  onContinue={() => {
                    onCompleteDilemma(currentBeat.dilemma.id);
                    advance();
                  }}
                />
              ) : null}
            </main>

            {currentBeat.kind === 'impulse' ? (
              <footer
                className="px-5 pt-2"
                style={{
                  paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
                }}
              >
                <button
                  type="button"
                  onClick={advance}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: LESSON_VARS.accent,
                    color: LESSON_VARS.accentInk,
                  }}
                >
                  <span>
                    {isLastBeat ? 'Abschließen' : 'Direkt anwenden'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </footer>
            ) : currentBeat.kind === 'question' &&
              stepEvaluationsByKey[currentBeat.beatKey] !== undefined ? (
              <footer
                className="px-5 pt-2"
                style={{
                  paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
                }}
              >
                <button
                  type="button"
                  onClick={advance}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: LESSON_VARS.accent,
                    color: LESSON_VARS.accentInk,
                  }}
                >
                  <span>{isLastBeat ? 'Zur Auswertung' : 'Weiter'}</span>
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

        {finished ? (
          <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pt-8 md:max-w-2xl">
            <main className="flex-1 space-y-6">
              <header className="space-y-2">
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: LESSON_VARS.accent }}
                >
                  Station {stationNumber} abgeschlossen · {path.title}
                </p>
                <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight">
                  {station.stationTitle ?? lesson.title}
                </h1>
                <p
                  className="text-[15px] leading-relaxed"
                  style={{ color: LESSON_VARS.inkMuted }}
                >
                  {lesson.subtitle}
                </p>
              </header>

              <section
                aria-label="Stationsergebnis"
                className="grid grid-cols-3 divide-x border-t border-b py-5 text-center"
                style={{ borderColor: LESSON_VARS.border }}
              >
                <div className="space-y-1">
                  <p className="font-serif text-2xl font-semibold tabular-nums">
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
                  <p className="font-serif text-2xl font-semibold tabular-nums">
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

              {station.everydayFact ? (
                <section
                  aria-label="Alltagsfakt freigeschaltet"
                  className="space-y-2.5 rounded-2xl border p-5"
                  style={{
                    backgroundColor: LESSON_VARS.surface,
                    borderColor: LESSON_VARS.accent,
                  }}
                >
                  <p
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: LESSON_VARS.accent }}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Alltagsfakt dieser Station</span>
                  </p>
                  <h2 className="font-serif text-xl font-semibold">
                    {station.everydayFact.title}
                  </h2>
                  <p className="text-sm leading-relaxed">
                    {station.everydayFact.body}
                  </p>
                  {station.everydayFact.uncertainty ? (
                    <UncertaintyNote
                      uncertainty={station.everydayFact.uncertainty}
                    />
                  ) : null}
                  <SourceList
                    sources={[station.everydayFact.source]}
                    title="Quelle"
                  />
                </section>
              ) : null}

              {rewardArtifacts.length > 0 ? (
                <section
                  aria-label="Passendes Exponat im Museum"
                  className="space-y-3 rounded-2xl border p-5"
                  style={{
                    backgroundColor: LESSON_VARS.surface,
                    borderColor: LESSON_VARS.border,
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: LESSON_VARS.accent }}
                    >
                      <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verknüpfte Exponate</span>
                    </p>
                    <button
                      type="button"
                      onClick={onOpenMuseum}
                      className="text-xs font-semibold underline underline-offset-4"
                      style={{ color: LESSON_VARS.accent }}
                    >
                      Ins Museum
                    </button>
                  </div>
                  <ul className="space-y-3">
                    {rewardArtifacts.map((artifact) => {
                      const artFrame = getImageFrameSpec(artifact.imageSrc);
                      return (
                        <li
                          key={artifact.id}
                          className="flex items-center gap-3.5"
                        >
                          {artifact.imageSrc ? (
                            <div
                              className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl ${artFrame.backdropClass}`}
                            >
                              <img
                                src={resolveAssetUrl(artifact.imageSrc)}
                                alt={artifact.imageAlt ?? artifact.title}
                                className={artFrame.imgClass}
                              />
                            </div>
                          ) : null}
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="font-serif text-base font-semibold leading-snug">
                              {artifact.title}
                            </p>
                            <p
                              className="text-xs"
                              style={{ color: LESSON_VARS.inkMuted }}
                            >
                              {artifact.dateLabel} · {artifact.origin}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ) : null}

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
                                    ? 'Im zweiten Versuch gelöst · zur 1/3/7-Wiederholung vorgemerkt'
                                    : 'Zur 1/3/7-Wiederholung vorgemerkt'}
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
                title="Quellen dieser Station"
              />
            </main>

            <footer
              className="space-y-2.5 pt-6"
              style={{
                paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
              }}
            >
              {nextStationLesson && onOpenNextStation ? (
                <button
                  type="button"
                  onClick={() => onOpenNextStation(nextStationLesson.lessonId)}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: LESSON_VARS.accent,
                    color: LESSON_VARS.accentInk,
                  }}
                >
                  <span>Weiter zu „{nextStationLesson.title}“</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenBossMix}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: LESSON_VARS.accent,
                    color: LESSON_VARS.accentInk,
                  }}
                >
                  <span>Zum Kapitel-Boss-Mix</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={onExitToPath}
                className="min-h-12 w-full rounded-xl border px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: LESSON_VARS.surface,
                  borderColor: LESSON_VARS.border,
                  color: LESSON_VARS.ink,
                }}
              >
                Zur Pfad-Übersicht
              </button>
            </footer>
          </div>
        ) : null}
      </div>
    </MotionConfig>
  );
}
