import { rotatePoint } from '../engine/geometry';
import { ASSETS } from '../engine/shared';
import { GeocentricMotion } from './geocentricMotion';

export const PLANETS = [
  { asset: ASSETS.mercury, radius: 5, distance: 35, period: 88 },
  { asset: ASSETS.venus, radius: 7, distance: 67, period: 243 },
  { asset: ASSETS.mars, radius: 6, distance: 142, period: 687 },
  { asset: ASSETS.jupiter, radius: 15, distance: 284, period: 365 * 12 },
  { asset: ASSETS.saturn, radius: 12, distance: 389, period: 365 * 29.4 },
] as const;

export class PlanetsMotion extends GeocentricMotion {
  readonly planets = PLANETS.map((spec) => ({
    spec,
    center: this.sunPosition.clone().move({ x: spec.distance, y: 0 }),
  }));

  constructor() {
    super(103, 20);
  }

  override advance() {
    const before = this.sunPosition.clone();
    super.advance();
    const delta = { x: this.sunPosition.x - before.x, y: this.sunPosition.y - before.y };
    this.planets.forEach(({ spec, center }) => {
      center.move(delta);
      rotatePoint(center, this.sunPosition, -this.speed / spec.period);
    });
  }
}
