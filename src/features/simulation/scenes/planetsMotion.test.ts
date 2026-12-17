import { describe, expect, it } from 'vitest';
import { CelestialBody } from '../engine/bodies';
import { Point } from '../engine/geometry';
import { measureElongation } from '../engine/shared';
import { MOON_LAG_RATIO, projectGeocentricPoint } from './geocentricMotion';
import { PlanetsMotion } from './planetsMotion';

describe('geocentric planets motion', () => {
  it('preserves the original orbits, moving Sun and tithi at different speeds', () => {
    const image = {} as HTMLImageElement;
    const earth = new Point(500, 400);
    const sun = new CelestialBody({ radius: 15, center: new Point(603, 400), pivot: earth, image });
    const moon = new CelestialBody({ radius: 5, center: new Point(520, 400), pivot: earth, image });
    const specs = [
      { distance: 35, period: 88 },
      { distance: 67, period: 243 },
      { distance: 142, period: 687 },
      { distance: 284, period: 365 * 12 },
      { distance: 389, period: 365 * 29.4 },
    ];
    const planets = specs.map(({ distance }) => new CelestialBody({
      radius: 1, center: sun.center.clone().move({ x: distance, y: 0 }), pivot: sun.center, image,
    }));
    sun.satellites = planets;
    const motion = new PlanetsMotion();

    for (const speed of [1, 20, 200, 1]) {
      motion.speed = speed;
      sun.angularVelocity = speed;
      moon.angularVelocity = speed * MOON_LAG_RATIO;
      planets.forEach((planet, i) => { planet.angularVelocity = -speed / specs[i]!.period; });
      for (let i = 0; i < 100; i++) {
        expect(motion.frame()).toEqual(measureElongation(earth, sun.center, moon.center));
        expect(motion.sun).toEqual(projectGeocentricPoint(sun.center));
        expect(motion.moon).toEqual(projectGeocentricPoint(moon.center));
        planets.forEach((planet, index) => {
          expect(motion.planets[index]?.center.x).toBeCloseTo(planet.center.x, 10);
          expect(motion.planets[index]?.center.y).toBeCloseTo(planet.center.y, 10);
        });
        motion.advance();
        moon.revolve();
        sun.revolve();
        planets.forEach((planet) => planet.revolve());
      }
    }
  });
});
