import { CelestialBody, MoonBody } from '../engine/bodies';
import { drawBackdrop, drawCaptions, drawCornerImage, drawTerminator, drawTriangle } from '../engine/draw';
import { Point } from '../engine/geometry';
import { requireImage } from '../engine/images';
import { ASSETS, CORE_ASSETS, measureElongation, tithiLabel, tithiMoonImage } from '../engine/shared';
import type { SceneDefinition } from '../engine/types';
import { MOON_LAG_RATIO } from './geocentric';

interface PlanetSpec {
  asset: string;
  radius: number;
  /** Distance from the Sun in canvas pixels. */
  distance: number;
  /** Orbital period in Earth days. */
  period: number;
}

const PLANETS: readonly PlanetSpec[] = [
  { asset: ASSETS.mercury, radius: 5, distance: 35, period: 88 },
  { asset: ASSETS.venus, radius: 7, distance: 67, period: 243 },
  { asset: ASSETS.mars, radius: 6, distance: 142, period: 687 },
  { asset: ASSETS.jupiter, radius: 15, distance: 284, period: 365 * 12 },
  { asset: ASSETS.saturn, radius: 12, distance: 389, period: 365 * 29.4 },
];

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
  assets: [...CORE_ASSETS, ...PLANETS.map((p) => p.asset)],
  create(images) {
    const background = requireImage(images, ASSETS.background);
    const earthCenter = new Point(500, 400);
    const earth = new CelestialBody({ radius: 7, center: earthCenter, pivot: earthCenter, image: requireImage(images, ASSETS.earth) });
    const sun = new CelestialBody({
      radius: 15,
      center: earth.center.clone().move({ x: 103, y: 0 }),
      pivot: earth.center,
      image: requireImage(images, ASSETS.sun),
    });
    const moon = new MoonBody({
      radius: 5,
      center: earth.center.clone().move({ x: 20, y: 0 }),
      pivot: earth.center,
      image: requireImage(images, ASSETS.moon),
      shadow: requireImage(images, ASSETS.moonShadow),
      lightSource: sun.center,
    });
    const planets = PLANETS.map(
      (spec) =>
        new CelestialBody({
          radius: spec.radius,
          center: sun.center.clone().move({ x: spec.distance, y: 0 }),
          pivot: sun.center,
          image: requireImage(images, spec.asset),
        }),
    );
    sun.satellites = planets;
    const bodies = [earth, moon, sun, ...planets];

    return {
      setSpeed(speed) {
        sun.angularVelocity = speed;
        moon.angularVelocity = speed * MOON_LAG_RATIO;
        planets.forEach((planet, i) => {
          planet.angularVelocity = -speed / (PLANETS[i]?.period ?? 1);
        });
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
