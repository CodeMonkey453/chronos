import { Film, X } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl.ts';
import { useCloseWatcher } from '../utils/useCloseWatcher.ts';

export interface ChronosIntroVideoModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Optionales, niemals automatisch startendes Erklärvideo (ca. 85 Sek., 720p).
 * Liegt außerhalb des sofortigen Workbox-Precaches und wird per CacheFirst gestreamt.
 */
export function ChronosIntroVideoModal({
  open,
  onClose,
}: ChronosIntroVideoModalProps) {
  useCloseWatcher(open, onClose);

  if (!open) {
    return null;
  }

  return (
    <div
      data-testid="intro-video-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/92 p-4 backdrop-blur-xs"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chronos Vorstellungsvideo"
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-gold/35 bg-navy text-paper shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <Film className="h-4 w-4 shrink-0 text-gold-bright" aria-hidden="true" />
            <p className="min-w-0 truncate font-serif text-base font-semibold text-paper">
              Chronos kennenlernen (ca. 85 Sek.)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Videoansicht schließen"
            className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-paper transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-black/50 p-3 sm:p-4">
          <video
            controls
            preload="none"
            playsInline
            poster={resolveAssetUrl('images/chronos-intro-poster.webp')}
            src={resolveAssetUrl('media/chronos-intro.mp4')}
            className="mx-auto aspect-video max-h-[68dvh] w-full rounded-xl bg-navy-deep object-contain"
          >
            Dein Browser unterstützt die Videowiedergabe nicht.
          </video>
        </div>

        <div
          className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-paper/80"
          style={{
            paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
          }}
        >
          <span className="inline-flex items-center rounded-full border border-gold/40 bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-gold-bright">
            Erklärvideo (KI-Stimme &amp; KI-Szenen + echte App-Ansichten)
          </span>
          <p className="text-xs text-paper/75">
            Wird erst beim Abspielen geladen (ca. 5,0 MiB).
          </p>
        </div>
      </div>
    </div>
  );
}
