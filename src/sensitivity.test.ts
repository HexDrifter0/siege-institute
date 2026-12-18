import { describe, expect, it } from 'vitest';
import { calculateNormalizedEdpi, formatNumericInput, parseBoundedNumber } from './sensitivity';

describe('sensitivity calculator input', () => {
  it('preserves partially typed values until validation is requested', () => {
    expect(parseBoundedNumber('800', { min: 100, max: 32000, fallback: 800 })).toBe(800);
    expect(parseBoundedNumber('0.5', { min: 0.0001, max: 1, fallback: 0.02 })).toBe(0.5);
  });

  it('accepts comma and dot decimal separators', () => {
    const bounds = { min: 0.0001, max: 1, fallback: 0.02 };
    expect(parseBoundedNumber('0,5', bounds)).toBe(0.5);
    expect(parseBoundedNumber('0.5', bounds)).toBe(0.5);
  });

  it('clamps only when parsing for calculation or blur validation', () => {
    expect(parseBoundedNumber('40000', { min: 100, max: 32000, fallback: 800 })).toBe(32000);
    expect(parseBoundedNumber('0', { min: 0.0001, max: 1, fallback: 0.02 })).toBe(0.0001);
  });

  it('formats decimal input consistently with the selected language', () => {
    const bounds = { min: 0.0001, max: 1, fallback: 0.02 };
    expect(formatNumericInput('0.5', bounds, 'es-ES')).toBe('0,5');
    expect(formatNumericInput('0,5', bounds, 'en-US')).toBe('0.5');
  });

  it('calculates normalized eDPI from validated values', () => {
    expect(calculateNormalizedEdpi('800', '8', '0.02')).toBe(6400);
    expect(calculateNormalizedEdpi('800', '8', '0,5')).toBe(160000);
  });
});
