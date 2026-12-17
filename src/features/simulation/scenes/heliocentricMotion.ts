import { Point, rotatePoint } from '../engine/geometry';
import { measureElongation } from '../engine/shared';

const EARTH_SPINS_PER_ORBIT = 365.25;
const MOON_ORBITS_PER_YEAR = 13.186;

export class HeliocentricMotion {
  readonly sun = new Point(0, 0);
  readonly earth = new Point(3.5, 0);
  readonly moon = new Point(2, 0);
  earthSpin = 0;
  speed = 0;

  frame() {
    return measureElongation(this.earth, this.sun, this.moon);
  }

  advance() {
    const before = this.earth.clone();
    rotatePoint(this.earth, this.sun, -this.speed);
    this.moon.move({ x: this.earth.x - before.x, y: this.earth.y - before.y });
    rotatePoint(this.moon, this.earth, -this.speed * MOON_ORBITS_PER_YEAR);
    this.earthSpin = (this.earthSpin - this.speed * EARTH_SPINS_PER_ORBIT) % 360;
  }
}
