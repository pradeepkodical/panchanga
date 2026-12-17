import { CORE_ASSETS } from '../engine/shared';
import { createThreeScene } from '../engine/threeScene';
import type { SceneDefinition } from '../engine/types';
import { MOON_ORBIT_INCLINATION_DEGREES, projectGeocentricPoint } from './geocentricMotion';
import { PLANETS, PlanetsMotion } from './planetsMotion';

export const planetsScene: SceneDefinition = {
  id: 'planets',
  navLabel: 'Geo centric - planets',
  title: 'Point of View from earth',
  description: [
    'This Earth-centered view shows the Sun, Moon, and several planets as they appear to move around a fixed Earth. In space, Earth and the other planets orbit the Sun.',
    'The Moon’s orbital path is tilted about 5.1° compared with Earth’s path around the Sun.',
    'Watch: The planets move around the Sun at different rates. Their apparent positions change as both Earth and the planets move.',
    'Try: Animate and watch a planet’s position relative to the Sun, then drag the view to see the orbits from another angle.',
    'Simplified model: planet motions, sizes, and distances are approximate; it does not show the actual sky on a particular date.',
  ],
  speed: { initial: 1, min: 1, max: 200 },
  showTithiPanel: false,
  assets: [...CORE_ASSETS, ...PLANETS.map((planet) => planet.asset)],
  create(images) {
    const motion = new PlanetsMotion();
    return createThreeScene(images, motion, 0.15, [
      { radius: 1.03, center: () => motion.earth },
      { radius: 0.2, center: () => motion.earth, body: 'moon', inclination: MOON_ORBIT_INCLINATION_DEGREES },
      ...PLANETS.map((planet) => ({ radius: planet.distance / 100, center: () => motion.sun })),
    ], {
      earthRadius: 0.07,
      moonRadius: 0.05,
      planets: motion.planets.map(({ spec, center }) => ({
        asset: spec.asset,
        radius: spec.radius / 100,
        position: () => projectGeocentricPoint(center),
      })),
    });
  },
};
