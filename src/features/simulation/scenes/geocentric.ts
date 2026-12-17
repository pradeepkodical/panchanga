import { CORE_ASSETS } from '../engine/shared';
import { createThreeScene } from '../engine/threeScene';
import type { SceneDefinition } from '../engine/types';
import { GeocentricMotion } from './geocentricMotion';

export { MOON_LAG_RATIO } from './geocentricMotion';

export const geocentricScene: SceneDefinition = {
  id: 'geocentric',
  navLabel: 'Geo centric',
  title: 'Point of View from earth',
  description: [
    'In reality moon moves counter clockwise arround earth, Since earth is also spinning it appears that moon is lagging from sun.',
  ],
  speed: { initial: 1, min: 1, max: 20 },
  showTithiPanel: true,
  assets: CORE_ASSETS,
  create(images) {
    const motion = new GeocentricMotion();
    return createThreeScene(images, motion, 0.5, [
      { radius: 4, center: () => motion.earth },
      { radius: 2, center: () => motion.earth },
    ]);
  },
};
