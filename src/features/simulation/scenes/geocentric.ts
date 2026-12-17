import { CORE_ASSETS } from '../engine/shared';
import { createThreeScene } from '../engine/threeScene';
import type { SceneDefinition } from '../engine/types';
import { GeocentricMotion, MOON_ORBIT_INCLINATION_DEGREES } from './geocentricMotion';

export { MOON_LAG_RATIO } from './geocentricMotion';

export const geocentricScene: SceneDefinition = {
  id: 'geocentric',
  navLabel: 'Geo centric',
  title: 'Point of View from earth',
  description: [
    'This Earth-centered view keeps Earth fixed and shows the apparent daily movement of the Sun and Moon across the sky.',
    'The Moon’s orbital path is tilted about 5.1° compared with Earth’s path around the Sun.',
    'Watch: The Moon gradually changes position relative to the Sun. Each 12° of eastward change begins another tithi.',
    'Try: Animate and pause as the displayed angle crosses 12°. Notice how the tithi changes; continue to compare the waxing and waning halves.',
    'Simplified model: the globe stays fixed, sizes and distances are not to scale, and positions are not from today’s sky.',
  ],
  speed: { initial: 1, min: 1, max: 20 },
  showTithiPanel: true,
  assets: CORE_ASSETS,
  create(images) {
    const motion = new GeocentricMotion();
    return createThreeScene(images, motion, 0.5, [
      { radius: 4, center: () => motion.earth },
      { radius: 2, center: () => motion.earth, body: 'moon', inclination: MOON_ORBIT_INCLINATION_DEGREES },
    ]);
  },
};
