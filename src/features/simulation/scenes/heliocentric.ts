import { CORE_ASSETS } from '../engine/shared';
import { createThreeScene } from '../engine/threeScene';
import type { SceneDefinition } from '../engine/types';
import { HeliocentricMotion } from './heliocentricMotion';

export const heliocentricScene: SceneDefinition = {
  id: 'heliocentric',
  navLabel: 'Helio centric',
  title: 'Point of View from sun',
  description: [
    'Moon takes about 27.3 earth days to go arround earth.',
    'Earth takes about 365.25 days to go arround sun.',
  ],
  speed: { initial: 0.1, min: 0.1, max: 20 },
  showTithiPanel: false,
  assets: CORE_ASSETS,
  create(images) {
    const motion = new HeliocentricMotion();
    return createThreeScene(images, motion, 0.6, [
      { radius: 3.5, center: () => motion.sun },
      { radius: 1.5, center: () => motion.earth },
    ]);
  },
};
