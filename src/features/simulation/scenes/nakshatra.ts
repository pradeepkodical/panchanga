import { ASSETS, CORE_ASSETS } from '../engine/shared';
import { createThreeScene } from '../engine/threeScene';
import type { SceneDefinition } from '../engine/types';
import { MOON_ORBIT_INCLINATION_DEGREES } from './geocentricMotion';
import { NakshatraMotion } from './nakshatraMotion';

export const nakshatraScene: SceneDefinition = {
  id: 'nakshatra',
  navLabel: 'Geo centric - stars',
  title: 'Point of View from earth',
  description: [
    'From Earth, the Sun, Moon and stars appear to move across the sky as Earth rotates. The Moon also moves eastward against the stars.',
    'The Moon returns to the same position among the stars in about 27.3 days; its phases repeat in about 29.5 days.',
    'The Moon’s orbital path is tilted about 5.1° compared with Earth’s path around the Sun.',
    'Watch: The highlighted section and its name follow the Moon through the 27 nakshatra divisions.',
    'Try: Animate and pause when the highlight moves to a new section. Compare the nakshatra name with the tithi, which depends on the Moon’s angle from the Sun.',
    'Simplified model: not to scale and not a live sky map. The globe stays fixed while the sky rotates around it.',
  ],
  speed: { initial: 1, min: 1, max: 20 },
  showTithiPanel: false,
  assets: [...CORE_ASSETS, ASSETS.nakshatra],
  create(images) {
    const motion = new NakshatraMotion();
    return createThreeScene(images, motion, 0.3, [
      { radius: 3, center: () => motion.earth },
      { radius: 1, center: () => motion.earth, body: 'moon', inclination: MOON_ORBIT_INCLINATION_DEGREES },
    ], {
      earthRadius: 0.2,
      moonRadius: 0.1,
      starField: { radius: 5, spin: () => motion.starSpin },
    });
  },
};
