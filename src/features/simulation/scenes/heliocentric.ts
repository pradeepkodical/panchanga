import { MoonBody, SpinningBody, CelestialBody } from '../engine/bodies';
import { drawBackdrop, drawCaptions, drawCornerImage, drawTerminator, drawTriangle } from '../engine/draw';
import { Point } from '../engine/geometry';
import { requireImage } from '../engine/images';
import { ASSETS, CORE_ASSETS, measureElongation, tithiLabel, tithiMoonImage } from '../engine/shared';
import type { SceneDefinition } from '../engine/types';

const EARTH_SPINS_PER_ORBIT = 365.25;
const MOON_ORBITS_PER_YEAR = 13.186;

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
    const background = requireImage(images, ASSETS.background);
    const sunCenter = new Point(500, 400);
    const sun = new CelestialBody({ radius: 60, center: sunCenter, pivot: sunCenter, image: requireImage(images, ASSETS.sun) });
    const earth = new SpinningBody({ radius: 40, center: new Point(850, 400), pivot: sun.center, image: requireImage(images, ASSETS.earth) });
    const moon = new MoonBody({
      radius: 30,
      center: new Point(700, 400),
      pivot: earth.center,
      image: requireImage(images, ASSETS.moon),
      shadow: requireImage(images, ASSETS.moonShadow),
      lightSource: sun.center,
    });
    earth.satellites = [moon];
    const bodies = [earth, moon, sun];

    return {
      // Counter-clockwise orbits, hence negative velocities.
      setSpeed(speed) {
        earth.angularVelocity = -speed;
        moon.angularVelocity = -speed * MOON_ORBITS_PER_YEAR;
        earth.spinVelocity = -speed * EARTH_SPINS_PER_ORBIT;
      },
      render(ctx) {
        drawBackdrop(ctx, background);
        const { angle, tithi } = measureElongation(earth.center, sun.center, moon.center);
        drawCaptions(ctx, [`moon is leading sun by ${angle}°`, tithiLabel(tithi) ?? '']);
        drawTriangle(ctx, earth.center, sun.center, moon.center);
        bodies.forEach((b) => b.draw(ctx));
        drawTerminator(ctx, sun.center, moon.center);
        bodies.forEach((b) => b.revolve());
        const moonImage = tithiMoonImage(images, tithi);
        if (moonImage) drawCornerImage(ctx, moonImage);
        return { angle, tithi };
      },
    };
  },
};
