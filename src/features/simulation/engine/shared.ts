import { TITHIS, tithiForAngle } from '@/features/tithi/data';
import type { Tithi } from '@/features/tithi/schema';
import { angleBetween, type Vector } from './geometry';
import { requireImage, type ImageMap } from './images';

export const ASSETS = {
  background: 'images/bg.jpg',
  sun: 'images/sun.png',
  earth: 'images/earth-blue-marble.png',
  moon: 'images/moon2.png',
  moonShadow: 'images/moon-shadow.png',
  nakshatra: 'images/nakshatra.png',
  mercury: 'images/mercury.jpg',
  venus: 'images/venus.jpg',
  mars: 'images/mars.jpg',
  jupiter: 'images/jupiter.jpg',
  saturn: 'images/saturn.jpg',
} as const;

export const TITHI_MOON_ASSETS: readonly string[] = TITHIS.map((t) => t.moonImage);

export const CORE_ASSETS: readonly string[] = [
  ASSETS.background,
  ASSETS.sun,
  ASSETS.earth,
  ASSETS.moon,
  ASSETS.moonShadow,
  ...TITHI_MOON_ASSETS,
];

export function measureElongation(earth: Vector, sun: Vector, moon: Vector): { angle: number; tithi: Tithi | undefined } {
  const angle = Math.floor(angleBetween(earth, sun, moon));
  return { angle, tithi: tithiForAngle(angle) };
}

export function tithiLabel(tithi: Tithi | undefined): string | undefined {
  return tithi ? `${tithi.name} (${tithi.paksha})` : undefined;
}

export function tithiMoonImage(images: ImageMap, tithi: Tithi | undefined): HTMLImageElement | undefined {
  return tithi ? requireImage(images, tithi.moonImage) : undefined;
}
