import type { LocalDateString } from '../types/domain.ts';

const MS_PER_DAY = 86_400_000;
const LOCAL_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function pad4(value: number): string {
  return String(value).padStart(4, '0');
}

/**
 * Gibt das lokale Kalenderdatum als YYYY-MM-DD nach Gerätezeit zurück.
 */
export function getTodayLocalDate(date: Date = new Date()): LocalDateString {
  return `${pad4(date.getFullYear())}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/**
 * Validiert und zerlegt ein Datum im Format YYYY-MM-DD.
 * Lehnt nicht existierende Kalenderdaten (z. B. 2026-02-30) mit RangeError ab.
 */
export function parseLocalDate(dateStr: LocalDateString): {
  year: number;
  month: number;
  day: number;
} {
  const match = LOCAL_DATE_PATTERN.exec(dateStr);
  if (!match) {
    throw new RangeError(
      `Ungültiges lokales Datumsformat: "${dateStr}". Erwartet wird YYYY-MM-DD.`,
    );
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    throw new RangeError(`Ungültiges Kalenderdatum: "${dateStr}".`);
  }

  return { year, month, day };
}

function toUtcDayNumber(dateStr: LocalDateString): number {
  const { year, month, day } = parseLocalDate(dateStr);
  return Date.UTC(year, month - 1, day) / MS_PER_DAY;
}

/**
 * Berechnet die Differenz in vollen Tagen (toDate - fromDate) über Date.UTC.
 * Vollständig immun gegen Sommer- und Winterzeitumstellungen.
 */
export function diffLocalDays(
  fromDate: LocalDateString,
  toDate: LocalDateString,
): number {
  return Math.round(toUtcDayNumber(toDate) - toUtcDayNumber(fromDate));
}

/**
 * Addiert ganze Tage zu einem lokalen YYYY-MM-DD-Datum über Date.UTC.
 */
export function addLocalDays(
  dateStr: LocalDateString,
  days: number,
): LocalDateString {
  if (!Number.isInteger(days)) {
    throw new RangeError(
      `Ungültige Tagesanzahl: ${String(days)}. Nur Ganzzahlen sind erlaubt.`,
    );
  }
  const { year, month, day } = parseLocalDate(dateStr);
  const target = new Date(Date.UTC(year, month - 1, day + days));
  return `${pad4(target.getUTCFullYear())}-${pad2(target.getUTCMonth() + 1)}-${pad2(target.getUTCDate())}`;
}
