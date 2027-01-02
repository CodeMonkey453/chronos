import { splitGermanSentences } from './sentenceSplitter.ts';

export const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 1.75] as const;

export type PlaybackRate = (typeof PLAYBACK_RATES)[number];

export const DEFAULT_VOICE_TIMEOUT_MS = 500;

const MIN_PLAYBACK_RATE = PLAYBACK_RATES[0];
const MAX_PLAYBACK_RATE = PLAYBACK_RATES[PLAYBACK_RATES.length - 1];

export interface WebSpeechCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
  onVoiceUnavailable?: (lang: string) => void;
}

export interface WebSpeechStartOptions {
  lang?: string;
}

export interface WebSpeechController {
  isSupported: () => boolean;
  start: (
    text: string,
    rate: number,
    callbacks?: WebSpeechCallbacks,
    options?: WebSpeechStartOptions,
  ) => Promise<void>;
  stop: () => void;
}

/**
 * Klemmt das Wiedergabetempo sicher in den Bereich [0.75, 1.75].
 */
export function clampPlaybackRate(rate: number): number {
  if (!Number.isFinite(rate)) {
    return 1;
  }
  return Math.min(MAX_PLAYBACK_RATE, Math.max(MIN_PLAYBACK_RATE, rate));
}

/**
 * Wählt bevorzugt eine exakt passende Stimme (z. B. `de-DE`, `it-IT`), sonst
 * eine Stimme derselben Sprachfamilie (`de*`, `it*`).
 */
export function selectVoiceForLang(
  voices: readonly SpeechSynthesisVoice[],
  lang: string,
): SpeechSynthesisVoice | null {
  const normalizedTarget = lang.replace('_', '-').toLowerCase();
  const baseLang = normalizedTarget.split('-')[0] ?? normalizedTarget;

  const exact = voices.find((voice) => voice.lang === lang);
  if (exact) {
    return exact;
  }

  const normalizedExact = voices.find(
    (voice) => voice.lang.replace('_', '-').toLowerCase() === normalizedTarget,
  );
  if (normalizedExact) {
    return normalizedExact;
  }

  const sameFamily = voices.find((voice) =>
    voice.lang.replace('_', '-').toLowerCase().startsWith(baseLang),
  );
  return sameFamily ?? null;
}

/**
 * Wählt bevorzugt eine `de-DE`-Stimme, sonst eine beliebige deutsche Stimme (`de*`).
 */
export function selectGermanVoice(
  voices: readonly SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  return selectVoiceForLang(voices, 'de-DE');
}

function safeGetVoices(synth: SpeechSynthesis): SpeechSynthesisVoice[] {
  try {
    return synth.getVoices();
  } catch {
    return [];
  }
}

/**
 * Lädt Web-Speech-Stimmen für eine Zielsprache (`de-DE`, `it-IT`, ...) über
 * `getVoices()`, `voiceschanged` sowie einen Timeout-Fallback.
 */
export function loadVoicesForLang(
  synth: SpeechSynthesis,
  lang: string,
  timeoutMs: number = DEFAULT_VOICE_TIMEOUT_MS,
): Promise<SpeechSynthesisVoice | null> {
  const initialVoices = safeGetVoices(synth);
  if (initialVoices.length > 0) {
    return Promise.resolve(selectVoiceForLang(initialVoices, lang));
  }

  return new Promise<SpeechSynthesisVoice | null>((resolve) => {
    let settled = false;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    const supportsEventListener =
      typeof synth.addEventListener === 'function' &&
      typeof synth.removeEventListener === 'function';
    const previousOnVoicesChanged = supportsEventListener
      ? null
      : synth.onvoiceschanged;

    const cleanup = () => {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      if (supportsEventListener) {
        synth.removeEventListener('voiceschanged', handleVoicesChanged);
      } else if (synth.onvoiceschanged === handleVoicesChanged) {
        synth.onvoiceschanged = previousOnVoicesChanged;
      }
    };

    const finish = (voice: SpeechSynthesisVoice | null) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      resolve(voice);
    };

    const handleVoicesChanged = () => {
      const updatedVoices = safeGetVoices(synth);
      if (updatedVoices.length > 0) {
        finish(selectVoiceForLang(updatedVoices, lang));
      }
    };

    if (supportsEventListener) {
      synth.addEventListener('voiceschanged', handleVoicesChanged);
    } else {
      synth.onvoiceschanged = handleVoicesChanged;
    }

    timerId = setTimeout(() => {
      finish(selectVoiceForLang(safeGetVoices(synth), lang));
    }, Math.max(0, timeoutMs));
  });
}

/**
 * Lädt deutsche Web-Speech-Stimmen über `getVoices()`, `voiceschanged`
 * sowie einen Timeout-Fallback. Listener und Timer werden immer sauber
 * aufgeräumt; das Promise wird genau einmal erfüllt.
 */
export function loadGermanVoices(
  synth: SpeechSynthesis,
  timeoutMs: number = DEFAULT_VOICE_TIMEOUT_MS,
): Promise<SpeechSynthesisVoice | null> {
  return loadVoicesForLang(synth, 'de-DE', timeoutMs);
}

function getSpeechSynthesis(): SpeechSynthesis | null {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    typeof SpeechSynthesisUtterance === 'undefined'
  ) {
    return null;
  }
  return window.speechSynthesis ?? null;
}

function safeCancel(synth: SpeechSynthesis): void {
  try {
    synth.cancel();
  } catch {
    // Einzelne Browser/WebViews werfen beim Abbrechen ohne aktive Queue.
  }
}

/**
 * Erzeugt einen Controller für satzweise, sequenzielle Sprachausgabe
 * auf Basis der lokalen Web Speech API (`de-DE`).
 */
export function createWebSpeechController(options?: {
  voiceTimeoutMs?: number;
}): WebSpeechController {
  const voiceTimeoutMs = options?.voiceTimeoutMs ?? DEFAULT_VOICE_TIMEOUT_MS;
  let runToken = 0;

  const isSupported = (): boolean => getSpeechSynthesis() !== null;

  const stop = (): void => {
    runToken += 1;
    const synth = getSpeechSynthesis();
    if (synth) {
      safeCancel(synth);
    }
  };

  const start = async (
    text: string,
    rate: number,
    callbacks?: WebSpeechCallbacks,
    startOptions?: WebSpeechStartOptions,
  ): Promise<void> => {
    stop();
    const currentRun = runToken;
    const targetLang = startOptions?.lang ?? 'de-DE';

    const synth = getSpeechSynthesis();
    if (!synth) {
      callbacks?.onError?.(
        'Vorlesen wird von diesem Browser nicht unterstützt.',
      );
      return;
    }

    const sentences = splitGermanSentences(text);
    if (sentences.length === 0) {
      callbacks?.onEnd?.();
      return;
    }

    const voice = await loadVoicesForLang(synth, targetLang, voiceTimeoutMs);
    if (currentRun !== runToken) {
      return;
    }

    if (!voice && targetLang !== 'de-DE') {
      callbacks?.onVoiceUnavailable?.(targetLang);
    }

    const clampedRate = clampPlaybackRate(rate);
    callbacks?.onStart?.();

    const speakSentence = (index: number): void => {
      if (currentRun !== runToken) {
        return;
      }

      const sentence = sentences[index];
      if (sentence === undefined) {
        callbacks?.onEnd?.();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = targetLang;
      utterance.rate = clampedRate;
      if (voice) {
        utterance.voice = voice;
      }

      let advanced = false;

      utterance.onend = () => {
        if (advanced || currentRun !== runToken) {
          return;
        }
        advanced = true;
        speakSentence(index + 1);
      };

      utterance.onerror = (event: SpeechSynthesisErrorEvent) => {
        if (advanced || currentRun !== runToken) {
          return;
        }
        advanced = true;
        const errorCode = event?.error;
        if (errorCode === 'canceled' || errorCode === 'interrupted') {
          return;
        }
        callbacks?.onError?.(
          'Die Sprachausgabe konnte nicht abgespielt werden.',
        );
      };

      try {
        synth.speak(utterance);
      } catch {
        if (currentRun === runToken) {
          callbacks?.onError?.(
            'Die Sprachausgabe konnte nicht gestartet werden.',
          );
        }
      }
    };

    speakSentence(0);
  };

  return { isSupported, start, stop };
}
