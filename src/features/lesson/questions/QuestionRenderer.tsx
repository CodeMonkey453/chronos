import { CheckCircle2, CircleAlert, XCircle } from 'lucide-react';
import { useState } from 'react';
import type {
  Question,
  QuestionEvaluation,
  QuestionRendererProps,
  QuestionType,
  SourceReference,
} from '../../../types/index.ts';
import { SourceBadges, UncertaintyNote } from '../editorialMeta.tsx';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';
import { CauseEffectView } from './CauseEffectView.tsx';
import { ClozeChipsView } from './ClozeChipsView.tsx';
import { FactOrMythView } from './FactOrMythView.tsx';
import { ImageChoiceView } from './ImageChoiceView.tsx';
import { MultipleChoiceView } from './MultipleChoiceView.tsx';
import { OddOneOutView } from './OddOneOutView.tsx';
import { PairMatchingView } from './PairMatchingView.tsx';
import { QuoteDetectiveView } from './QuoteDetectiveView.tsx';
import { TimelineOrderView } from './TimelineOrderView.tsx';
import { TwoBucketSortView } from './TwoBucketSortView.tsx';
import { YearSliderView } from './YearSliderView.tsx';

export interface QuestionRendererWithSourcesProps
  extends QuestionRendererProps<Question> {
  sources?: readonly SourceReference[];
  isRetry?: boolean;
}

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  multiple_choice: 'Multiple Choice',
  fact_or_myth: 'Fakt oder Mythos',
  timeline_order: 'Zeitstrahl ordnen',
  year_slider: 'Jahr schätzen',
  cause_effect: 'Ursache & Wirkung',
  image_choice: 'Bildfrage',
  cloze_chips: 'Lückentext',
  two_bucket_sort: 'Zuordnen',
  pair_matching: 'Paare verbinden',
  odd_one_out: 'Wer passt nicht?',
  quote_detective: 'Zitat-Detektiv',
};

function assertUnreachable(value: never): never {
  throw new Error(`Unbekannter Fragetyp: ${String(value)}`);
}

function getStatusPresentation(evaluation: QuestionEvaluation) {
  if (evaluation.isCorrect && evaluation.scoreRatio === 0.5) {
    return {
      label: `Teilpunkte · +${evaluation.earnedXp} XP`,
      colors: FEEDBACK_COLORS.partial,
      icon: 'partial' as const,
    };
  }
  if (evaluation.isCorrect) {
    return {
      label:
        evaluation.earnedXp > 0
          ? `Richtig · +${evaluation.earnedXp} XP`
          : 'Richtig',
      colors: FEEDBACK_COLORS.correct,
      icon: 'correct' as const,
    };
  }
  return {
    label: 'Nicht ganz',
    colors: FEEDBACK_COLORS.wrong,
    icon: 'wrong' as const,
  };
}

function QuestionRendererInner({
  question,
  disabled = false,
  showExplanation = true,
  hapticsEnabled = true,
  sources,
  isRetry = false,
  onAnswer,
}: QuestionRendererWithSourcesProps) {
  const [evaluation, setEvaluation] = useState<QuestionEvaluation | null>(null);

  const handleAnswer = (nextEvaluation: QuestionEvaluation) => {
    if (evaluation !== null) {
      return;
    }
    const effectiveEvaluation: QuestionEvaluation = isRetry
      ? { ...nextEvaluation, earnedXp: 0 }
      : nextEvaluation;
    setEvaluation(effectiveEvaluation);
    triggerHaptic(
      effectiveEvaluation.isCorrect ? 'success' : 'error',
      hapticsEnabled,
    );
    onAnswer(effectiveEvaluation);
  };

  const renderQuestionBody = () => {
    const sharedProps = {
      disabled,
      showExplanation,
      hapticsEnabled,
      onAnswer: handleAnswer,
    };

    switch (question.type) {
      case 'multiple_choice':
        return <MultipleChoiceView question={question} {...sharedProps} />;
      case 'fact_or_myth':
        return <FactOrMythView question={question} {...sharedProps} />;
      case 'timeline_order':
        return <TimelineOrderView question={question} {...sharedProps} />;
      case 'year_slider':
        return <YearSliderView question={question} {...sharedProps} />;
      case 'cause_effect':
        return <CauseEffectView question={question} {...sharedProps} />;
      case 'image_choice':
        return <ImageChoiceView question={question} {...sharedProps} />;
      case 'cloze_chips':
        return <ClozeChipsView question={question} {...sharedProps} />;
      case 'two_bucket_sort':
        return <TwoBucketSortView question={question} {...sharedProps} />;
      case 'pair_matching':
        return <PairMatchingView question={question} {...sharedProps} />;
      case 'odd_one_out':
        return <OddOneOutView question={question} {...sharedProps} />;
      case 'quote_detective':
        return <QuoteDetectiveView question={question} {...sharedProps} />;
      default:
        return assertUnreachable(question);
    }
  };

  const status = evaluation !== null ? getStatusPresentation(evaluation) : null;

  return (
    <article className="space-y-5">
      <header className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{
              backgroundColor: LESSON_VARS.badgeBg,
              color: LESSON_VARS.badgeInk,
            }}
          >
            {QUESTION_TYPE_LABELS[question.type]}
          </span>
          <span
            className="text-xs font-medium tabular-nums"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            {isRetry ? 'Wiederholung · 0 XP' : `${question.xpReward} XP`}
          </span>
        </div>

        <h2
          className="font-serif text-[22px] font-semibold leading-snug tracking-tight sm:text-2xl"
          style={{ color: LESSON_VARS.ink }}
        >
          {question.prompt}
        </h2>
      </header>

      {renderQuestionBody()}

      {evaluation !== null && showExplanation && status !== null ? (
        <section
          role="status"
          aria-live="polite"
          className="space-y-3 rounded-2xl border p-4"
          style={{
            backgroundColor: status.colors.bg,
            borderColor: status.colors.border,
            color: status.colors.ink,
          }}
        >
          <div className="flex items-center gap-2">
            {status.icon === 'correct' ? (
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : status.icon === 'partial' ? (
              <CircleAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <h3 className="text-sm font-semibold">{status.label}</h3>
          </div>

          <p
            className="text-[14px] leading-relaxed"
            style={{ color: LESSON_VARS.ink }}
          >
            {question.explanation}
          </p>

          {question.uncertainty ? (
            <UncertaintyNote uncertainty={question.uncertainty} />
          ) : null}

          <SourceBadges sourceIds={question.sourceIds} sources={sources} />
        </section>
      ) : null}
    </article>
  );
}

/**
 * Wiederverwendbare Frage-Schnittstelle für Lektionen, Wiederholungen
 * und tägliche Aufgaben. Nutzt CSS-Variablen mit neutralen Fallbacks.
 */
export function QuestionRenderer(props: QuestionRendererWithSourcesProps) {
  return <QuestionRendererInner key={props.question.id} {...props} />;
}
