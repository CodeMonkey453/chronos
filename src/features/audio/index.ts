/**
 * Feature: 2-Stufen-Vorlesefunktion (lokale MP3 -> Web Speech de-DE).
 */
export {
  AudioNarrationBar,
  type AudioNarrationBarProps,
} from './AudioNarrationBar.tsx';
export { splitGermanSentences } from './sentenceSplitter.ts';
export {
  PLAYBACK_RATES,
  clampPlaybackRate,
  createWebSpeechController,
  loadGermanVoices,
  selectGermanVoice,
  type PlaybackRate,
  type WebSpeechCallbacks,
  type WebSpeechController,
} from './webSpeechEngine.ts';
