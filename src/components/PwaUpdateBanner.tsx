import { RefreshCw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';

export interface PwaUpdateBannerProps {
  /** Optionaler Ersatz für Tests; nutzt standardmäßig `registerSW` aus `virtual:pwa-register`. */
  registerSwFn?: typeof registerSW;
}

/**
 * Dezenter redaktioneller Update- und Offline-Hinweis für `registerType: 'prompt'`.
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
      className="fixed inset-x-0 z-50 mx-auto w-full max-w-lg px-4"
      style={{ bottom: 'calc(4.75rem + env(safe-area-inset-bottom))' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-surface/98 px-4 py-3 text-ink shadow-[0_6px_24px_rgba(24,23,21,0.12)] backdrop-blur-md">
        <p className="min-w-0 flex-1 text-sm leading-snug text-ink">
          {needRefresh
            ? 'Eine neue Version von Chronos ist verfügbar.'
            : 'Chronos ist jetzt auch offline verfügbar.'}
        </p>

        <div className="flex shrink-0 items-center gap-2">
          {needRefresh ? (
            <>
              <button
                type="button"
                onClick={handleDismiss}
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-hairline bg-paper px-3.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Später
              </button>
              <button
                type="button"
                onClick={handleUpdate}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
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
              className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-hairline bg-paper px-3.5 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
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
