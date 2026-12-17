import { Section } from '@/components/layout/Section';
import { SimulationView } from '@/features/simulation/components/SimulationView';
import type { SceneDefinition } from '@/features/simulation/engine/types';

export function SimulationPage({ scene }: { scene: SceneDefinition }) {
  const headingId = `${scene.id}-heading`;
  return (
    <Section aria-labelledby={headingId}>
      <div className="flex flex-col gap-2 py-2 text-center">
        <h1 id={headingId} className="my-2 text-lg font-bold">
          {scene.title}
        </h1>
        {scene.description.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <SimulationView key={scene.id} scene={scene} />
    </Section>
  );
}
