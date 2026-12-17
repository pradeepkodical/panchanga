import { Gauge, Pause, Play, Rabbit, Turtle } from 'lucide-react';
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
}: SimulationControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Animation controls">
      <Button size="lg" className="px-4" aria-pressed={animating} disabled={disabled} onClick={onToggle}>
        {animating ? <Pause /> : <Play />}
        {animating ? 'Pause' : 'Animate'}
      </Button>
      <Button size="lg" className="px-4" disabled={disabled || !canSpeedUp} onClick={onSpeedUp}>
        <Rabbit />
        Accelerate
      </Button>
      <Button size="lg" className="px-4" disabled={disabled || !canSpeedDown} onClick={onSpeedDown}>
        <Turtle />
        Decelerate
      </Button>
      <span className="text-muted-foreground inline-flex items-center gap-1 text-sm" aria-live="polite">
        <Gauge className="size-4" aria-hidden />
        Speed {speed.toFixed(2)}×
      </span>
    </div>
  );
}
