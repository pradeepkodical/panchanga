import { describe, expect, it } from 'vitest';
import { CelestialBody } from '../engine/bodies';
import { Point } from '../engine/geometry';
import { measureElongation } from '../engine/shared';
import { GeocentricMotion, MOON_LAG_RATIO } from './geocentricMotion';

describe('geocentric motion', () => {
  it('preserves the original Earth-centered orbits and tithi at different speeds', () => {
    const image = {} as HTMLImageElement;
    const earth = new Point(500, 400);
    const sun = new CelestialBody({ radius: 50, center: new Point(900, 400), pivot: earth, image });
    const moon = new CelestialBody({ radius: 30, center: new Point(700, 400), pivot: earth, image });
    const motion = new GeocentricMotion();

    for (const speed of [1, 2, 20, 1]) {
      motion.speed = speed;
      sun.angularVelocity = speed;
      moon.angularVelocity = speed * MOON_LAG_RATIO;
      for (let i = 0; i < 100; i++) {
        expect(motion.frame()).toEqual(measureElongation(earth, sun.center, moon.center));
        motion.advance();
        sun.revolve();
        moon.revolve();
        expect(motion.sun.x).toBeCloseTo((sun.center.x - 500) / 100, 10);
        expect(motion.sun.y).toBeCloseTo((sun.center.y - 400) / 100, 10);
        expect(motion.moon.x).toBeCloseTo((moon.center.x - 500) / 100, 10);
        expect(motion.moon.y).toBeCloseTo((moon.center.y - 400) / 100, 10);
      }
    }
  });
});
