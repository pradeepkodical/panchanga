import { CORE_ASSETS } from '../engine/shared';
import { createThreeScene } from '../engine/threeScene';
import type { SceneDefinition } from '../engine/types';
import { MOON_ORBIT_INCLINATION_DEGREES } from './geocentricMotion';
import { HeliocentricMotion } from './heliocentricMotion';

export const heliocentricScene: SceneDefinition = {
  id: 'heliocentric',
  navLabel: 'Helio centric',
  title: 'Point of View from sun',
  description: [
    'This Sun-centered view shows Earth orbiting the Sun while the Moon travels around Earth. The Moon’s orbit is tilted about 5.1° from Earth’s orbital plane. Earth takes about 365.25 days to orbit the Sun; the Moon takes about 27.3 days to return to the same position against the stars.',
    'Watch: Earth spins around its tilted axis while the Moon’s position relative to the Sun changes. This changing geometry gives us the Moon’s phases.',
    'Try: Animate, then pause when the Moon is between Earth and the Sun. Continue until Earth is between the Sun and Moon, and compare the displayed angle.',
    'Simplified model: sizes, distances, and motions are approximate and the view is not a live sky map.',
  ],
  speed: { initial: 0.1, min: 0.1, max: 20 },
  frameIntervalMs: 20,
  showTithiPanel: false,
  assets: CORE_ASSETS,
  create(images) {
    const motion = new HeliocentricMotion();
    return createThreeScene(images, motion, 0.6, [
      { radius: 3.5, center: () => motion.sun },
      { radius: 1.5, center: () => motion.earth, body: 'moon', inclination: MOON_ORBIT_INCLINATION_DEGREES },
    ]);
  },
};
