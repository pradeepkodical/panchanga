import { describe, expect, it } from 'vitest';
import { NAKSHATRAS } from '@/features/nakshatra/data';
import { NakshatraMotion, nakshatraForDirection } from './nakshatraMotion';

const normalize = (degrees: number) => ((degrees % 360) + 360) % 360;
const direction = (point: { x: number; y: number }) => Math.atan2(point.y, point.x) * 180 / Math.PI;
const angularDistance = (a: number, b: number) => Math.abs(normalize(a - b + 180) - 180);
const moonAgainstStars = (motion: NakshatraMotion) => normalize(motion.starSpin - direction(motion.moon));
const moonAgainstSun = (motion: NakshatraMotion) => normalize(direction(motion.sun) - direction(motion.moon));

function advanceDays(motion: NakshatraMotion, days: number) {
  let degrees = days * 360;
  while (degrees > 20) {
    motion.speed = 20;
    motion.advance();
    degrees -= 20;
  }
  motion.speed = degrees;
  motion.advance();
}

describe('nakshatra motion', () => {
  it('moves the Moon and Sun eastward against the stars at their approximate daily rates', () => {
    const motion = new NakshatraMotion();
    advanceDays(motion, 1);

    expect(moonAgainstStars(motion)).toBeCloseTo(13.176, 2);
    expect(normalize(motion.starSpin - direction(motion.sun))).toBeCloseTo(0.986, 2);
    expect(moonAgainstSun(motion)).toBeCloseTo(12.191, 2);
    expect(motion.frame()).toMatchObject({ angle: 12, nakshatra: { name: 'Ashwini' } });
  });

  it('has distinct sidereal and phase cycles, so new moons shift across the wheel', () => {
    const sidereal = new NakshatraMotion();
    advanceDays(sidereal, 27.32166);
    expect(angularDistance(moonAgainstStars(sidereal), 0)).toBeLessThan(0.01);
    expect(angularDistance(moonAgainstSun(sidereal), 0)).toBeGreaterThan(20);

    const synodic = new NakshatraMotion();
    expect(synodic.frame().nakshatra.name).toBe('Ashwini');
    advanceDays(synodic, 29.53059);
    expect(angularDistance(moonAgainstSun(synodic), 0)).toBeLessThan(0.01);
    expect(moonAgainstStars(synodic)).toBeCloseTo(29.1, 0);
    expect(synodic.frame().nakshatra.name).toBe('Krittika');
  });

  it('does not move the wheel or change the frame merely by changing speed', () => {
    const motion = new NakshatraMotion();
    motion.speed = 1;
    motion.advance();
    const spin = motion.starSpin;
    const frame = motion.frame();
    motion.speed = 20;

    expect(motion.starSpin).toBe(spin);
    expect(motion.frame()).toEqual(frame);
    motion.advance();
    expect(motion.starSpin).toBeGreaterThan(spin);
  });
});

describe('nakshatra wheel mapping', () => {
  const earth = { x: 0, y: 0 };
  const moonAt = (degrees: number) => ({
    x: Math.cos(degrees * Math.PI / 180),
    y: Math.sin(degrees * Math.PI / 180),
  });

  it('matches all 27 illustrated sectors when the wheel is rotated', () => {
    const spin = 71;
    NAKSHATRAS.forEach((nakshatra, index) => {
      const direction = spin - (index + 0.5) * 360 / 27;
      expect(nakshatraForDirection(earth, moonAt(direction), spin)).toEqual(nakshatra);
    });
  });

  it('changes at sector boundaries and wraps from Revati to Ashwini', () => {
    const edge = 360 / 27;
    expect(nakshatraForDirection(earth, moonAt(-edge + 0.001), 0).name).toBe('Ashwini');
    expect(nakshatraForDirection(earth, moonAt(-edge - 0.001), 0).name).toBe('Bharani');
    expect(nakshatraForDirection(earth, moonAt(0.001), 0).name).toBe('Revati');
    expect(nakshatraForDirection(earth, moonAt(-0.001), 0).name).toBe('Ashwini');
  });
});
