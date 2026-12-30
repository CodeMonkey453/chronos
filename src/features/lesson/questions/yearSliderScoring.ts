import type {
  HistoricalYear,
  QuestionEvaluation,
  YearSliderQuestion,
} from '../../../types/index.ts';
import {
  astronomicalToYear,
  formatHistoricalYear,
  yearDistance,
  yearToAstronomical,
} from '../../../utils/yearMath.ts';

/**
 * Wandelt einen linearen Slider-Wert (astronomisches Jahr) in ein historisches
 * Jahr um. Ein Jahr 0 ist mathematisch ausgeschlossen.
 */
export function sliderValueToHistoricalYear(astroVal: number): HistoricalYear {
  const rounded = Math.round(astroVal);
  return astronomicalToYear(rounded === 0 ? 0 : rounded);
}

/**
 * Wandelt ein historisches Jahr (ohne Jahr 0) in einen linearen Slider-Wert um.
 */
export function historicalYearToSliderValue(year: HistoricalYear): number {
  return yearToAstronomical(year);
}

/**
 * Begrenzt ein historisches Jahr im astronomischen Raum auf [minYear, maxYear],
 * ohne das nicht existierende Jahr 0 zu erzeugen.
 */
export function clampHistoricalYear(
  year: HistoricalYear,
  minYear: HistoricalYear,
  maxYear: HistoricalYear,
): HistoricalYear {
  const minAstro = yearToAstronomical(minYear);
  const maxAstro = yearToAstronomical(maxYear);
  const currentAstro = yearToAstronomical(year);
  const clampedAstro = Math.min(maxAstro, Math.max(minAstro, currentAstro));
  return astronomicalToYear(clampedAstro);
}

/**
 * Bewertet eine Jahreszahl-Schätzung mit exakter Treffer- und Teilpunktetoleranz.
 */
export function evaluateYearSlider(
  question: YearSliderQuestion,
  selectedYear: HistoricalYear,
): QuestionEvaluation {
  const distance = yearDistance(selectedYear, question.correctYear);
  const selectedLabel = formatHistoricalYear(selectedYear);
  const correctLabel = formatHistoricalYear(question.correctYear);
  const unit = distance === 1 ? 'Jahr' : 'Jahre';
  const userSummary =
    distance === 0
      ? `${selectedLabel} (exakt)`
      : `${selectedLabel} (${distance} ${unit} Abweichung von ${correctLabel})`;

  if (distance <= question.exactTolerance) {
    return {
      questionId: question.id,
      isCorrect: true,
      scoreRatio: 1,
      earnedXp: question.xpReward,
      userSummary,
    };
  }

  if (distance <= question.partialTolerance) {
    return {
      questionId: question.id,
      isCorrect: true,
      scoreRatio: 0.5,
      earnedXp: Math.max(1, Math.round(question.xpReward * 0.5)),
      userSummary,
    };
  }

  return {
    questionId: question.id,
    isCorrect: false,
    scoreRatio: 0,
    earnedXp: 0,
    userSummary,
  };
}
