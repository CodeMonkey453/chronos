import { useEffect, useRef } from 'react';

interface CloseWatcherInstance {
  addEventListener(type: 'close', listener: () => void): void;
  removeEventListener(type: 'close', listener: () => void): void;
  destroy(): void;
}

type CloseWatcherConstructor = new () => CloseWatcherInstance;

function getCloseWatcherConstructor(): CloseWatcherConstructor | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const candidate: unknown = Reflect.get(window, 'CloseWatcher');
  return typeof candidate === 'function'
    ? (candidate as CloseWatcherConstructor)
    : null;
}

/**
 * Bindet die CloseWatcher-API (Android-Zurück-Taste für Drawers und Lightboxen)
 * mit sauberem Fallback auf die Escape-Taste.
 */
export function useCloseWatcher(active: boolean, onClose: () => void): void {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!active || typeof window === 'undefined') {
      return;
    }

    const CloseWatcherCtor = getCloseWatcherConstructor();
    if (CloseWatcherCtor) {
      let watcher: CloseWatcherInstance | null = null;
      const handleClose = () => {
        onCloseRef.current();
      };

      try {
        watcher = new CloseWatcherCtor();
        watcher.addEventListener('close', handleClose);
      } catch {
        watcher = null;
      }

      if (watcher) {
        const activeWatcher = watcher;
        return () => {
          activeWatcher.removeEventListener('close', handleClose);
          try {
            activeWatcher.destroy();
          } catch {
            // Bereits vom Browser geschlossen.
          }
        };
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active]);
}
