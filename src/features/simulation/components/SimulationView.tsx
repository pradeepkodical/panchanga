import { TithiCard } from '@/features/tithi/components/TithiCard';
import { assetUrl } from '@/lib/config';
import type { SceneDefinition } from '../engine/types';
import { useSimulation } from '../hooks/useSimulation';
import { SimulationControls } from './SimulationControls';

export const CANVAS_WIDTH = 1000;
export const CANVAS_HEIGHT = 800;

export function SimulationView({ scene }: { scene: SceneDefinition }) {
  const sim = useSimulation(scene);
  const isError = sim.status.state === 'error';
  const isThreeDimensional = scene.id === 'heliocentric' || scene.id === 'geocentric' || scene.id === 'nakshatra' || scene.id === 'planets';
  const nakshatra = sim.nakshatra;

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

      <div className="flex flex-col items-center justify-center gap-4 lg:flex-row lg:items-start">
        <figure className="relative w-full max-w-[1000px] rounded-[24px] border border-[#eee6e0] bg-white p-2 shadow-[0_16px_40px_rgba(67,38,20,0.06)]">
          <canvas
            ref={sim.canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            hidden={isError}
            className="h-auto w-full rounded-[18px] bg-black"
            aria-label={`${scene.navLabel} animation of the Sun, Earth and Moon`}
            tabIndex={isThreeDimensional ? 0 : undefined}
            role="img"
          />
          {isThreeDimensional && sim.status.state === 'ready' && (
            <>
              <div className="pointer-events-none absolute top-4 right-20 left-4 text-xs text-white sm:right-32 sm:text-base">
                <p>
                  {scene.id === 'heliocentric'
                    ? 'Moon is leading Sun by'
                    : scene.id === 'nakshatra'
                      ? 'Moon’s eastward angle from the Sun:'
                      : 'From Earth it appears like Sun is leading Moon by'} {sim.angle}°
                </p>
                {sim.tithi && <p>{sim.tithi.name} ({sim.tithi.paksha})</p>}
                {nakshatra && <p>{nakshatra.name}</p>}
              </div>
              {sim.tithi && (
                <img className="pointer-events-none absolute top-3 right-3 w-14 sm:w-24" src={assetUrl(sim.tithi.moonImage)} alt="" />
              )}
              <p className="pointer-events-none absolute bottom-4 left-4 text-xs text-white sm:text-sm">
                Drag to rotate · Scroll or pinch to zoom
              </p>
            </>
          )}
          <figcaption className="sr-only">
            {sim.tithi ? `Current tithi: ${sim.tithi.name}, ${sim.tithi.paksha} paksha` : 'No tithi'}
            {nakshatra ? `; Nakshatra: ${nakshatra.name}` : ''}
          </figcaption>
        </figure>
        {scene.showTithiPanel && sim.tithi && <TithiCard tithi={sim.tithi} />}
      </div>
    </div>
  );
}
