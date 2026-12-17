import { CelestialBody, MoonBody } from '../engine/bodies';
import { drawBackdrop, drawCaptions, drawCornerImage, drawTerminator, drawTriangle } from '../engine/draw';
import { Point } from '../engine/geometry';
import { requireImage } from '../engine/images';
import { ASSETS, CORE_ASSETS, measureElongation, tithiLabel, tithiMoonImage } from '../engine/shared';
import type { SceneDefinition } from '../engine/types';

/** Moon lags the Sun by ~12° per day as seen from Earth. */
export const MOON_LAG_RATIO = (360 - 12) / 360;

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
    const background = requireImage(images, ASSETS.background);
    const earthCenter = new Point(500, 400);
    const earth = new CelestialBody({ radius: 40, center: earthCenter, pivot: earthCenter, image: requireImage(images, ASSETS.earth) });
    const sun = new CelestialBody({ radius: 50, center: new Point(900, 400), pivot: earth.center, image: requireImage(images, ASSETS.sun) });
    const moon = new MoonBody({
      radius: 30,
      center: new Point(700, 400),
      pivot: earth.center,
      image: requireImage(images, ASSETS.moon),
      shadow: requireImage(images, ASSETS.moonShadow),
      lightSource: sun.center,
    });
    const bodies = [earth, moon, sun];

    return {
      setSpeed(speed) {
        sun.angularVelocity = speed;
        moon.angularVelocity = speed * MOON_LAG_RATIO;
      },
      render(ctx) {
        drawBackdrop(ctx, background);
        const { angle, tithi } = measureElongation(earth.center, sun.center, moon.center);
        drawCaptions(ctx, [`From earth it appears like sun is leading moon by ${angle}°`, tithiLabel(tithi) ?? '']);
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
