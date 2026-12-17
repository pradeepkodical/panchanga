import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { TempleReveal } from './TempleReveal';

describe('TempleReveal', () => {
  it('reveals and hides the temple explanation when the image is activated', async () => {
    const user = userEvent.setup();
    render(<TempleReveal />);

    const toggle = screen.getByRole('button', { expanded: false });
    expect(screen.queryByRole('heading', { name: 'Vidyashankara Temple' })).not.toBeInTheDocument();

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('heading', { name: 'Vidyashankara Temple' })).toBeVisible();

    await user.keyboard('{Enter}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
