import { NAKSHATRAS } from '@/features/nakshatra/data';
import { CelestialBody, MoonBody, StarField } from '../engine/bodies';
import { drawBackdrop, drawCaptions, drawCornerImage, drawTriangle } from '../engine/draw';
import { Point } from '../engine/geometry';
import { requireImage } from '../engine/images';
import { ASSETS, CORE_ASSETS, measureElongation, tithiLabel, tithiMoonImage } from '../engine/shared';
import type { SceneDefinition } from '../engine/types';
import { MOON_LAG_RATIO } from './geocentric';

export const nakshatraScene: SceneDefinition = {
  id: 'nakshatra',
  navLabel: 'Geo centric - stars',
  title: 'Point of View from earth',
  description: [
    'In reality moon moves counter clockwise arround earth, Since earth is also spinning it appears that moon is lagging from sun.',
  ],
  speed: { initial: 1, min: 1, max: 20 },
  showTithiPanel: false,
  assets: [...CORE_ASSETS, ASSETS.nakshatra],
  create(images) {
    const background = requireImage(images, ASSETS.background);
    const earthCenter = new Point(500, 400);
    const earth = new CelestialBody({ radius: 20, center: earthCenter, pivot: earthCenter, image: requireImage(images, ASSETS.earth) });
    const sun = new CelestialBody({ radius: 30, center: new Point(800, 400), pivot: earth.center, image: requireImage(images, ASSETS.sun) });
    const moon = new MoonBody({
      radius: 10,
      center: new Point(600, 400),
      pivot: earth.center,
      image: requireImage(images, ASSETS.moon),
      shadow: requireImage(images, ASSETS.moonShadow),
      lightSource: sun.center,
    });
    const stars = new StarField({ radius: 500, center: earth.center.clone(), pivot: earth.center, image: requireImage(images, ASSETS.nakshatra) });
    const bodies = [earth, moon, sun];

    return {
      setSpeed(speed) {
        sun.angularVelocity = speed;
        moon.angularVelocity = speed * MOON_LAG_RATIO;
        stars.spinVelocity = speed;
      },
      render(ctx) {
        drawBackdrop(ctx, background);
        const { angle, tithi } = measureElongation(earth.center, sun.center, moon.center);
        // Preserves the original mapping (elongation / 12°); see README "Known limitations".
        const nakshatra = NAKSHATRAS[Math.floor(angle / 12)];

        stars.draw(ctx);
        drawTriangle(ctx, earth.center, sun.center, moon.center);
        bodies.forEach((b) => b.draw(ctx));
        stars.revolve();
        bodies.forEach((b) => b.revolve());

        const moonImage = tithiMoonImage(images, tithi);
        if (moonImage) drawCornerImage(ctx, moonImage);
        drawCaptions(ctx, [
          `From earth it appears like sun is leading moon by ${angle}°`,
          tithiLabel(tithi) ?? '',
          nakshatra?.name ?? '',
        ]);
        return { angle, tithi };
      },
    };
  },
};
