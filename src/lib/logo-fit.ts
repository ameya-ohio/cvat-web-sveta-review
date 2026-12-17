/**
 * Width (as a % of its box) that gives a logo roughly the same visual weight
 * whatever its shape: a square mark gets ~34%, wider marks grow with the square
 * root of their aspect ratio, and long wordmarks stop at 84% so they stay legible.
 */
export function logoFit(width: number, height: number): string {
  const aspect = width / Math.max(1, height);
  const pct = Math.min(84, 34 * Math.sqrt(aspect), 34 * aspect);
  return `${Math.round(pct)}%`;
}
