import { useState, type ChangeEvent } from 'react';
import type {
  HistoricalYear,
  QuestionEvaluation,
  QuestionRendererProps,
  YearSliderQuestion,
} from '../../../types/index.ts';
import {
  addHistoricalYears,
  formatHistoricalYear,
  yearDistance,
} from '../../../utils/yearMath.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';
import {
  clampHistoricalYear,
  evaluateYearSlider,
  historicalYearToSliderValue,
  sliderValueToHistoricalYear,
} from './yearSliderScoring.ts';

const FINE_TUNE_STEPS = [
  { delta: -10, label: '-10', ariaLabel: '10 Jahre früher' },
  { delta: -1, label: '-1', ariaLabel: '1 Jahr früher' },
  { delta: 1, label: '+1', ariaLabel: '1 Jahr später' },
  { delta: 10, label: '+10', ariaLabel: '10 Jahre später' },
] as const;

function YearSliderViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<YearSliderQuestion>) {
  const minAstro = historicalYearToSliderValue(question.minYear);
  const maxAstro = historicalYearToSliderValue(question.maxYear);
  const spansEraBoundary = minAstro <= 0 && maxAstro >= 1;

  const [selectedYear, setSelectedYear] = useState<HistoricalYear>(() =>
    clampHistoricalYear(
      sliderValueToHistoricalYear((minAstro + maxAstro) / 2),
      question.minYear,
      question.maxYear,
    ),
  );
  const [evaluation, setEvaluation] = useState<QuestionEvaluation | null>(null);

  const isLocked = disabled || evaluation !== null;
  const currentAstro = historicalYearToSliderValue(selectedYear);

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (isLocked) {
      return;
    }
    const rawValue = Number(event.target.value);
    if (!Number.isFinite(rawValue)) {
      return;
    }
    const nextYear = clampHistoricalYear(
      sliderValueToHistoricalYear(rawValue),
      question.minYear,
      question.maxYear,
    );
    setSelectedYear(nextYear);
  };

  const handleFineTune = (delta: number) => {
    if (isLocked) {
      return;
    }
    const nextYear = clampHistoricalYear(
      addHistoricalYears(selectedYear, delta),
      question.minYear,
      question.maxYear,
    );
    triggerHaptic('tap', hapticsEnabled);
    setSelectedYear(nextYear);
  };

  const handleSubmit = () => {
    if (isLocked) {
      return;
    }
    const result = evaluateYearSlider(question, selectedYear);
    setEvaluation(result);
    onAnswer(result);
  };

  const distance =
    evaluation !== null ? yearDistance(selectedYear, question.correctYear) : 0;
  const correctAstro = historicalYearToSliderValue(question.correctYear);
  const rangeSpan = Math.max(1, maxAstro - minAstro);
  const selectedPercent = ((currentAstro - minAstro) / rangeSpan) * 100;
  const correctPercent = ((correctAstro - minAstro) / rangeSpan) * 100;

  return (
    <div className="space-y-5">
      <div
        className="rounded-2xl border p-5"
        style={{
          backgroundColor: LESSON_VARS.surface,
          borderColor: LESSON_VARS.border,
        }}
      >
        <div className="text-center">
          <p
            className="text-[11px] font-medium uppercase tracking-[0.14em]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            Deine Schätzung
          </p>
          <p
            data-testid="year-slider-display"
            className="mt-1 font-serif text-3xl font-semibold tabular-nums"
            style={{ color: LESSON_VARS.ink }}
          >
            {formatHistoricalYear(selectedYear)}
          </p>
        </div>

        <div className="mt-5 px-1">
          <input
            type="range"
            min={minAstro}
            max={maxAstro}
            step={question.step ?? 1}
            value={currentAstro}
            disabled={isLocked}
            onChange={handleSliderChange}
            aria-label="Jahr auswählen"
            aria-valuetext={formatHistoricalYear(selectedYear)}
            className="h-12 w-full cursor-pointer disabled:cursor-default"
            style={{ accentColor: LESSON_VARS.accent }}
          />
          <div
            className="mt-1 flex items-center justify-between text-xs tabular-nums"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            <span>{formatHistoricalYear(question.minYear)}</span>
            <span>{formatHistoricalYear(question.maxYear)}</span>
          </div>
        </div>

        {spansEraBoundary ? (
          <p
            className="mt-3 text-center text-[12px]"
            style={{ color: LESSON_VARS.inkMuted }}
          >
            Hinweis: In der historischen Zeitrechnung gibt es kein Jahr 0 (1 v.
            Chr. folgt unmittelbar auf 1 n. Chr.).
          </p>
        ) : null}

        <div className="mt-4 grid grid-cols-4 gap-2">
          {FINE_TUNE_STEPS.map(({ delta, label, ariaLabel }) => {
            const isAtEdge =
              delta < 0 ? currentAstro <= minAstro : currentAstro >= maxAstro;
            return (
              <button
                key={label}
                type="button"
                disabled={isLocked || isAtEdge}
                onClick={() => handleFineTune(delta)}
                aria-label={ariaLabel}
                className="min-h-12 min-w-12 rounded-xl border px-2 py-2 text-sm font-semibold tabular-nums transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                style={{
                  backgroundColor: LESSON_VARS.surfaceMuted,
                  borderColor: LESSON_VARS.border,
                  color: LESSON_VARS.ink,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {evaluation !== null ? (
        <div
          className="space-y-3 rounded-2xl border p-4"
          style={{
            backgroundColor:
              evaluation.scoreRatio === 1
                ? FEEDBACK_COLORS.correct.bg
                : evaluation.scoreRatio === 0.5
                  ? FEEDBACK_COLORS.partial.bg
                  : FEEDBACK_COLORS.wrong.bg,
            borderColor:
              evaluation.scoreRatio === 1
                ? FEEDBACK_COLORS.correct.border
                : evaluation.scoreRatio === 0.5
                  ? FEEDBACK_COLORS.partial.border
                  : FEEDBACK_COLORS.wrong.border,
            color:
              evaluation.scoreRatio === 1
                ? FEEDBACK_COLORS.correct.ink
                : evaluation.scoreRatio === 0.5
                  ? FEEDBACK_COLORS.partial.ink
                  : FEEDBACK_COLORS.wrong.ink,
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span className="font-semibold">
              Gesuchtes Jahr: {formatHistoricalYear(question.correctYear)}
            </span>
            <span className="tabular-nums">
              {distance === 0
                ? 'Exakt getroffen'
                : `Abweichung: ${distance} ${distance === 1 ? 'Jahr' : 'Jahre'}`}
            </span>
          </div>

          {evaluation.scoreRatio === 0.5 ? (
            <p className="text-[13px] font-medium">
              Teilpunkte · +{evaluation.earnedXp} XP (innerhalb von ±
              {question.partialTolerance} Jahren)
            </p>
          ) : null}

          <div
            className="relative h-2 w-full rounded-full"
            style={{ backgroundColor: 'rgba(24, 23, 21, 0.12)' }}
            aria-hidden="true"
          >
            <span
              className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white"
              style={{
                left: `${Math.min(100, Math.max(0, selectedPercent))}%`,
                backgroundColor:
                  evaluation.scoreRatio === 1
                    ? FEEDBACK_COLORS.correct.ink
                    : evaluation.scoreRatio === 0.5
                      ? FEEDBACK_COLORS.partial.ink
                      : FEEDBACK_COLORS.wrong.ink,
              }}
            />
            <span
              className="absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: `${Math.min(100, Math.max(0, correctPercent))}%`,
                backgroundColor: LESSON_VARS.ink,
              }}
            />
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={handleSubmit}
          className="min-h-12 w-full rounded-xl px-5 py-3 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
          style={{
            backgroundColor: LESSON_VARS.accent,
            color: LESSON_VARS.accentInk,
          }}
        >
          Prüfen
        </button>
      )}
    </div>
  );
}

export function YearSliderView(
  props: QuestionRendererProps<YearSliderQuestion>,
) {
  return <YearSliderViewInner key={props.question.id} {...props} />;
}
