import { describe, expect, it } from 'vitest';
import { CelestialBody } from '../engine/bodies';
import { Point } from '../engine/geometry';
import { measureElongation } from '../engine/shared';
import { HeliocentricMotion } from './heliocentricMotion';

describe('heliocentric motion', () => {
  it('preserves the original orbits, spin and tithi at different speeds', () => {
    const image = {} as HTMLImageElement;
    const sun = new Point(0, 0);
    const earth = new CelestialBody({ radius: 0.4, center: new Point(3.5, 0), pivot: sun, image });
    const moon = new CelestialBody({ radius: 0.3, center: new Point(2, 0), pivot: earth.center, image });
    earth.satellites = [moon];
    const motion = new HeliocentricMotion();
    let spin = 0;

    for (const speed of [0.1, 1, 20, 0.5]) {
      motion.speed = speed;
      earth.angularVelocity = -speed;
      moon.angularVelocity = -speed * 13.186;
      for (let i = 0; i < 10; i++) {
        expect(motion.frame()).toEqual(measureElongation(earth.center, sun, moon.center));
        motion.advance();
        earth.revolve();
        moon.revolve();
        spin = (spin - speed * 365.25) % 360;
        expect(motion.earth.x).toBeCloseTo(earth.center.x, 10);
        expect(motion.earth.y).toBeCloseTo(earth.center.y, 10);
        expect(motion.moon.x).toBeCloseTo(moon.center.x, 10);
        expect(motion.moon.y).toBeCloseTo(moon.center.y, 10);
        expect(motion.earthSpin).toBeCloseTo(spin, 10);
      }
    }
  });
});
