import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SimulationControls } from './SimulationControls';

const baseProps = {
  animating: false,
  speed: 1,
  disabled: false,
  canSpeedUp: true,
  canSpeedDown: false,
  onToggle: vi.fn(),
  onSpeedUp: vi.fn(),
  onSpeedDown: vi.fn(),
  expanded: false,
  onToggleExpanded: vi.fn(),
};

describe('SimulationControls', () => {
  it('reflects play state and disables controls at the speed limits', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    const { rerender } = render(<SimulationControls {...baseProps} onToggle={onToggle} />);

    await user.click(screen.getByRole('button', { name: /animate/i }));
    expect(onToggle).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: /decelerate/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /accelerate/i })).toBeEnabled();

    rerender(<SimulationControls {...baseProps} animating />);
    expect(screen.getByRole('button', { name: /pause/i })).toHaveAttribute('aria-pressed', 'true');
  });

  it('disables everything while the simulation is not ready', () => {
    render(<SimulationControls {...baseProps} disabled canSpeedDown />);
    screen.getAllByRole('button').forEach((b) => expect(b).toBeDisabled());
  });
});
