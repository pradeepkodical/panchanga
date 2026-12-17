import { NAKSHATRAS } from '@/features/nakshatra/data';
import type { Vector } from '../engine/geometry';
import { GeocentricMotion } from './geocentricMotion';

const SYNODIC_MONTH_DAYS = 29.53059;
const SIDEREAL_YEAR_DAYS = 365.25636;
const MOON_APPARENT_RATE = 1 - 1 / SYNODIC_MONTH_DAYS;
const STAR_APPARENT_RATE = 1 + 1 / SIDEREAL_YEAR_DAYS;

export function nakshatraForDirection(earth: Vector, moon: Vector, starSpin: number) {
  const moonDirection = Math.atan2(moon.y - earth.y, moon.x - earth.x) * 180 / Math.PI;
  const wheelAngle = ((starSpin - moonDirection) % 360 + 360) % 360;
  const nakshatra = NAKSHATRAS[Math.floor(wheelAngle / (360 / NAKSHATRAS.length))];
  if (!nakshatra) throw new Error('Unable to determine the nakshatra from the Moon’s position.');
  return nakshatra;
}

export class NakshatraMotion extends GeocentricMotion {
  private starAngle = 0;

  constructor() {
    super(300, 100, MOON_APPARENT_RATE);
  }

  get starSpin() {
    return this.starAngle;
  }

  override frame() {
    return {
      ...super.frame(),
      nakshatra: nakshatraForDirection(this.earth, this.moon, this.starSpin),
    };
  }

  override advance() {
    this.starAngle = (this.starAngle + this.speed * STAR_APPARENT_RATE) % 360;
    super.advance();
  }
}
