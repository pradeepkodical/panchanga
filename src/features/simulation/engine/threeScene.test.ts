import { describe, expect, it, vi } from 'vitest';
import { createThreeScene } from './threeScene';
import { ASSETS } from './shared';

const rendered = vi.hoisted(() => ({ world: undefined as import('three').Scene | undefined }));

vi.mock('three', async (importOriginal) => {
  const actual = await importOriginal<typeof import('three')>();
  return {
    ...actual,
    WebGLRenderer: class {
      setSize() {}
      render(world: import('three').Scene) { rendered.world = world; }
      dispose() {}
    },
  };
});

vi.mock('three/addons/controls/OrbitControls.js', () => ({
  OrbitControls: class {
    enablePan = false;
    minDistance = 0;
    maxDistance = 0;
    listenToKeyEvents() {}
    addEventListener() {}
    update() {}
    dispose() {}
  },
}));

describe('3D nakshatra highlight', () => {
  it('tracks the rendered frame through the last-to-first segment transition', () => {
    const images = new Map(
      [ASSETS.background, ASSETS.sun, ASSETS.earth, ASSETS.moon, ASSETS.nakshatra]
        .map((path) => [path, new Image()]),
    );
    let number = 27;
    let spin = 45;
    const motion = {
      sun: { x: 3, y: 0 },
      earth: { x: 0, y: 0 },
      moon: { x: 1, y: 0 },
      earthSpin: 0,
      speed: 1,
      frame: () => ({ angle: 0, tithi: undefined, nakshatra: { number, name: number === 27 ? 'Revati' : 'Ashwini' } }),
      advance: () => {},
    };
    const scene = createThreeScene(images, motion, 0.3, [], { starField: { radius: 5, spin: () => spin } });
    if (!scene.renderCanvas) throw new Error('Expected a 3D scene');
    const canvas = document.createElement('canvas');

    scene.renderCanvas(canvas);
    const highlight = rendered.world?.getObjectByName('nakshatra-highlight');
    expect(highlight).toBeDefined();
    expect(highlight?.rotation.z).toBeCloseTo(26 * 2 * Math.PI / 27);
    expect(highlight?.parent?.parent?.rotation.y).toBeCloseTo(-Math.PI / 4);

    number = 1;
    spin = 90;
    scene.renderCanvas(canvas);
    expect(highlight?.rotation.z).toBeCloseTo(0);
    expect(highlight?.parent?.parent?.rotation.y).toBeCloseTo(-Math.PI / 2);
    scene.dispose();
  });
});
