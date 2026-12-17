export interface Vector {
  x: number;
  y: number;
}

/** Mutable point: bodies share Point instances so a pivot moving drags its orbiters. */
export class Point implements Vector {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  clone(): Point {
    return new Point(this.x, this.y);
  }

  move(delta: Vector): this {
    this.x += delta.x;
    this.y += delta.y;
    return this;
  }
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Rotates `point` in place around `center` by `angleInDegrees`. */
export function rotatePoint(point: Vector, center: Vector, angleInDegrees: number): void {
  const theta = toRadians(angleInDegrees);
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  const dx = point.x - center.x;
  const dy = point.y - center.y;

  point.x = cos * dx - sin * dy + center.x || 0;
  point.y = sin * dx + cos * dy + center.y || 0;
}

/** Angle in degrees [0, 360) swept from ray c→p1 to ray c→p2. */
export function angleBetween(c: Vector, p1: Vector, p2: Vector): number {
  const first = Math.atan2(p1.x - c.x, p1.y - c.y);
  const second = Math.atan2(p2.x - c.x, p2.y - c.y);
  const angle = ((second - first) * 180) / Math.PI;
  return angle < 0 ? 360 + angle : angle;
}

/** Point at `distance` from `from` in the direction of `toward`. */
export function pointToward(from: Vector, toward: Vector, distance: number): Point {
  const slope = Math.atan2(toward.y - from.y, toward.x - from.x);
  return new Point(from.x + distance * Math.cos(slope), from.y + distance * Math.sin(slope));
}
