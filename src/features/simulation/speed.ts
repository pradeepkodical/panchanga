import type { SpeedRange } from './engine/types';

export const SPEED_FACTOR = 1.2;

export function stepSpeed(current: number, direction: 'up' | 'down', { min, max }: SpeedRange): number {
  const next = direction === 'up' ? current * SPEED_FACTOR : current / SPEED_FACTOR;
  return Math.min(Math.max(next, min), max);
}
