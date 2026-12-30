/**
 * Erzeugt einen deterministischen 32-Bit-Hash (FNV-1a) aus einem String.
 */
function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Deterministische Durchmischung ohne Math.random(), damit Renderings stabil
 * und Tests reproduzierbar bleiben. Wenn möglich, entspricht das Ergebnis nicht
 * der forbiddenOrderIds-Reihenfolge.
 */
export function deterministicShuffle<T>(
  items: readonly T[],
  seed: string,
  getId: (item: T) => string,
  forbiddenOrderIds?: readonly string[],
): T[] {
  const result = items.slice();
  if (result.length <= 1) {
    return result;
  }

  let state = hashString(seed) || 1;
  const nextUint = (): number => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state;
  };

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = nextUint() % (i + 1);
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }

  const matchesForbidden =
    forbiddenOrderIds !== undefined &&
    forbiddenOrderIds.length === result.length &&
    result.every((item, idx) => getId(item) === forbiddenOrderIds[idx]);

  if (matchesForbidden) {
    const first = result.shift();
    if (first !== undefined) {
      result.push(first);
    }
  }

  return result;
}

/**
 * Deterministische Durchmischung von Auswahloptionen pro Frage-ID.
 * Hält Renderings stabil und verhindert, dass eine feste Position (z. B. A)
 * dauerhaft bevorzugt wird.
 */
export function getShuffledChoiceOptions<T extends { id: string }>(
  options: readonly T[],
  questionId: string,
): T[] {
  return deterministicShuffle(
    options,
    `${questionId}:options`,
    (option) => option.id,
  );
}
