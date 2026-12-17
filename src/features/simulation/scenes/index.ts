import type { SceneDefinition } from '../engine/types';
import { geocentricScene } from './geocentric';
import { heliocentricScene } from './heliocentric';
import { nakshatraScene } from './nakshatra';
import { planetsScene } from './planets';

export const SCENES: readonly SceneDefinition[] = [heliocentricScene, geocentricScene, nakshatraScene, planetsScene];

export function findScene(id: string): SceneDefinition | undefined {
  return SCENES.find((scene) => scene.id === id);
}
