import { ChevronDown, Pause, Play, Square, Volume2 } from 'lucide-react';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import {
  PLAYBACK_RATES,
  clampPlaybackRate,
  createWebSpeechController,
  type PlaybackRate,
} from './webSpeechEngine.ts';

export interface AudioNarrationBarProps {
  text: string;
  audioSrc?: string;
  playbackRate: number;
  onPlaybackRateChange?: (rate: number) => void;
}

const AUDIO_THEME = {
  surfaceMuted: 'var(--lesson-surface-muted, #f2eee6)',
  border: 'var(--lesson-border, #e5dfd5)',
  accent: 'var(--lesson-accent, #8a5a32)',
  accentInk: 'var(--lesson-accent-ink, #ffffff)',
  ink: 'var(--lesson-ink, #181715)',
  inkMuted: 'var(--lesson-ink-muted, #5c574f)',
} as const;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00';
  }
  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function formatRateLabel(rate: number): string {
  return `${rate}×`;
}

function snapToPresetRate(rate: number): PlaybackRate {
  const clamped = clampPlaybackRate(rate);
  let closest: PlaybackRate = PLAYBACK_RATES[0];
  let smallestDiff = Math.abs(clamped - closest);
  for (const preset of PLAYBACK_RATES) {
    const diff = Math.abs(clamped - preset);
    if (diff < smallestDiff) {
      smallestDiff = diff;
      closest = preset;
    }
  }
  return closest;
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    error.name === 'AbortError'
  );
}

function safePauseAudio(element: HTMLAudioElement | null): void {
  if (!element) {
    return;
  }
  try {
    element.pause();
  } catch {
    // Einzelne Testumgebungen oder WebViews unterstützen pause() nicht vollständig.
  }
}

/**
 * 2-stufige Vorleseleiste:
 * 1. Lokale MP3 (Play/Pause, Fortschrittsbalken, Zeit, Tempo)
 * 2. Fallback Web Speech `de-DE` (ausschließlich Start/Stopp und Tempo,
 *    ohne Fortschrittsbalken und ohne Pause-Button)
 */
export function AudioNarrationBar({
  text,
  audioSrc,
  playbackRate,
  onPlaybackRateChange,
}: AudioNarrationBarProps) {
  const normalizedAudioSrc = audioSrc?.trim() ?? '';
  const hasUsableAudioSrc = normalizedAudioSrc.length > 0;
  const hasText = text.trim().length > 0;

  const speechController = useMemo(() => createWebSpeechController(), []);
  const speechSupported = speechController.isSupported();

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sessionTokenRef = useRef(0);
  const pendingFallbackPlayRef = useRef(false);

  const [failedAudioSrc, setFailedAudioSrc] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const effectiveRate = clampPlaybackRate(playbackRate);
  const selectedPresetRate = snapToPresetRate(effectiveRate);
  const mp3Failed = hasUsableAudioSrc && failedAudioSrc === normalizedAudioSrc;
  const mode: 'mp3' | 'speech' =
    hasUsableAudioSrc && !mp3Failed ? 'mp3' : 'speech';

  useEffect(() => {
    const audioElement = audioRef.current;
    if (mode === 'mp3' && audioElement) {
      audioElement.playbackRate = effectiveRate;
    }
  }, [effectiveRate, mode, normalizedAudioSrc]);

  useEffect(() => {
    sessionTokenRef.current += 1;
    pendingFallbackPlayRef.current = false;
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setErrorMessage(null);

    return () => {
      sessionTokenRef.current += 1;
      pendingFallbackPlayRef.current = false;
      safePauseAudio(audioRef.current);
      speechController.stop();
    };
  }, [normalizedAudioSrc, text, speechController]);

  const startWebSpeech = (token: number) => {
    if (!speechController.isSupported()) {
      setIsPlaying(false);
      setErrorMessage('Vorlesen wird von diesem Browser nicht unterstützt.');
      return;
    }
    if (!hasText) {
      setIsPlaying(false);
      return;
    }

    setErrorMessage(null);
    setIsPlaying(true);
    void speechController.start(text, effectiveRate, {
      onStart: () => {
        if (sessionTokenRef.current === token) {
          setIsPlaying(true);
        }
      },
      onEnd: () => {
        if (sessionTokenRef.current === token) {
          setIsPlaying(false);
        }
      },
      onError: (message) => {
        if (sessionTokenRef.current === token) {
          setIsPlaying(false);
          setErrorMessage(message);
        }
      },
    });
  };

  const fallbackToSpeech = (shouldAutoStart: boolean) => {
    safePauseAudio(audioRef.current);
    setCurrentTime(0);
    setDuration(0);
    setFailedAudioSrc(normalizedAudioSrc);

    if (shouldAutoStart) {
      const nextToken = sessionTokenRef.current + 1;
      sessionTokenRef.current = nextToken;
      startWebSpeech(nextToken);
    } else {
      setIsPlaying(false);
    }
  };

  const handleMp3Toggle = () => {
    const audioElement = audioRef.current;
    if (!audioElement) {
      fallbackToSpeech(true);
      return;
    }

    if (isPlaying) {
      pendingFallbackPlayRef.current = false;
      safePauseAudio(audioElement);
      setIsPlaying(false);
      return;
    }

    setErrorMessage(null);
    audioElement.playbackRate = effectiveRate;
    const token = sessionTokenRef.current + 1;
    sessionTokenRef.current = token;
    pendingFallbackPlayRef.current = true;

    let playResult: Promise<void> | undefined;
    try {
      playResult = audioElement.play();
    } catch {
      if (
        sessionTokenRef.current === token &&
        pendingFallbackPlayRef.current
      ) {
        pendingFallbackPlayRef.current = false;
        fallbackToSpeech(true);
      }
      return;
    }

    if (playResult && typeof playResult.then === 'function') {
      playResult.then(
        () => {
          if (sessionTokenRef.current === token) {
            pendingFallbackPlayRef.current = false;
            setIsPlaying(true);
          }
        },
        (error: unknown) => {
          if (sessionTokenRef.current !== token) {
            return;
          }
          if (isAbortError(error)) {
            pendingFallbackPlayRef.current = false;
            return;
          }
          if (pendingFallbackPlayRef.current) {
            pendingFallbackPlayRef.current = false;
            fallbackToSpeech(true);
          }
        },
      );
    } else {
      pendingFallbackPlayRef.current = false;
      setIsPlaying(true);
    }
  };

  const handleAudioError = () => {
    if (mode !== 'mp3') {
      return;
    }
    const shouldAutoStart = pendingFallbackPlayRef.current;
    pendingFallbackPlayRef.current = false;
    fallbackToSpeech(shouldAutoStart);
  };

  const handleAudioMetadata = () => {
    const audioElement = audioRef.current;
    if (!audioElement) {
      return;
    }
    if (Number.isFinite(audioElement.duration) && audioElement.duration > 0) {
      setDuration(audioElement.duration);
    }
  };

  const handleAudioTimeUpdate = () => {
    const audioElement = audioRef.current;
    if (!audioElement) {
      return;
    }
    if (
      Number.isFinite(audioElement.currentTime) &&
      audioElement.currentTime >= 0
    ) {
      setCurrentTime(audioElement.currentTime);
    }
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value);
    if (!Number.isFinite(nextTime)) {
      return;
    }
    setCurrentTime(nextTime);
    const audioElement = audioRef.current;
    if (audioElement) {
      try {
        audioElement.currentTime = nextTime;
      } catch {
        // Ignorieren, falls das Medium noch nicht suchbar ist.
      }
    }
  };

  const handleSpeechToggle = () => {
    if (isPlaying) {
      sessionTokenRef.current += 1;
      speechController.stop();
      setIsPlaying(false);
      return;
    }

    const token = sessionTokenRef.current + 1;
    sessionTokenRef.current = token;
    startWebSpeech(token);
  };

  const handleRateChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextRate = clampPlaybackRate(Number(event.target.value));
    if (mode === 'mp3' && audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
    onPlaybackRateChange?.(nextRate);
  };

  const safeMaxDuration = duration > 0 ? duration : 0;
  const clampedCurrentTime = Math.min(currentTime, safeMaxDuration);
  const speechDisabled = !speechSupported || !hasText;

  return (
    <section
      aria-label="Vorlesen"
      className="w-full max-w-full min-w-0 rounded-2xl border px-3 py-2.5 font-sans sm:px-4"
      style={{
        backgroundColor: AUDIO_THEME.surfaceMuted,
        borderColor: AUDIO_THEME.border,
        color: AUDIO_THEME.ink,
      }}
    >
      {mode === 'mp3' ? (
        <audio
          ref={audioRef}
          preload="metadata"
          src={normalizedAudioSrc}
          onLoadedMetadata={handleAudioMetadata}
          onDurationChange={handleAudioMetadata}
          onTimeUpdate={handleAudioTimeUpdate}
          onPlay={() => {
            setIsPlaying(true);
            setErrorMessage(null);
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
          onError={handleAudioError}
        />
      ) : null}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        {mode === 'mp3' ? (
          <button
            type="button"
            onClick={handleMp3Toggle}
            aria-pressed={isPlaying}
            className="inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-85"
            style={{
              backgroundColor: AUDIO_THEME.accent,
              color: AUDIO_THEME.accentInk,
              outlineColor: AUDIO_THEME.accent,
            }}
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Vorlesen</span>
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSpeechToggle}
            disabled={speechDisabled}
            aria-pressed={isPlaying}
            className="inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              backgroundColor: AUDIO_THEME.accent,
              color: AUDIO_THEME.accentInk,
              outlineColor: AUDIO_THEME.accent,
            }}
          >
            {isPlaying ? (
              <>
                <Square className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Stopp</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Vorlesen</span>
              </>
            )}
          </button>
        )}

        <div className="relative inline-flex min-w-0 items-center">
          <select
            aria-label="Wiedergabetempo"
            value={selectedPresetRate}
            onChange={handleRateChange}
            className="chronos-select min-h-12 min-w-12 appearance-none rounded-xl border bg-transparent py-2 pr-9 pl-3.5 text-sm font-medium tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: AUDIO_THEME.border,
              color: AUDIO_THEME.ink,
              outlineColor: AUDIO_THEME.accent,
              appearance: 'none',
              WebkitAppearance: 'none',
              backgroundImage: 'none',
            }}
          >
            {PLAYBACK_RATES.map((rate) => (
              <option key={rate} value={rate}>
                {formatRateLabel(rate)}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 h-4 w-4 shrink-0"
            style={{ color: AUDIO_THEME.inkMuted }}
            aria-hidden="true"
          />
        </div>
      </div>

      {mode === 'mp3' ? (
        <div className="mt-1.5 flex min-w-0 items-center gap-3">
          <span
            className="shrink-0 text-xs tabular-nums"
            style={{ color: AUDIO_THEME.inkMuted }}
          >
            {formatTime(clampedCurrentTime)}
          </span>
          <input
            type="range"
            aria-label="Wiedergabeposition"
            min={0}
            max={safeMaxDuration}
            step={0.1}
            value={clampedCurrentTime}
            disabled={safeMaxDuration <= 0}
            onChange={handleSeek}
            className="min-h-12 min-w-0 flex-1 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            style={{ accentColor: AUDIO_THEME.accent }}
          />
          <span
            className="shrink-0 text-xs tabular-nums"
            style={{ color: AUDIO_THEME.inkMuted }}
          >
            {formatTime(safeMaxDuration)}
          </span>
        </div>
      ) : null}

      {mode === 'speech' && !speechSupported ? (
        <p
          role="status"
          className="mt-2 text-xs leading-relaxed"
          style={{ color: AUDIO_THEME.inkMuted }}
        >
          Vorlesen wird von diesem Browser nicht unterstützt.
        </p>
      ) : null}

      {errorMessage && !(mode === 'speech' && !speechSupported) ? (
        <p
          role="status"
          className="mt-2 text-xs leading-relaxed"
          style={{ color: AUDIO_THEME.inkMuted }}
        >
          {errorMessage}
        </p>
      ) : null}
    </section>
  );
}
