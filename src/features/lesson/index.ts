export { BriefingDeck } from './BriefingDeck.tsx';
export type { BriefingDeckProps } from './BriefingDeck.tsx';

export { triggerHaptic } from './haptics.ts';
export type { HapticKind } from './haptics.ts';

export { LessonSession } from './LessonSession.tsx';
export type { LessonSessionProps } from './LessonSession.tsx';

export { ReviewSession } from './ReviewSession.tsx';
export type { ReviewSessionItem, ReviewSessionProps } from './ReviewSession.tsx';

export { CauseEffectView } from './questions/CauseEffectView.tsx';
export { FactOrMythView } from './questions/FactOrMythView.tsx';
export { ImageChoiceView } from './questions/ImageChoiceView.tsx';
export { MultipleChoiceView } from './questions/MultipleChoiceView.tsx';
export { QuestionRenderer } from './questions/QuestionRenderer.tsx';
export type { QuestionRendererWithSourcesProps } from './questions/QuestionRenderer.tsx';
export { TimelineOrderView } from './questions/TimelineOrderView.tsx';
export { YearSliderView } from './questions/YearSliderView.tsx';
export {
  evaluateYearSlider,
  historicalYearToSliderValue,
  sliderValueToHistoricalYear,
} from './questions/yearSliderScoring.ts';
