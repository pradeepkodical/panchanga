import { Point, rotatePoint } from '../engine/geometry';
import { measureElongation } from '../engine/shared';

/** Moon lags the Sun by ~12° per day as seen from Earth. */
export const MOON_LAG_RATIO = (360 - 12) / 360;
export const MOON_ORBIT_INCLINATION_DEGREES = 5.145;

export function projectGeocentricPoint(point: Point) {
  return { x: (point.x - 500) / 100, y: (point.y - 400) / 100 };
}

export class GeocentricMotion {
  private readonly earthPosition = new Point(500, 400);
  protected readonly sunPosition: Point;
  private readonly moonPosition: Point;
  readonly earthSpin = 0;
  speed = 0;

  constructor(sunDistance = 400, moonDistance = 200, private readonly moonLagRatio = MOON_LAG_RATIO) {
    this.sunPosition = new Point(500 + sunDistance, 400);
    this.moonPosition = new Point(500 + moonDistance, 400);
  }

  get earth() { return projectGeocentricPoint(this.earthPosition); }
  get sun() { return projectGeocentricPoint(this.sunPosition); }
  get moon() { return projectGeocentricPoint(this.moonPosition); }

  frame() {
    return measureElongation(this.earthPosition, this.sunPosition, this.moonPosition);
  }

  advance() {
    rotatePoint(this.sunPosition, this.earthPosition, this.speed);
    rotatePoint(this.moonPosition, this.earthPosition, this.speed * this.moonLagRatio);
  }
}
