/**
 * Feature: Museum (Artefakte, Empfehlungen, 60s Daily Challenge).
 */
export { MuseumView } from './MuseumView.tsx';
export type { MuseumViewProps } from './MuseumView.tsx';

export { DailyChallengeSession } from './DailyChallengeSession.tsx';
export type {
  DailyChallengePoolItem,
  DailyChallengeSessionProps,
} from './DailyChallengeSession.tsx';

export {
  getRecommendedArtifacts,
  getRecommendedLessons,
} from './recommendations.ts';
export type { LessonRecommendationResult } from './recommendations.ts';
