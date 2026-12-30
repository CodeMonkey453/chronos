let fallbackCounter = 0;

function bytesToUuid(bytes: Uint8Array): string {
  // RFC 4122 Version 4 Bits setzen
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex: string[] = [];
  for (let i = 0; i < bytes.length; i += 1) {
    hex.push(bytes[i].toString(16).padStart(2, '0'));
  }

  return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10, 16).join('')}`;
}

function createTimestampFallbackId(): string {
  fallbackCounter = (fallbackCounter + 1) % 0xfffff;
  const nowHex = Date.now().toString(16).padStart(12, '0');
  const counterHex = fallbackCounter.toString(16).padStart(5, '0');
  const randA = Math.floor(Math.random() * 0xffffffff)
    .toString(16)
    .padStart(8, '0');
  const randB = Math.floor(Math.random() * 0xffffffff)
    .toString(16)
    .padStart(8, '0');
  return `${nowHex.slice(-8)}-${nowHex.slice(0, 4)}-4${counterHex.slice(0, 3)}-${randA.slice(0, 4)}-${counterHex.slice(3, 5)}${randA.slice(4, 8)}${randB.slice(0, 6)}`;
}

/**
 * Erzeugt eine eindeutige ID ohne Abhängigkeit von HTTPS-only-APIs.
 * Nutzt `crypto.randomUUID()` nur falls verfügbar, sonst `getRandomValues()`
 * (funktioniert auch unter http://<LAN-IP>) oder einen Zeitstempel-Fallback.
 */
export function createId(prefix?: string): string {
  const cryptoApi = globalThis.crypto;
  let rawId: string | null = null;

  if (cryptoApi && typeof cryptoApi.randomUUID === 'function') {
    try {
      rawId = cryptoApi.randomUUID();
    } catch {
      rawId = null;
    }
  }

  if (rawId === null && cryptoApi && typeof cryptoApi.getRandomValues === 'function') {
    try {
      const bytes = new Uint8Array(16);
      cryptoApi.getRandomValues(bytes);
      rawId = bytesToUuid(bytes);
    } catch {
      rawId = null;
    }
  }

  if (rawId === null) {
    rawId = createTimestampFallbackId();
  }

  return prefix ? `${prefix}_${rawId}` : rawId;
}
