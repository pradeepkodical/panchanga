import type { Tithi } from '@/features/tithi/schema';
import type { Nakshatra } from '@/features/nakshatra/schema';
import type { ImageMap } from './images';

export interface SceneFrame {
  /** Sun–Moon elongation as seen from Earth, in whole degrees. */
  angle: number;
  tithi: Tithi | undefined;
  nakshatra?: Nakshatra;
}

interface SceneBase {
  setSpeed(speed: number): void;
}

/** Rendering a frame also advances the simulation by one tick. */
export type Scene = SceneBase & (
  | { render(ctx: CanvasRenderingContext2D): SceneFrame; renderCanvas?: never; dispose?: never }
  | { renderCanvas(canvas: HTMLCanvasElement): SceneFrame; render?: never; dispose(): void }
);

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
  frameIntervalMs?: number;
  showTithiPanel: boolean;
  assets: readonly string[];
  create(images: ImageMap): Scene;
}
