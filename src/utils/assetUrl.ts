/**
 * Löst relative Asset-Pfade (z. B. `images/motifs/antike.svg` oder `audio/intro.mp3`)
 * gegen Vite's `BASE_URL` auf, ohne doppelte Slashes (`//`) zu erzeugen.
 */
export function resolveAssetUrl(
  relativePath: string,
  baseUrl: string = import.meta.env.BASE_URL,
): string {
  const trimmedPath = relativePath.trim();
  if (trimmedPath.length === 0) {
    return baseUrl;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const normalizedPath = trimmedPath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}
