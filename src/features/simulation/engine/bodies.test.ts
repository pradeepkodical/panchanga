import { describe, expect, it } from 'vitest';
import { CelestialBody } from './bodies';
import { Point } from './geometry';

const image = {} as HTMLImageElement;

describe('CelestialBody.revolve', () => {
  it('drags satellites by the same displacement and orbiters follow the moved pivot', () => {
    const sun = new Point(0, 0);
    const earth = new CelestialBody({ radius: 1, center: new Point(100, 0), pivot: sun, image });
    const moon = new CelestialBody({ radius: 1, center: new Point(110, 0), pivot: earth.center, image });
    earth.satellites = [moon];
    earth.angularVelocity = 90;

    earth.revolve();

    expect(earth.center.x).toBeCloseTo(0);
    expect(earth.center.y).toBeCloseTo(100);
    expect(moon.center.x).toBeCloseTo(10);
    expect(moon.center.y).toBeCloseTo(100);
    expect(moon.pivot).toBe(earth.center);
  });
});
