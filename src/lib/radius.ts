/**
 * Concentric corner radius for an element nested in a rounded, padded container.
 *
 * inner = outer − border − padding, never below half the outer radius.
 * Once padding reaches about twice the outer radius the corners no longer read
 * as a pair, so the inner element eases back to its own radius.
 *
 * Example: concentric({ outer: 12, border: 1, padding: 4 }) → 7
 */
export function concentric({
  outer,
  padding,
  border = 0,
  own = outer / 2,
}: {
  outer: number;
  padding: number;
  border?: number;
  own?: number;
}): number {
  const nested = Math.max(outer - border - padding, outer / 2);
  // Blend from the nested radius (padding ≤ outer) to the element's own radius
  // (padding ≥ 2 × outer), so the change is gradual rather than a jump.
  const t = Math.min(Math.max((padding - outer) / outer, 0), 1);
  return Math.round((nested * (1 - t) + own * t) * 100) / 100;
}
