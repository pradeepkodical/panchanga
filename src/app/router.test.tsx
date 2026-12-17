import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { createAppRouter } from './router';

function renderAt(path: string) {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  render(<RouterProvider router={router} />);
  return router;
}

describe('app router', () => {
  it('renders the home page with both reference tables', async () => {
    renderAt('/');
    expect(await screen.findByRole('heading', { name: 'Tithi:' })).toBeInTheDocument();
    expect(screen.getByRole('table', { name: /30 tithis/i }).querySelectorAll('tbody tr')).toHaveLength(30);
    expect(screen.getByRole('table', { name: /27 nakshatras/i }).querySelectorAll('tbody tr')).toHaveLength(27);
  });

  it('navigates to a simulation, marks its link active and shows the loading state', async () => {
    const user = userEvent.setup();
    const router = renderAt('/');

    const [topNav] = await screen.findAllByRole('navigation', { name: 'Simulations' });
    await user.click(within(topNav!).getByRole('link', { name: 'Helio centric' }));

    expect(await screen.findByRole('heading', { name: 'Point of View from sun' })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/heliocentric');
    expect(within(topNav!).getByRole('link', { name: 'Helio centric' })).toHaveAttribute('data-status', 'active');
    expect(screen.getByRole('status')).toHaveTextContent(/loading simulation/i);
    expect(screen.getByRole('button', { name: /animate/i })).toBeDisabled();
  });

  it.each(['/not-a-scene', '/geocentric/extra'])('shows the not-found view for %s', async (path) => {
    renderAt(path);
    expect(await screen.findByRole('alert')).toHaveTextContent(/does not exist/i);
  });
});
