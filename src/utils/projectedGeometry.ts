// MediaPipe image landmarks use normalized x and y with different scales.
// Pixel-aspect correction produces a projected 2D included angle, not anatomical 3D.
export type ImagePoint = { x: number; y: number; visibility?: number };
export function validImagePoint(p: ImagePoint | undefined): p is ImagePoint {
  return !!p && Number.isFinite(p.x) && Number.isFinite(p.y) &&
    p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1 &&
    typeof p.visibility === 'number' && Number.isFinite(p.visibility) &&
    p.visibility >= 0.65 && p.visibility <= 1;
}
export function projectedIncludedAngle(a: ImagePoint, b: ImagePoint, c: ImagePoint, width: number, height: number): number | null {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 ||
      !validImagePoint(a) || !validImagePoint(b) || !validImagePoint(c)) return null;
  const ux = (a.x - b.x) * width, uy = (a.y - b.y) * height;
  const vx = (c.x - b.x) * width, vy = (c.y - b.y) * height;
  if (Math.hypot(ux, uy) < 1e-8 || Math.hypot(vx, vy) < 1e-8) return null;
  return Math.atan2(Math.abs(ux * vy - uy * vx), ux * vx + uy * vy) * 180 / Math.PI;
}
