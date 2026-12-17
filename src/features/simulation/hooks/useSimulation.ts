import { useCallback, useEffect, useRef, useState } from 'react';
import { config } from '@/lib/config';
import { TITHIS } from '@/features/tithi/data';
import type { Tithi } from '@/features/tithi/schema';
import type { Nakshatra } from '@/features/nakshatra/schema';
import { loadImages } from '../engine/images';
import type { Scene, SceneDefinition } from '../engine/types';
import { stepSpeed } from '../speed';

export type SimulationStatus = { state: 'loading' } | { state: 'ready' } | { state: 'error'; message: string };

export function useSimulation(definition: SceneDefinition) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<Scene | null>(null);
  const [status, setStatus] = useState<SimulationStatus>({ state: 'loading' });
  const [animating, setAnimating] = useState(false);
  const [speed, setSpeed] = useState(definition.speed.initial);
  const [tithi, setTithi] = useState<Tithi | undefined>(TITHIS[0]);
  const [angle, setAngle] = useState<number | undefined>();
  const [nakshatra, setNakshatra] = useState<Nakshatra | undefined>();

  const speedRef = useRef(speed);
  const frameIntervalMs = definition.frameIntervalMs ?? config.simulationTickMs;
  const speedScale = frameIntervalMs / config.simulationTickMs;

  const renderFrame = useCallback(() => {
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    if (!scene || !canvas) return;
    try {
      let frame;
      if (scene.renderCanvas) {
        frame = scene.renderCanvas(canvas);
      } else {
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Your browser does not support the canvas needed for this animation.');
        frame = scene.render(ctx);
      }
      setAngle(frame.angle);
      setTithi(frame.tithi);
      setNakshatra(frame.nakshatra);
    } catch (error: unknown) {
      setStatus({ state: 'error', message: error instanceof Error ? error.message : 'Failed to render the simulation.' });
      setAnimating(false);
    }
  }, []);

  // Callers must remount (key by scene id) when the definition changes.
  useEffect(() => {
    let cancelled = false;
    loadImages(definition.assets)
      .then((images) => {
        if (cancelled) return;
        const scene = definition.create(images);
        scene.setSpeed(speedRef.current * speedScale);
        sceneRef.current = scene;
        setStatus({ state: 'ready' });
        renderFrame();
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setStatus({ state: 'error', message: error instanceof Error ? error.message : 'Failed to start the simulation.' });
      });
    return () => {
      cancelled = true;
      sceneRef.current?.dispose?.();
      sceneRef.current = null;
    };
  }, [definition, renderFrame, speedScale]);

  useEffect(() => {
    speedRef.current = speed;
    sceneRef.current?.setSpeed(speed * speedScale);
  }, [speed, speedScale]);

  useEffect(() => {
    if (!animating || status.state !== 'ready') return;
    const id = window.setInterval(renderFrame, frameIntervalMs);
    return () => window.clearInterval(id);
  }, [animating, status.state, renderFrame, frameIntervalMs]);

  const { min, max } = definition.speed;

  return {
    canvasRef,
    status,
    tithi,
    angle,
    nakshatra,
    animating,
    speed,
    canSpeedUp: speed < max,
    canSpeedDown: speed > min,
    toggleAnimating: () => setAnimating((a) => !a),
    speedUp: () => setSpeed((s) => stepSpeed(s, 'up', definition.speed)),
    speedDown: () => setSpeed((s) => stepSpeed(s, 'down', definition.speed)),
  };
}
