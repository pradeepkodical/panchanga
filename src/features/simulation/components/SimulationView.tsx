import { TithiCard } from '@/features/tithi/components/TithiCard';
import type { SceneDefinition } from '../engine/types';
import { useSimulation } from '../hooks/useSimulation';
import { SimulationControls } from './SimulationControls';

export const CANVAS_WIDTH = 1000;
export const CANVAS_HEIGHT = 800;

export function SimulationView({ scene }: { scene: SceneDefinition }) {
  const sim = useSimulation(scene);
  const isError = sim.status.state === 'error';

  return (
    <div className="flex flex-col gap-4">
      <SimulationControls
        animating={sim.animating}
        speed={sim.speed}
        disabled={sim.status.state !== 'ready'}
        canSpeedUp={sim.canSpeedUp}
        canSpeedDown={sim.canSpeedDown}
        onToggle={sim.toggleAnimating}
        onSpeedUp={sim.speedUp}
        onSpeedDown={sim.speedDown}
      />

      {sim.status.state === 'loading' && (
        <p role="status" className="text-muted-foreground text-center text-sm">
          Loading simulation…
        </p>
      )}
      {sim.status.state === 'error' && (
        <p role="alert" className="text-destructive text-center text-sm">
          {sim.status.message}
        </p>
      )}

      <div className="flex flex-col items-center justify-center gap-4 p-2 lg:flex-row lg:items-start">
        <figure className="w-full max-w-[1000px]">
          <canvas
            ref={sim.canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            hidden={isError}
            className="h-auto w-full rounded-lg bg-black shadow-[0_0_2px_rgb(117_124_130)]"
            aria-label={`${scene.navLabel} animation of the Sun, Earth and Moon`}
            role="img"
          />
          <figcaption className="sr-only">
            {sim.tithi ? `Current tithi: ${sim.tithi.name}, ${sim.tithi.paksha} paksha` : 'No tithi'}
          </figcaption>
        </figure>
        {scene.showTithiPanel && sim.tithi && <TithiCard tithi={sim.tithi} />}
      </div>
    </div>
  );
}
