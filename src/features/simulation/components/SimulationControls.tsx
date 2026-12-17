import { Gauge, Maximize, Minimize, Pause, Play, Rabbit, Turtle } from 'lucide-react';
import type { Ref } from 'react';
import { Button } from '@/components/ui/button';

interface SimulationControlsProps {
  animating: boolean;
  speed: number;
  disabled: boolean;
  canSpeedUp: boolean;
  canSpeedDown: boolean;
  onToggle: () => void;
  onSpeedUp: () => void;
  onSpeedDown: () => void;
  expanded: boolean;
  onToggleExpanded: () => void;
  expandButtonRef?: Ref<HTMLButtonElement>;
}

export function SimulationControls({
  animating,
  speed,
  disabled,
  canSpeedUp,
  canSpeedDown,
  onToggle,
  onSpeedUp,
  onSpeedDown,
  expanded,
  onToggleExpanded,
  expandButtonRef,
}: SimulationControlsProps) {
  return (
    <div className={`flex shrink-0 flex-wrap items-center justify-center gap-2 rounded-[20px] border border-[#f0e5dc] bg-white/90 p-3 shadow-[0_14px_36px_rgba(67,38,20,0.04)] sm:p-4 ${expanded ? 'max-h-[45dvh] overflow-y-auto' : ''}`} role="group" aria-label="Animation controls">
      <Button size="lg" className="h-11 rounded-xl bg-[#f77a31] px-5 font-bold hover:bg-[#e96822]" aria-pressed={animating} disabled={disabled} onClick={onToggle}>
        {animating ? <Pause /> : <Play />}
        {animating ? 'Pause' : 'Animate'}
      </Button>
      <Button size="lg" variant="outline" className="h-11 rounded-xl border-[#eee6e0] bg-white px-4 font-semibold text-[#5d5664] hover:bg-[#fff1e8]" disabled={disabled || !canSpeedUp} onClick={onSpeedUp}>
        <Rabbit />
        Accelerate
      </Button>
      <Button size="lg" variant="outline" className="h-11 rounded-xl border-[#eee6e0] bg-white px-4 font-semibold text-[#5d5664] hover:bg-[#fff1e8]" disabled={disabled || !canSpeedDown} onClick={onSpeedDown}>
        <Turtle />
        Decelerate
      </Button>
      <Button ref={expandButtonRef} size="lg" variant="outline" className="h-11 rounded-xl border-[#eee6e0] bg-white px-4 font-semibold text-[#5d5664] hover:bg-[#fff1e8]" disabled={disabled && !expanded} onClick={onToggleExpanded}>
        {expanded ? <Minimize /> : <Maximize />}
        {expanded ? 'Exit full viewport' : 'Expand to full viewport'}
      </Button>
      <span className="text-muted-foreground inline-flex items-center gap-1.5 rounded-full bg-[#f9f5f1] px-3 py-2 text-xs font-semibold" aria-live="polite">
        <Gauge className="size-4" aria-hidden />
        Speed {speed.toFixed(2)}×
      </span>
    </div>
  );
}
