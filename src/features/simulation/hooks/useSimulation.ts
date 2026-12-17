import { useCallback, useEffect, useRef, useState } from 'react';
import { config } from '@/lib/config';
import { TITHIS } from '@/features/tithi/data';
import type { Tithi } from '@/features/tithi/schema';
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

  const speedRef = useRef(speed);

  const renderFrame = useCallback(() => {
    const scene = sceneRef.current;
    const ctx = canvasRef.current?.getContext('2d');
    if (!scene) return;
    if (!ctx) {
      setStatus({ state: 'error', message: 'Your browser does not support the canvas needed for this animation.' });
      setAnimating(false);
      return;
    }
    const frame = scene.render(ctx);
    setTithi(frame.tithi);
  }, []);

  // Callers must remount (key by scene id) when the definition changes.
  useEffect(() => {
    let cancelled = false;
    loadImages(definition.assets)
      .then((images) => {
        if (cancelled) return;
        const scene = definition.create(images);
        scene.setSpeed(speedRef.current);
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
      sceneRef.current = null;
    };
  }, [definition, renderFrame]);

  useEffect(() => {
    speedRef.current = speed;
    sceneRef.current?.setSpeed(speed);
  }, [speed]);

  useEffect(() => {
    if (!animating || status.state !== 'ready') return;
    const id = window.setInterval(renderFrame, config.simulationTickMs);
    return () => window.clearInterval(id);
  }, [animating, status.state, renderFrame]);

  const { min, max } = definition.speed;

  return {
    canvasRef,
    status,
    tithi,
    animating,
    speed,
    canSpeedUp: speed < max,
    canSpeedDown: speed > min,
    toggleAnimating: () => setAnimating((a) => !a),
    speedUp: () => setSpeed((s) => stepSpeed(s, 'up', definition.speed)),
    speedDown: () => setSpeed((s) => stepSpeed(s, 'down', definition.speed)),
  };
}
