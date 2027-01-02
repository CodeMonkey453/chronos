/**
 * Feature: 2-Stufen-Vorlesefunktion (lokale MP3 -> Web Speech de-DE).
 */
export {
  AudioCapsule,
  type AudioCapsuleProps,
} from './AudioCapsule.tsx';
export {
  AudioNarrationBar,
  type AudioNarrationBarProps,
} from './AudioNarrationBar.tsx';
export {
  TopicMediaPlayer,
  type TopicMediaPlayerProps,
} from './TopicMediaPlayer.tsx';
export { splitGermanSentences } from './sentenceSplitter.ts';
export {
  playUiSfx,
  resetUiSfxCache,
  type UiSfxKind,
} from './uiSfx.ts';
export {
  PLAYBACK_RATES,
  clampPlaybackRate,
  createWebSpeechController,
  loadGermanVoices,
  loadVoicesForLang,
  selectGermanVoice,
  selectVoiceForLang,
  type PlaybackRate,
  type WebSpeechCallbacks,
  type WebSpeechController,
  type WebSpeechStartOptions,
} from './webSpeechEngine.ts';
