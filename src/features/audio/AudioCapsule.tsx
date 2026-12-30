import { Pause, Play, Square, Volume2 } from 'lucide-react';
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

export interface AudioCapsuleProps {
  label: string;
  text: string;
  audioSrc?: string;
  playbackRate: number;
  onPlaybackRateChange?: (rate: number) => void;
  className?: string;
}

function formatCompactTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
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

function getNextRate(rate: number): PlaybackRate {
  const current = snapToPresetRate(rate);
  const index = PLAYBACK_RATES.indexOf(current);
  return PLAYBACK_RATES[(index + 1) % PLAYBACK_RATES.length] ?? 1;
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
 * Kompakte, einzeilige Audio-Kapsel für Timeline-Intros und Museums-Kurzführungen.
 * 2-stufig: lokale MP3 (Play/Pause, feiner Fortschrittsstrich, Tempo-Zyklus)
 * oder Web Speech `de-DE` (ausschließlich Start/Stopp und Tempo, ohne Fortschrittsbalken/Pause).
 */
export function AudioCapsule({
  label,
  text,
  audioSrc,
  playbackRate,
  onPlaybackRateChange,
  className = '',
}: AudioCapsuleProps) {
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
      setErrorMessage('Vorlesen wird nicht unterstützt.');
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

  const handleCycleRate = () => {
    const nextRate = getNextRate(selectedPresetRate);
    if (mode === 'mp3' && audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
    onPlaybackRateChange?.(nextRate);
  };

  const safeMaxDuration = duration > 0 ? duration : 0;
  const clampedCurrentTime = Math.min(currentTime, safeMaxDuration);
  const progressPercent =
    safeMaxDuration > 0 ? (clampedCurrentTime / safeMaxDuration) * 100 : 0;
  const speechDisabled = !speechSupported || !hasText;

  const metaText =
    safeMaxDuration > 0
      ? isPlaying || clampedCurrentTime > 0
        ? `${formatCompactTime(clampedCurrentTime)} / ${formatCompactTime(safeMaxDuration)}`
        : `${label} · ${formatCompactTime(safeMaxDuration)}`
      : label;

  return (
    <div className={`inline-flex max-w-full min-w-0 flex-col gap-1 ${className}`}>
      <div
        role="group"
        aria-label={`${label} Audio`}
        className="inline-flex min-h-12 max-w-full min-w-0 flex-wrap items-center gap-1.5 rounded-full border border-hairline bg-surface/95 px-1.5 py-0 text-ink shadow-[0_2px_8px_rgba(18,24,38,0.04)] sm:flex-nowrap"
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

        {mode === 'mp3' ? (
          <button
            type="button"
            onClick={handleMp3Toggle}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? `${label} pausieren` : `${label} anhören`}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full pr-2.5 pl-1.5 text-xs font-semibold text-ink transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-gold-bright">
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play
                  className="h-3.5 w-3.5 translate-x-[0.5px]"
                  aria-hidden="true"
                />
              )}
            </span>
            <span className="whitespace-nowrap tabular-nums">{metaText}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSpeechToggle}
            disabled={speechDisabled}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? `${label} stoppen` : `${label} vorlesen`}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full pr-2.5 pl-1.5 text-xs font-semibold text-ink transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-gold-bright">
              {isPlaying ? (
                <Square className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
            <span className="whitespace-nowrap">{isPlaying ? 'Stopp' : label}</span>
          </button>
        )}

        {mode === 'mp3' ? (
          <div className="relative flex min-w-8 flex-1 items-center sm:w-20 sm:flex-none">
            <div
              aria-hidden="true"
              className="pointer-events-none h-1 w-full overflow-hidden rounded-full bg-stone-subtle"
            >
              <div
                className="h-full rounded-full bg-bronze transition-[width] duration-150"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <input
              type="range"
              aria-label={`${label} Wiedergabeposition`}
              min={0}
              max={safeMaxDuration}
              step={0.1}
              value={clampedCurrentTime}
              disabled={safeMaxDuration <= 0}
              onChange={handleSeek}
              className="absolute inset-x-0 h-12 w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
          </div>
        ) : null}

        <button
          type="button"
          onClick={handleCycleRate}
          aria-label={`Wiedergabetempo ändern (aktuell ${selectedPresetRate}×)`}
          className="inline-flex min-h-12 min-w-11 shrink-0 items-center justify-center rounded-full px-2 text-xs font-semibold tabular-nums text-ink-muted transition-colors hover:bg-stone-subtle/70 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {selectedPresetRate}×
        </button>
      </div>

      {errorMessage ? (
        <p role="status" className="px-2 text-[11px] text-ink-muted">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
