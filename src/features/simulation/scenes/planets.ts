import { CORE_ASSETS } from '../engine/shared';
import { createThreeScene } from '../engine/threeScene';
import type { SceneDefinition } from '../engine/types';
import { projectGeocentricPoint } from './geocentricMotion';
import { PLANETS, PlanetsMotion } from './planetsMotion';

export const planetsScene: SceneDefinition = {
  id: 'planets',
  navLabel: 'Geo centric - planets',
  title: 'Point of View from earth',
  description: [
    'In reality moon moves counter clockwise arround earth, Since earth is also spinning it appears that moon is lagging from sun.',
    'Other plantes appear to go arround earth but its path is strange.',
  ],
  speed: { initial: 1, min: 1, max: 200 },
  showTithiPanel: false,
  assets: [...CORE_ASSETS, ...PLANETS.map((planet) => planet.asset)],
  create(images) {
    const motion = new PlanetsMotion();
    return createThreeScene(images, motion, 0.15, [
      { radius: 1.03, center: () => motion.earth },
      { radius: 0.2, center: () => motion.earth },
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
