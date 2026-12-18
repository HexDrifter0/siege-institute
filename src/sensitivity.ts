export type NumericBounds = { min: number; max: number; fallback: number };

export function parseBoundedNumber(value: string, bounds: NumericBounds): number {
  const normalized = value.trim().replace(',', '.');
  const parsed = normalized === '' ? Number.NaN : Number(normalized);
  const safe = Number.isFinite(parsed) ? parsed : bounds.fallback;
  return Math.min(bounds.max, Math.max(bounds.min, safe));
}

export function formatNumericInput(value: string, bounds: NumericBounds, locale: string): string {
  const parsed = parseBoundedNumber(value, bounds);
  return new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 8 }).format(parsed);
}

export function calculateNormalizedEdpi(dpi: string, sensitivity: string, multiplier: string): number {
  const d = parseBoundedNumber(dpi, { min: 100, max: 32000, fallback: 800 });
  const s = parseBoundedNumber(sensitivity, { min: 1, max: 200, fallback: 8 });
  const m = parseBoundedNumber(multiplier, { min: 0.0001, max: 1, fallback: 0.02 });
  return Math.round((d * s * m) / 0.02);
}
