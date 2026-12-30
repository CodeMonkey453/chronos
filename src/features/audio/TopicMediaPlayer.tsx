import {
  Check,
  ChevronDown,
  Download,
  Film,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import type { TopicMediaPack } from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';

export interface TopicMediaPlayerProps {
  pack: TopicMediaPack;
  onStartQuiz?: (quizPathId: string) => void;
  className?: string;
}

const SPEED_OPTIONS = [1, 1.25, 1.5] as const;
const AUDIO_CACHE_NAME = 'chronos-audio-mp3';
const VIDEO_CACHE_NAME = 'chronos-media-video';

type OfflineSaveState = 'idle' | 'saving' | 'saved' | 'unsupported' | 'error';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const rounded = Math.floor(seconds);
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function getCacheStorageSafely(): CacheStorage | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    if ('caches' in window && window.caches) {
      return window.caches;
    }
  } catch {
    return null;
  }
  return null;
}

function safePause(el: HTMLAudioElement | null): void {
  if (!el) {
    return;
  }
  try {
    el.pause();
  } catch {
    // Ignorieren in Headless-/jsdom-Umgebungen.
  }
}

async function isUrlCached(
  cacheName: string,
  url: string,
): Promise<boolean> {
  const cacheStorage = getCacheStorageSafely();
  if (!cacheStorage) {
    return false;
  }
  try {
    const cache = await cacheStorage.open(cacheName);
    const match = await cache.match(url);
    return match !== undefined;
  } catch {
    return false;
  }
}

/**
 * Wiederverwendbarer Themen-Paket-Player für NotebookLM-Podcasts und Erklärvideos.
 * Nutzt `preload="none"`, liegt außerhalb des Workbox-Precaches und unterstützt
 * gezieltes Offline-Caching (`CacheFirst`, defensiv auf unverschlüsseltem HTTP).
 */
export function TopicMediaPlayer({
  pack,
  onStartQuiz,
  className = '',
}: TopicMediaPlayerProps) {
  const hasAudio = pack.status === 'available' && Boolean(pack.audio);
  const hasVideo = pack.status === 'available' && Boolean(pack.video);
  const initialTab: 'audio' | 'video' = hasAudio ? 'audio' : 'video';

  const [activeTab, setActiveTab] = useState<'audio' | 'video'>(initialTab);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [audioCacheState, setAudioCacheState] =
    useState<OfflineSaveState>('idle');
  const [videoCacheState, setVideoCacheState] =
    useState<OfflineSaveState>('idle');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const audioUrl = pack.audio ? resolveAssetUrl(pack.audio.src) : '';
  const videoUrl = pack.video ? resolveAssetUrl(pack.video.src) : '';
  const videoPosterUrl = pack.video?.posterSrc
    ? resolveAssetUrl(pack.video.posterSrc)
    : undefined;

  useEffect(() => {
    setActiveTab(hasAudio ? 'audio' : 'video');
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(null);
    setVideoError(null);
    safePause(audioRef.current);
  }, [pack.id, hasAudio]);

  useEffect(() => {
    const cacheStorage = getCacheStorageSafely();
    if (!cacheStorage) {
      setAudioCacheState('unsupported');
      setVideoCacheState('unsupported');
      return;
    }

    let cancelled = false;
    if (hasAudio && audioUrl) {
      void isUrlCached(AUDIO_CACHE_NAME, audioUrl).then((cached) => {
        if (!cancelled) {
          setAudioCacheState(cached ? 'saved' : 'idle');
        }
      });
    }
    if (hasVideo && videoUrl) {
      void isUrlCached(VIDEO_CACHE_NAME, videoUrl).then((cached) => {
        if (!cancelled) {
          setVideoCacheState(cached ? 'saved' : 'idle');
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [hasAudio, hasVideo, audioUrl, videoUrl]);

  useEffect(() => {
    const el = audioRef.current;
    if (el) {
      el.playbackRate = playbackRate;
    }
  }, [playbackRate, audioUrl]);

  useEffect(() => {
    if (!hasAudio || typeof navigator === 'undefined' || !('mediaSession' in navigator)) {
      return;
    }
    try {
      const mediaSession = navigator.mediaSession;
      if (typeof MediaMetadata !== 'undefined') {
        mediaSession.metadata = new MediaMetadata({
          title: pack.title,
          artist: 'Chronos Geschichte',
          album: 'Themen-Hörfolgen',
        });
      }
      mediaSession.setActionHandler('play', () => {
        const el = audioRef.current;
        if (el) {
          void el.play().then(
            () => setIsPlaying(true),
            () => setIsPlaying(false),
          );
        }
      });
      mediaSession.setActionHandler('pause', () => {
        safePause(audioRef.current);
        setIsPlaying(false);
      });
      mediaSession.setActionHandler('seekbackward', () => {
        const el = audioRef.current;
        if (el) {
          el.currentTime = Math.max(0, el.currentTime - 15);
          setCurrentTime(el.currentTime);
        }
      });
      mediaSession.setActionHandler('seekforward', () => {
        const el = audioRef.current;
        if (el) {
          const max = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : el.currentTime + 15;
          el.currentTime = Math.min(max, el.currentTime + 15);
          setCurrentTime(el.currentTime);
        }
      });
    } catch {
      // Media Session nicht auf jedem Browser verfügbar.
    }
  }, [hasAudio, pack.title]);

  useEffect(() => {
    return () => {
      safePause(audioRef.current);
    };
  }, []);

  if (pack.status !== 'available' || (!hasAudio && !hasVideo)) {
    return (
      <section
        aria-label={pack.title}
        className={`rounded-2xl border border-hairline bg-stone-subtle/80 px-5 py-5 text-ink ${className}`}
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy/8 text-navy">
            <Headphones className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
              Themen-Hörfolge &amp; Erklärvideo
            </p>
            <h3 className="font-serif text-xl font-semibold leading-snug text-ink">
              {pack.title}
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              {pack.preparationNote ??
                'Dieses kompakte Themen-Paket (ca. 5–7 Minuten) befindet sich in Vorbereitung.'}
            </p>
            {pack.expectedDropPaths &&
            (pack.expectedDropPaths.audio || pack.expectedDropPaths.video) ? (
              <p className="text-xs leading-relaxed text-ink-muted/90">
                Zielpfade für manuelles Ablegen:{' '}
                {[
                  pack.expectedDropPaths.audio
                    ? `public/${pack.expectedDropPaths.audio}`
                    : null,
                  pack.expectedDropPaths.video
                    ? `public/${pack.expectedDropPaths.video}`
                    : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            ) : null}
            <p className="pt-1 text-[11px] leading-relaxed text-ink-muted">
              {pack.aiDisclosure}
            </p>
          </div>
        </div>
      </section>
    );
  }

  const toggleAudioPlay = () => {
    const el = audioRef.current;
    if (!el) {
      return;
    }
    if (isPlaying) {
      safePause(el);
      setIsPlaying(false);
      return;
    }
    setAudioError(null);
    el.playbackRate = playbackRate;
    let res: Promise<void> | undefined;
    try {
      res = el.play();
    } catch {
      setIsPlaying(false);
      setAudioError('Die Audiodatei konnte nicht gestartet werden.');
      return;
    }
    if (res && typeof res.then === 'function') {
      res.then(
        () => setIsPlaying(true),
        (err: unknown) => {
          setIsPlaying(false);
          if (err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'AbortError') {
            return;
          }
          setAudioError('Die Audiodatei konnte nicht abgespielt werden.');
        },
      );
    } else {
      setIsPlaying(true);
    }
  };

  const skipAudio = (deltaSeconds: number) => {
    const el = audioRef.current;
    const baseTime = el && Number.isFinite(el.currentTime) ? el.currentTime : currentTime;
    const maxTime = el && Number.isFinite(el.duration) && el.duration > 0 ? el.duration : duration > 0 ? duration : baseTime + Math.max(0, deltaSeconds);
    const next = Math.min(maxTime, Math.max(0, baseTime + deltaSeconds));
    setCurrentTime(next);
    if (el) {
      try {
        el.currentTime = next;
      } catch {
        // Ignorieren, falls das Medium noch nicht suchbar ist.
      }
    }
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    if (!Number.isFinite(next)) {
      return;
    }
    setCurrentTime(next);
    if (audioRef.current) {
      try {
        audioRef.current.currentTime = next;
      } catch {
        // Ignorieren, falls das Medium noch nicht suchbar ist.
      }
    }
  };

  const handleSaveOffline = async (
    kind: 'audio' | 'video',
    url: string,
  ) => {
    const setState = kind === 'audio' ? setAudioCacheState : setVideoCacheState;
    const cacheName = kind === 'audio' ? AUDIO_CACHE_NAME : VIDEO_CACHE_NAME;
    const cacheStorage = getCacheStorageSafely();
    if (!cacheStorage) {
      setState('unsupported');
      return;
    }
    setState('saving');
    try {
      const cache = await cacheStorage.open(cacheName);
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      await cache.put(url, response.clone());
      setState('saved');
    } catch {
      setState('error');
    }
  };

  const renderOfflineButton = (
    kind: 'audio' | 'video',
    url: string,
    fileSizeLabel: string,
    state: OfflineSaveState,
  ) => {
    const disabled = state === 'saving' || state === 'saved' || state === 'unsupported';
    const label =
      state === 'saved'
        ? 'Offline gespeichert'
        : state === 'saving'
          ? 'Speichert …'
          : state === 'unsupported'
            ? 'Offline-Speicher nur über HTTPS'
            : state === 'error'
              ? 'Erneut versuchen'
              : `Offline speichern (${fileSizeLabel})`;

    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => void handleSaveOffline(kind, url)}
        className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
          state === 'saved'
            ? 'border-gold/50 bg-gold/15 text-gold-bright'
            : state === 'unsupported'
              ? 'border-white/15 bg-white/5 text-paper/60'
              : 'border-white/20 bg-white/10 text-paper hover:bg-white/16'
        }`}
      >
        {state === 'saved' ? (
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>
    );
  };

  const showAudio = hasAudio && (!hasVideo || activeTab === 'audio');
  const showVideo = hasVideo && (!hasAudio || activeTab === 'video');

  return (
    <section
      aria-label={pack.title}
      className={`overflow-hidden rounded-3xl bg-navy-deep text-paper shadow-[0_18px_40px_rgba(14,21,37,0.22)] ${className}`}
    >
      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
              Themen-Paket · Hörfolge &amp; Erklärvideo
            </p>
            <h3 className="break-words font-serif text-2xl font-semibold leading-tight text-paper">
              {pack.title}
            </h3>
            <p className="text-sm leading-relaxed text-paper/75">
              {pack.subtitle}
            </p>
          </div>

          {hasAudio && hasVideo ? (
            <div
              role="tablist"
              aria-label="Medienformat wählen"
              className="inline-flex shrink-0 self-start rounded-xl border border-white/15 bg-white/6 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'audio'}
                onClick={() => setActiveTab('audio')}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'audio'
                    ? 'bg-gold text-navy-deep'
                    : 'text-paper/80 hover:text-paper'
                }`}
              >
                <Headphones className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Podcast · {pack.audio?.durationLabel}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'video'}
                onClick={() => {
                  safePause(audioRef.current);
                  setIsPlaying(false);
                  setActiveTab('video');
                }}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'video'
                    ? 'bg-gold text-navy-deep'
                    : 'text-paper/80 hover:text-paper'
                }`}
              >
                <Film className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Video · {pack.video?.durationLabel}</span>
              </button>
            </div>
          ) : null}
        </div>

        {showAudio && pack.audio ? (
          <div className="space-y-4 rounded-2xl border border-white/12 bg-white/6 p-4">
            <audio
              ref={audioRef}
              preload="none"
              src={audioUrl}
              onLoadedMetadata={() => {
                const el = audioRef.current;
                if (el && Number.isFinite(el.duration) && el.duration > 0) {
                  setDuration(el.duration);
                }
              }}
              onTimeUpdate={() => {
                const el = audioRef.current;
                if (el && Number.isFinite(el.currentTime) && el.currentTime >= 0) {
                  setCurrentTime(el.currentTime);
                }
              }}
              onEnded={() => setIsPlaying(false)}
              onError={() => {
                setIsPlaying(false);
                setAudioError('Die Audiodatei konnte nicht geladen werden.');
              }}
            />

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={toggleAudioPlay}
                aria-label={isPlaying ? 'Podcast pausieren' : 'Podcast abspielen'}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep shadow-[0_6px_16px_rgba(200,162,74,0.3)] transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Play className="h-5 w-5 translate-x-0.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => skipAudio(-15)}
                aria-label="15 Sekunden zurück"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-xl border border-white/18 bg-white/8 px-2.5 text-xs font-semibold tabular-nums text-paper hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>15</span>
              </button>

              <button
                type="button"
                onClick={() => skipAudio(15)}
                aria-label="15 Sekunden vor"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-xl border border-white/18 bg-white/8 px-2.5 text-xs font-semibold tabular-nums text-paper hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>15</span>
              </button>

              <div className="min-w-[140px] flex-1 space-y-1">
                <input
                  type="range"
                  aria-label="Wiedergabeposition"
                  min={0}
                  max={duration > 0 ? duration : 1}
                  step={1}
                  value={Math.min(currentTime, duration > 0 ? duration : 1)}
                  onChange={handleSeek}
                  className="h-2 w-full cursor-pointer accent-gold"
                />
                <div className="flex items-center justify-between text-[11px] font-medium tabular-nums text-paper/70">
                  <span>{formatTime(currentTime)}</span>
                  <span>
                    {duration > 0 ? formatTime(duration) : pack.audio.durationLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-3">
              <div
                className="inline-flex items-center gap-1"
                role="group"
                aria-label="Abspieltempo"
              >
                {SPEED_OPTIONS.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    aria-pressed={playbackRate === rate}
                    onClick={() => setPlaybackRate(rate)}
                    className={`min-h-10 min-w-11 rounded-lg px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                      playbackRate === rate
                        ? 'bg-gold/22 text-gold-bright ring-1 ring-gold/50'
                        : 'text-paper/75 hover:bg-white/10 hover:text-paper'
                    }`}
                  >
                    {rate}×
                  </button>
                ))}
              </div>

              {renderOfflineButton(
                'audio',
                audioUrl,
                pack.audio.fileSizeLabel,
                audioCacheState,
              )}
            </div>

            {audioError ? (
              <p className="text-xs font-medium text-amber-200">{audioError}</p>
            ) : null}
          </div>
        ) : null}

        {showVideo && pack.video ? (
          <div className="space-y-3 rounded-2xl border border-white/12 bg-white/6 p-3.5 sm:p-4">
            <video
              controls
              playsInline
              preload="none"
              poster={videoPosterUrl}
              onError={() =>
                setVideoError('Das Erklärvideo konnte nicht geladen werden.')
              }
              className="aspect-video w-full overflow-hidden rounded-xl bg-black/50"
            >
              <source src={videoUrl} type="video/mp4" />
            </video>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <p className="text-xs text-paper/75">
                Erklärvideo · {pack.video.durationLabel} · 16:9 Deutsch
              </p>
              {renderOfflineButton(
                'video',
                videoUrl,
                pack.video.fileSizeLabel,
                videoCacheState,
              )}
            </div>
            {videoError ? (
              <p className="text-xs font-medium text-amber-200">{videoError}</p>
            ) : null}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 border-t border-white/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] leading-relaxed text-paper/68">
            {pack.aiDisclosure}
          </p>

          {onStartQuiz ? (
            <button
              type="button"
              onClick={() => onStartQuiz(pack.quizPathId)}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep shadow-[0_6px_16px_rgba(200,162,74,0.28)] transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Gehörtes testen</span>
            </button>
          ) : null}
        </div>

        <details className="group rounded-2xl border border-white/12 bg-white/4 px-4 py-3">
          <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-paper">
            <span>Kurz-Zusammenfassung &amp; Quellen</span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-gold-bright transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-3 space-y-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-paper/80">
            <ul className="list-disc space-y-1.5 pl-4">
              {pack.summaryBullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            {pack.sources.length > 0 ? (
              <div className="space-y-1.5 pt-1">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
                  Quellengrundlage
                </p>
                <ul className="space-y-1">
                  {pack.sources.map((src) => (
                    <li key={src.id}>
                      <span className="font-semibold text-paper">
                        {src.author}:
                      </span>{' '}
                      {src.url ? (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="underline decoration-gold/50 underline-offset-2 hover:text-gold-bright"
                        >
                          {src.title}
                        </a>
                      ) : (
                        <span>{src.title}</span>
                      )}
                      {src.passage ? ` (${src.passage})` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </details>
      </div>
    </section>
  );
}
