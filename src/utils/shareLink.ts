/**
 * Baut eine kanonische HashRouter-URL für das direkte Teilen (z. B. `#/pfade?land=italien`).
 */
export function buildShareUrl(hashPath: string): string {
  const normalized = hashPath.startsWith('/') ? hashPath : `/${hashPath}`;
  if (typeof window === 'undefined') {
    return `#${normalized}`;
  }
  const { origin, pathname } = window.location;
  return `${origin}${pathname}#${normalized}`;
}

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

/**
 * Teilt eine URL über die native Web-Share-API (Handy), sonst über die Zwischenablage
 * inkl. sicherem Fallback für unverschlüsseltes `http://<LAN-IP>`.
 */
export async function shareOrCopyLink(params: {
  title: string;
  text?: string;
  url: string;
}): Promise<ShareOutcome> {
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    try {
      await navigator.share({
        title: params.title,
        text: params.text,
        url: params.url,
      });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'cancelled';
      }
      // Fällt bei Ablehnung/Desktop sauber auf Zwischenablage zurück.
    }
  }

  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(params.url);
      return 'copied';
    } catch {
      // Fallback via verstecktem Textfeld für LAN-HTTP.
    }
  }

  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = params.url;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand?.('copy') ?? false;
      document.body.removeChild(textarea);
      return copied ? 'copied' : 'failed';
    } catch {
      return 'failed';
    }
  }

  return 'failed';
}
