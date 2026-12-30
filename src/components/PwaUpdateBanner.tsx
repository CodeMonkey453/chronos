import { RefreshCw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';

export interface PwaUpdateBannerProps {
  /** Optionaler Ersatz für Tests; nutzt standardmäßig `registerSW` aus `virtual:pwa-register`. */
  registerSwFn?: typeof registerSW;
}

/**
 * Dezenter Update- und Offline-Hinweis am oberen Rand, damit im Onboarding
 * und in den Haupttabs keine unteren Bedienelemente überdeckt werden.
 */
export function PwaUpdateBanner({
  registerSwFn = registerSW,
}: PwaUpdateBannerProps) {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const updateSwRef = useRef<((reloadPage?: boolean) => Promise<void>) | null>(
    null,
  );

  useEffect(() => {
    try {
      updateSwRef.current = registerSwFn({
        onNeedRefresh() {
          setNeedRefresh(true);
        },
        onOfflineReady() {
          setOfflineReady(true);
        },
      });
    } catch {
      // Auf lokalem HTTP ohne Service-Worker-Unterstützung still übergehen.
    }
  }, [registerSwFn]);

  if (!needRefresh && !offlineReady) {
    return null;
  }

  const handleUpdate = () => {
    const updateFn = updateSwRef.current;
    setNeedRefresh(false);
    setOfflineReady(false);
    if (updateFn) {
      void updateFn(true);
    }
  };

  const handleDismiss = () => {
    setNeedRefresh(false);
    setOfflineReady(false);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 z-50 mx-auto w-full max-w-xl px-4"
      style={{ top: 'max(0.75rem, env(safe-area-inset-top))' }}
    >
      <div className="flex flex-col gap-3 rounded-2xl border border-gold/30 bg-navy-deep/95 px-4 py-3 text-paper shadow-[0_10px_30px_rgba(14,21,37,0.35)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0 flex-1 text-sm leading-snug text-paper">
          {needRefresh
            ? 'Eine neue Version von Chronos ist verfügbar.'
            : 'Chronos ist jetzt auch offline verfügbar.'}
        </p>

        <div className="flex shrink-0 items-center justify-end gap-2">
          {needRefresh ? (
            <>
              <button
                type="button"
                onClick={handleDismiss}
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3.5 text-sm font-medium text-paper/85 transition-colors hover:bg-white/10 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Später
              </button>
              <button
                type="button"
                onClick={handleUpdate}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-gold px-4 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
              >
                <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Aktualisieren</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Hinweis schließen"
              className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-gold/35 bg-gold/15 px-3.5 text-sm font-medium text-gold-bright transition-colors hover:bg-gold/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span>Verstanden</span>
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
