import type { Tithi } from '@/features/tithi/schema';
import type { ImageMap } from './images';

export interface SceneFrame {
  /** Sun–Moon elongation as seen from Earth, in whole degrees. */
  angle: number;
  tithi: Tithi | undefined;
}

export interface Scene {
  setSpeed(speed: number): void;
  /** Draws the current state and advances the simulation by one tick. */
  render(ctx: CanvasRenderingContext2D): SceneFrame;
}

export interface SpeedRange {
  initial: number;
  min: number;
  max: number;
}

export interface SceneDefinition {
  id: string;
  navLabel: string;
  title: string;
  description: readonly string[];
  speed: SpeedRange;
  showTithiPanel: boolean;
  assets: readonly string[];
  create(images: ImageMap): Scene;
}
