import { Section } from '@/components/layout/Section';
import { SimulationView } from '@/features/simulation/components/SimulationView';
import type { SceneDefinition } from '@/features/simulation/engine/types';
import { Sparkles } from 'lucide-react';

export function SimulationPage({ scene }: { scene: SceneDefinition }) {
  const headingId = `${scene.id}-heading`;
  return (
    <Section aria-labelledby={headingId} className="space-y-6 py-0 sm:py-0">
      <header className="relative overflow-hidden rounded-[28px] border border-[#573f2a]/[0.06] bg-gradient-to-r from-[#fffaf5] to-[#fff0df] px-7 py-9 shadow-[0_24px_70px_rgba(78,51,32,0.06)] sm:px-12 sm:py-11">
        <div className="relative z-10 max-w-2xl">
          <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.14em] text-[#d65f23] uppercase"><Sparkles className="size-4" aria-hidden /> Interactive simulation</p>
          <h1 id={headingId} className="mt-4 text-3xl font-semibold tracking-tight text-[#251b32] sm:text-4xl">
            {scene.title}
          </h1>
          {scene.description.map((line) => (
            <p key={line} className="mt-3 text-sm leading-6 text-[#746e79] sm:text-base">{line}</p>
          ))}
        </div>
        <div className="pointer-events-none absolute -top-32 -right-20 hidden size-[360px] rounded-full border border-[#ea580c]/15 shadow-[0_0_0_42px_rgba(249,115,22,0.035),0_0_0_84px_rgba(249,115,22,0.025)] sm:block" aria-hidden />
      </header>
      <SimulationView key={scene.id} scene={scene} />
    </Section>
  );
}
