import { describe, expect, it } from 'vitest';
import { angleBetween, Point, pointToward, rotatePoint } from './geometry';

describe('rotatePoint', () => {
  it('rotates a point 90° clockwise in screen space around a center', () => {
    const p = new Point(10, 0);
    rotatePoint(p, new Point(0, 0), 90);
    expect(p.x).toBeCloseTo(0);
    expect(p.y).toBeCloseTo(10);
  });

  it('keeps a point that coincides with the center in place', () => {
    const p = new Point(5, 5);
    rotatePoint(p, new Point(5, 5), 45);
    expect(p).toEqual(new Point(5, 5));
  });
});

describe('angleBetween', () => {
  const c = new Point(0, 0);

  it('returns 0 for identical rays', () => {
    expect(angleBetween(c, new Point(1, 0), new Point(2, 0))).toBe(0);
  });

  it('normalises negative sweeps into [0, 360)', () => {
    expect(angleBetween(c, new Point(0, 1), new Point(1, 0))).toBeCloseTo(90);
    expect(angleBetween(c, new Point(1, 0), new Point(0, 1))).toBeCloseTo(270);
  });
});

describe('pointToward', () => {
  it('returns the point at the given distance along the ray', () => {
    const p = pointToward(new Point(0, 0), new Point(0, 100), 15);
    expect(p.x).toBeCloseTo(0);
    expect(p.y).toBeCloseTo(15);
  });
});
