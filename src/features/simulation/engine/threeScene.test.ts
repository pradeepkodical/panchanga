import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MathUtils, PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { createThreeScene } from './threeScene';
import { ASSETS } from './shared';

const rendered = vi.hoisted(() => ({
  world: undefined as import('three').Scene | undefined,
  camera: undefined as import('three').Camera | undefined,
}));

vi.mock('three', async (importOriginal) => {
  const actual = await importOriginal<typeof import('three')>();
  return {
    ...actual,
    WebGLRenderer: class {
      private canvas: HTMLCanvasElement;
      constructor(options: { canvas: HTMLCanvasElement }) { this.canvas = options.canvas; }
      setSize(width: number, height: number) { this.canvas.width = width; this.canvas.height = height; }
      render(world: import('three').Scene, camera: import('three').Camera) {
        rendered.world = world;
        rendered.camera = camera;
      }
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

let notifyResize: () => void;
const disconnect = vi.fn();

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback: () => void) { notifyResize = callback; }
    observe() {}
    disconnect() { disconnect(); }
  });
  disconnect.mockClear();
});

afterEach(() => vi.unstubAllGlobals());

describe('3D canvas sizing', () => {
  it('updates the camera when resized without advancing the simulation', () => {
    const images = new Map(
      [ASSETS.background, ASSETS.sun, ASSETS.earth, ASSETS.moon].map((path) => [path, new Image()]),
    );
    const advance = vi.fn();
    const motion = {
      sun: { x: 0, y: 0 },
      earth: { x: 3, y: 0 },
      moon: { x: 2, y: 0 },
      earthSpin: 0,
      speed: 1,
      frame: () => ({ angle: 0, tithi: undefined }),
      advance,
    };
    const scene = createThreeScene(images, motion, 0.3, []);
    if (!scene.renderCanvas) throw new Error('Expected a 3D scene');
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 800;
    Object.defineProperty(canvas, 'clientWidth', { configurable: true, value: 1200 });
    Object.defineProperty(canvas, 'clientHeight', { configurable: true, value: 600 });

    scene.renderCanvas(canvas);
    notifyResize();
    expect(canvas.width).toBe(1200);
    expect(canvas.height).toBe(600);
    expect(rendered.camera).toBeInstanceOf(PerspectiveCamera);
    if (!(rendered.camera instanceof PerspectiveCamera)) throw new Error('Expected a perspective camera');
    expect(rendered.camera.aspect).toBe(2);
    expect(rendered.camera.fov).toBeCloseTo(42);
    Object.defineProperty(canvas, 'clientWidth', { configurable: true, value: 300 });
    notifyResize();
    const horizontalFov = 2 * Math.atan(Math.tan(MathUtils.degToRad(rendered.camera.fov) / 2) * rendered.camera.aspect);
    const originalHorizontalFov = 2 * Math.atan(Math.tan(MathUtils.degToRad(42) / 2) * 1.25);
    expect(horizontalFov).toBeCloseTo(originalHorizontalFov);
    expect(advance).toHaveBeenCalledOnce();
    scene.dispose();
    expect(disconnect).toHaveBeenCalledOnce();
  });
});

describe('3D Earth rotation', () => {
  it('spins the globe around a fixed tilted axis as Earth moves', () => {
    const images = new Map(
      [ASSETS.background, ASSETS.sun, ASSETS.earth, ASSETS.moon].map((path) => [path, new Image()]),
    );
    const motion = {
      sun: { x: 0, y: 0 },
      earth: { x: 3, y: 0 },
      moon: { x: 2, y: 0 },
      earthSpin: 0,
      speed: 1,
      frame: () => ({ angle: 0, tithi: undefined }),
      advance: () => {},
    };
    const scene = createThreeScene(images, motion, 0.3, []);
    if (!scene.renderCanvas) throw new Error('Expected a 3D scene');
    const canvas = document.createElement('canvas');

    scene.renderCanvas(canvas);
    const axis = rendered.world?.getObjectByName('earth-axis');
    const globe = rendered.world?.getObjectByName('earth-globe');
    if (!axis || !globe || !rendered.world) throw new Error('Earth was not rendered');
    rendered.world.updateMatrixWorld(true);
    const initialAxis = new Vector3(0, 1, 0).applyQuaternion(axis.getWorldQuaternion(new Quaternion()));
    expect(initialAxis.y).toBeCloseTo(Math.cos(MathUtils.degToRad(23.44)));

    motion.earth.x = -3;
    motion.earthSpin = 90;
    scene.renderCanvas(canvas);
    rendered.world.updateMatrixWorld(true);
    const rotatedAxis = new Vector3(0, 1, 0).applyQuaternion(axis.getWorldQuaternion(new Quaternion()));
    expect(rotatedAxis.distanceTo(initialAxis)).toBeLessThan(1e-10);
    expect(globe.rotation.y).toBeCloseTo(-Math.PI / 2);
    expect(axis.position.x).toBe(-3);
    scene.dispose();
  });
});

describe('inclined lunar orbit', () => {
  it('tilts the Moon path and positions the Moon above and below the ecliptic', () => {
    const images = new Map(
      [ASSETS.background, ASSETS.sun, ASSETS.earth, ASSETS.moon].map((path) => [path, new Image()]),
    );
    const motion = {
      sun: { x: 0, y: 0 },
      earth: { x: 0, y: 0 },
      moon: { x: 1, y: 0 },
      earthSpin: 0,
      speed: 1,
      frame: () => ({ angle: 0, tithi: undefined }),
      advance: () => {},
    };
    const inclination = 5.145;
    const scene = createThreeScene(images, motion, 0.3, [
      { radius: 3, center: () => motion.earth },
      { radius: 1, center: () => motion.earth, body: 'moon', inclination },
    ]);
    if (!scene.renderCanvas) throw new Error('Expected a 3D scene');
    const canvas = document.createElement('canvas');

    scene.renderCanvas(canvas);
    const orbit = rendered.world?.getObjectByName('moon-orbit');
    if (!orbit || !rendered.world) throw new Error('Moon orbit was not rendered');
    expect(orbit.rotation.x).toBeCloseTo(MathUtils.degToRad(inclination));

    motion.moon.x = 0;
    motion.moon.y = 1;
    scene.renderCanvas(canvas);
    const moon = rendered.world?.getObjectByName('moon-globe');
    const onPath = new Vector3(0, 0, 1).applyEuler(orbit.rotation).add(orbit.position);
    expect(moon?.position.distanceTo(onPath)).toBeLessThan(1e-10);
    expect(moon?.position.y).not.toBeCloseTo(0);
    scene.dispose();
  });
});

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
