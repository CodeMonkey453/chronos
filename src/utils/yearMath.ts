import type { HistoricalYear } from '../types/domain.ts';

/**
 * Prüft, dass ein historisches Jahr eine Ganzzahl ungleich 0 ist.
 * Das Jahr 0 existiert in der historischen Zeitrechnung nicht.
 */
export function assertValidHistoricalYear(year: number): void {
  if (!Number.isInteger(year) || year === 0) {
    throw new RangeError(
      `Ungültiges historisches Jahr: ${String(year)}. Es sind nur Ganzzahlen ungleich 0 erlaubt (Jahr 0 existiert nicht).`,
    );
  }
}

/**
 * Wandelt ein historisches Jahr (ohne Jahr 0) in ein astronomisches Jahr um:
 *  1 n. Chr. ->  1
 *  1 v. Chr. ->  0
 *  2 v. Chr. -> -1
 * 49 v. Chr. -> -48
 */
export function yearToAstronomical(year: HistoricalYear): number {
  assertValidHistoricalYear(year);
  return year > 0 ? year : year + 1;
}

/**
 * Wandelt ein astronomisches Jahr zurück in ein historisches Jahr (niemals 0):
 *  1 ->  1 (1 n. Chr.)
 *  0 -> -1 (1 v. Chr.)
 * -1 -> -2 (2 v. Chr.)
 */
export function astronomicalToYear(astroYear: number): HistoricalYear {
  if (!Number.isInteger(astroYear)) {
    throw new RangeError(
      `Ungültiges astronomisches Jahr: ${String(astroYear)}. Nur Ganzzahlen sind erlaubt.`,
    );
  }
  return astroYear > 0 ? astroYear : astroYear - 1;
}

/**
 * Berechnet den absoluten Jahresabstand ohne Jahr 0.
 * Beispiel: yearDistance(-1, 1) === 1.
 */
export function yearDistance(
  yearA: HistoricalYear,
  yearB: HistoricalYear,
): number {
  return Math.abs(yearToAstronomical(yearA) - yearToAstronomical(yearB));
}

/**
 * Addiert eine ganze Zahl an Jahren unter Überspringen des nicht existierenden Jahres 0.
 */
export function addHistoricalYears(
  year: HistoricalYear,
  delta: number,
): HistoricalYear {
  if (!Number.isInteger(delta)) {
    throw new RangeError(
      `Ungültige Jahresdifferenz: ${String(delta)}. Nur Ganzzahlen sind erlaubt.`,
    );
  }
  return astronomicalToYear(yearToAstronomical(year) + delta);
}

export interface FormatHistoricalYearOptions {
  /** Bei false wird „n. Chr.“ ab dem Jahr 1000 weggelassen (Standard: true). */
  alwaysIncludeEra?: boolean;
}

/**
 * Formatiert ein historisches Jahr auf Deutsch.
 * Beispiel: -49 -> "49 v. Chr.", 800 -> "800 n. Chr.".
 */
export function formatHistoricalYear(
  year: HistoricalYear,
  options?: FormatHistoricalYearOptions,
): string {
  assertValidHistoricalYear(year);
  if (year < 0) {
    return `${Math.abs(year)} v. Chr.`;
  }
  const alwaysIncludeEra = options?.alwaysIncludeEra ?? true;
  if (!alwaysIncludeEra && year >= 1000) {
    return `${year}`;
  }
  return `${year} n. Chr.`;
}
