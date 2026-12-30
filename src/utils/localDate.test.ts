import { describe, expect, it } from 'vitest';
import {
  addLocalDays,
  diffLocalDays,
  getTodayLocalDate,
  parseLocalDate,
} from './localDate.ts';

describe('localDate', () => {
  it('formatiert ein lokales Datum als YYYY-MM-DD', () => {
    const sample = new Date(2026, 0, 5, 23, 55, 0);
    expect(getTodayLocalDate(sample)).toBe('2026-01-05');
  });

  it('berechnet Tagesdifferenzen immun gegen Sommer- und Winterzeit', () => {
    // Europäische Sommerzeit-Umstellung März 2026
    expect(diffLocalDays('2026-03-28', '2026-03-30')).toBe(2);
    // Europäische Winterzeit-Umstellung Oktober 2026
    expect(diffLocalDays('2026-10-24', '2026-10-26')).toBe(2);
    // Rückwärts
    expect(diffLocalDays('2026-10-26', '2026-10-24')).toBe(-2);
    // Schaltjahr
    expect(diffLocalDays('2024-02-28', '2024-03-01')).toBe(2);
    // Nicht-Schaltjahr
    expect(diffLocalDays('2026-02-28', '2026-03-01')).toBe(1);
  });

  it('addiert Tage über Monats- und Jahresgrenzen hinweg', () => {
    expect(addLocalDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(addLocalDays('2024-02-28', 1)).toBe('2024-02-29');
    expect(addLocalDays('2026-03-28', 1)).toBe('2026-03-29');
    expect(addLocalDays('2026-01-01', -1)).toBe('2025-12-31');
  });

  it('lehnt ungültige Daten und Formate ab', () => {
    expect(() => parseLocalDate('2026-2-5')).toThrow(RangeError);
    expect(() => parseLocalDate('2026-02-30')).toThrow(RangeError);
    expect(() => parseLocalDate('2026-13-01')).toThrow(RangeError);
    expect(() => diffLocalDays('ungueltig', '2026-01-01')).toThrow(RangeError);
    expect(() => addLocalDays('2026-01-01', 1.5)).toThrow(RangeError);
  });
});
