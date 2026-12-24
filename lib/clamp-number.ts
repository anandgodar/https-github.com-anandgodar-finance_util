/** Finite number inside [min, max]; blank, NaN or Infinity inputs fall back to `min`. */
export const clampNumber = (value: number, min: number, max: number): number =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
