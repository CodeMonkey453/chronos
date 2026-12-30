import { describe, expect, it } from 'vitest';
import {
  addHistoricalYears,
  astronomicalToYear,
  formatHistoricalYear,
  yearDistance,
  yearToAstronomical,
} from './yearMath.ts';

describe('yearMath', () => {
  it('berechnet yearDistance(-1, 1) === 1 ohne Jahr 0', () => {
    expect(yearDistance(-1, 1)).toBe(1);
    expect(yearDistance(1, -1)).toBe(1);
    expect(yearDistance(-49, 1)).toBe(49);
    expect(yearDistance(800, 814)).toBe(14);
    expect(yearDistance(-49, -49)).toBe(0);
  });

  it('konvertiert rund über die Grenze -1 <-> 1', () => {
    expect(yearToAstronomical(1)).toBe(1);
    expect(yearToAstronomical(-1)).toBe(0);
    expect(yearToAstronomical(-49)).toBe(-48);

    expect(astronomicalToYear(1)).toBe(1);
    expect(astronomicalToYear(0)).toBe(-1);
    expect(astronomicalToYear(-48)).toBe(-49);

    for (const year of [-500, -49, -2, -1, 1, 2, 794, 2026]) {
      expect(astronomicalToYear(yearToAstronomical(year))).toBe(year);
    }
  });

  it('addiert Jahre und überspringt Jahr 0', () => {
    expect(addHistoricalYears(-1, 1)).toBe(1);
    expect(addHistoricalYears(1, -1)).toBe(-1);
    expect(addHistoricalYears(-2, 3)).toBe(2);
    expect(addHistoricalYears(794, 20)).toBe(814);
  });

  it('wirft bei Jahr 0 oder Nicht-Ganzzahlen', () => {
    expect(() => yearToAstronomical(0)).toThrow(RangeError);
    expect(() => yearDistance(0, 1)).toThrow(RangeError);
    expect(() => yearDistance(-1, 0)).toThrow(RangeError);
    expect(() => addHistoricalYears(0, 5)).toThrow(RangeError);
    expect(() => formatHistoricalYear(0)).toThrow(RangeError);

    expect(() => yearToAstronomical(1.5)).toThrow(RangeError);
    expect(() => astronomicalToYear(2.2)).toThrow(RangeError);
    expect(() => addHistoricalYears(100, 0.5)).toThrow(RangeError);
  });

  it('formatiert historische Jahre auf Deutsch', () => {
    expect(formatHistoricalYear(-49)).toBe('49 v. Chr.');
    expect(formatHistoricalYear(-1)).toBe('1 v. Chr.');
    expect(formatHistoricalYear(800)).toBe('800 n. Chr.');
    expect(formatHistoricalYear(1989)).toBe('1989 n. Chr.');
    expect(formatHistoricalYear(1989, { alwaysIncludeEra: false })).toBe('1989');
    expect(formatHistoricalYear(800, { alwaysIncludeEra: false })).toBe('800 n. Chr.');
  });
});
