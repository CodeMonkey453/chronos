export type HapticKind = 'success' | 'error' | 'tap';

const HAPTIC_PATTERNS: Record<HapticKind, number | number[]> = {
  tap: 10,
  success: [15, 40, 25],
  error: [30, 35, 30],
};

/**
 * Löst eine defensive Vibrationsrückmeldung auf unterstützten Geräten aus.
 * Beachtet die Nutzereinstellung und fängt fehlende APIs oder Laufzeitfehler ab.
 */
export function triggerHaptic(kind: HapticKind, enabled: boolean): void {
  if (!enabled) {
    return;
  }
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return;
  }
  try {
    navigator.vibrate(HAPTIC_PATTERNS[kind]);
  } catch {
    // Haptik ist optional und darf niemals die Nutzerführung unterbrechen.
  }
}
